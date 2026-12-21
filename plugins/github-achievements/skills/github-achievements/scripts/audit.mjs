#!/usr/bin/env node
/**
 * GitHub Achievements audit (read-only, zero dependencies, Node 18+).
 *
 * Usage:
 *   node scripts/audit.mjs <username> [--json]
 *
 * Optional environment:
 *   GITHUB_TOKEN  Raises the GitHub API rate limit.
 *
 * What it computes reliably from public data:
 *   - Starstruck: stars on repositories owned by the user
 *   - Pull Shark: merged pull requests authored by the user
 *
 * Everything else is listed as "manual" because the REST API does not
 * expose accepted-discussion-answer counts, co-authored-commit history,
 * review state, or sponsorship totals reliably.
 */

import { pathToFileURL } from 'node:url';

export const TIER_NAMES = ['default', 'bronze', 'silver', 'gold'];
export const THRESHOLDS = {
  starstruck: [16, 128, 512, 4096],
  'pull-shark': [2, 16, 128, 1024],
};

export function progress(value, thresholds) {
  let idx = -1;
  for (let i = 0; i < thresholds.length; i += 1) {
    if (value >= thresholds[i]) idx = i;
  }
  if (idx === -1) {
    return {
      tier: null,
      tier_multiplier: 0,
      next: thresholds[0],
      remaining: thresholds[0] - value,
    };
  }
  if (idx === thresholds.length - 1) {
    return {
      tier: TIER_NAMES[idx],
      tier_multiplier: idx + 1,
      next: null,
      remaining: 0,
    };
  }
  return {
    tier: TIER_NAMES[idx],
    tier_multiplier: idx + 1,
    next: thresholds[idx + 1],
    remaining: thresholds[idx + 1] - value,
  };
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function unitLabel(value, unit) {
  if (value === 1 && unit.endsWith('s')) return unit.slice(0, -1);
  return unit;
}

export function describe(value, unit, p) {
  const u = unitLabel(value, unit);
  if (!p.tier) {
    return `no tier yet (${value} ${u}) · next Default at ${p.next} (${p.remaining} to go)`;
  }
  if (!p.next) {
    return `Gold x4 (${value} ${u}) · highest tier`;
  }
  return `${cap(p.tier)} x${p.tier_multiplier} (${value} ${u}) · next ${cap(TIER_NAMES[TIER_NAMES.indexOf(p.tier) + 1])} at ${p.next} (${p.remaining} to go)`;
}

/**
 * Run a read-only audit for `username` and return the JSON report.
 * Options exist so the CLI can be tested offline without touching GitHub.
 */
export async function runAudit(username, options = {}) {
  const {
    asJson = false,
    token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN,
    apiBase = 'https://api.github.com',
    fetchImpl = fetch,
    log = console.log,
  } = options;

  function headers() {
    const h = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'github-achievements-skill/1.0',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (token) h.Authorization = `Bearer ${token}`;
    return h;
  }

  async function api(path) {
    let res;
    try {
      res = await fetchImpl(apiBase + path, { headers: headers() });
    } catch (err) {
      const e = new Error(`Network error while calling GitHub: ${err.cause?.code || err.message}`);
      e.network = true;
      throw e;
    }

    const remaining = res.headers.get('x-ratelimit-remaining');
    const reset = res.headers.get('x-ratelimit-reset');

    if (!res.ok) {
      let detail = '';
      try {
        const body = await res.json();
        detail = body.message || '';
      } catch {
        detail = await res.text().catch(() => '');
      }

      if ((res.status === 403 || res.status === 429) && remaining === '0') {
        const when = reset ? new Date(Number(reset) * 1000).toISOString() : 'soon';
        const e = new Error(`GitHub API rate limit exceeded. Resets at ${when}. Set GITHUB_TOKEN to raise the limit.`);
        e.rateLimited = true;
        throw e;
      }

      if (res.status === 404) {
        const e = new Error(`GitHub user "${username}" was not found.`);
        e.notFound = true;
        throw e;
      }

      throw new Error(`GitHub API ${res.status} for ${path}: ${detail.slice(0, 200)}`);
    }

    return {
      data: await res.json(),
      remaining: remaining === null ? null : Number(remaining),
    };
  }

  const { data: profile, remaining: remainingAfterProfile } = await api(`/users/${encodeURIComponent(username)}`);

  const repos = [];
  for (let page = 1; page <= 10; page += 1) {
    const { data } = await api(
      `/users/${encodeURIComponent(username)}/repos?per_page=100&page=${page}&type=owner&sort=updated`
    );
    repos.push(...data);
    if (data.length < 100) break;
  }

  // Search is a separate rate-limit bucket, but still one request.
  const searchQuery = `is:pr is:merged author:${username}`;
  const { data: search, remaining: remainingAfterSearch } = await api(
    `/search/issues?q=${encodeURIComponent(searchQuery)}&per_page=1`
  );

  const owned = repos.filter((r) => !r.fork);
  const stars = owned.map((r) => r.stargazers_count || 0);
  const totalStars = stars.reduce((sum, n) => sum + n, 0);
  const bestRepo = owned.reduce(
    (best, r) => (!best || (r.stargazers_count || 0) > (best.stargazers_count || 0) ? r : best),
    null
  );
  const maxStars = bestRepo ? bestRepo.stargazers_count || 0 : 0;
  const mergedPRs = search.total_count || 0;

  const starstruck = progress(maxStars, THRESHOLDS.starstruck);
  const pullShark = progress(mergedPRs, THRESHOLDS['pull-shark']);

  const report = {
    generated_at: new Date().toISOString(),
    user: {
      login: profile.login,
      name: profile.name || null,
      url: profile.html_url,
      public_repos: profile.public_repos,
      repositories_scanned: owned.length,
    },
    stars: {
      total: totalStars,
      max_on_single_repo: maxStars,
      best_repo: bestRepo
        ? { name: bestRepo.name, full_name: bestRepo.full_name, url: bestRepo.html_url, stars: bestRepo.stargazers_count || 0 }
        : null,
    },
    achievements: {
      starstruck: {
        value: maxStars,
        unit: 'stars on one owned repo',
        thresholds: THRESHOLDS.starstruck,
        ...starstruck,
      },
      'pull-shark': {
        value: mergedPRs,
        unit: 'merged pull requests',
        thresholds: THRESHOLDS['pull-shark'],
        ...pullShark,
      },
    },
    manual: [
      'pair-extraordinaire',
      'galaxy-brain',
      'quickdraw',
      'yolo',
      'public-sponsor',
      'finishing-touch',
      'heart-on-your-sleeve',
      'open-sourcerer',
      'arctic-code-vault-contributor',
      'mars-2020-contributor',
      'proxima-pioneer',
      'proxima-staffshipper',
      'proxima-staffuser',
    ],
    notes: [
      'Read-only audit. Nothing was created, starred, or modified on GitHub.',
      'Organization-owned and private repositories are not included in the star scan.',
      token
        ? 'Authenticated with GITHUB_TOKEN: merged PR count includes private repositories visible to the token.'
        : 'No GITHUB_TOKEN: only public merged PRs are counted, so Pull Shark can read lower than your profile (private contributions may also count).',
      'Thresholds and availability can change; verify on https://github.com/' + profile.login + '?tab=achievements',
    ],
  };

  if (asJson) {
    log(JSON.stringify(report, null, 2));
    return report;
  }

  const namePart = profile.name ? ` (${profile.name})` : '';
  log(`GitHub Achievements Audit — @${profile.login}${namePart}`);
  log(profile.html_url);
  log(
    `Repositories scanned: ${owned.length} · Total stars: ${totalStars} · Best repo: ${
      bestRepo ? `${bestRepo.name} (${maxStars}★)` : 'none public'
    }`
  );
  if (remainingAfterSearch !== null) {
    log(
      `Rate limit remaining — search: ${remainingAfterSearch} · core: ${remainingAfterProfile}${token ? '' : ' (public-only, unauthenticated)'}`
    );
  }
  log('');
  log('AUTOMATED PROGRESS');
  log(`  Starstruck   ${describe(maxStars, 'stars', starstruck)}`);
  log(`  Pull Shark   ${describe(mergedPRs, 'merged PRs', pullShark)}`);
  log('');
  log('MANUAL CHECKS (not reliably exposed by the REST API)');
  log('  Verify on your profile:');
  log(`  ${profile.html_url}?tab=achievements`);
  log('  - Pair Extraordinaire  co-authored commits on merged PRs');
  log('  - Galaxy Brain         accepted answers in Discussions Q&A');
  log('  - Quickdraw            issue/PR closed within 5 minutes');
  log('  - YOLO                 PR merged without review');
  log('  - Public Sponsor       public GitHub Sponsors payment');
  log('  - Finishing Touch      merged PRs improving GitHub UI quality');
  log('  - Heart On Your Sleeve, Open Sourcerer (switched off)');
  log('  - Arctic Code Vault, Mars 2020 (retired)');
  log('  - Proxima badges (GitHub staff only)');
  log('');
  if (!token) {
    log('Note: no GITHUB_TOKEN set — only public merged PRs are counted, so Pull Shark can');
    log('read lower than your profile. Set GITHUB_TOKEN to include private repositories.');
    log('');
  }
  log('This was a read-only audit. See docs/playbook.md for an honest 30-day plan.');
  return report;
}

export function usage() {
  return [
    'Usage: node scripts/audit.mjs <username> [--json] [--help] [--version]',
    '',
    'Options:',
    '  --json       Print the full report as JSON',
    '  --help, -h   Show this help',
    '  --version    Show version',
    '',
    'Environment:',
    '  GITHUB_TOKEN  Optional. Raises the GitHub API rate limit.',
  ].join('\n');
}

export function parseArgs(argv = process.argv.slice(2)) {
  const flags = new Set(argv.filter((a) => a.startsWith('-')));
  const known = new Set(['--json', '--help', '-h', '--version', '-v']);
  for (const f of flags) {
    if (!known.has(f)) {
      const e = new Error(`Unknown option: ${f}\n\n${usage()}`);
      e.usage = true;
      throw e;
    }
  }
  return {
    asJson: flags.has('--json'),
    help: flags.has('--help') || flags.has('-h'),
    version: flags.has('--version') || flags.has('-v'),
    username: argv.find((a) => !a.startsWith('-')) || process.env.GITHUB_USER || '',
  };
}

export async function main(argv = process.argv.slice(2), options = {}) {
  const { version = '1.0.0', log = console.log, error = console.error, exit = (code) => process.exit(code) } = options;
  const parsed = parseArgs(argv);

  if (parsed.help) {
    log(usage());
    return { help: true };
  }
  if (parsed.version) {
    log(version);
    return { version };
  }
  if (!parsed.username) {
    error('Usage: node scripts/audit.mjs <username> [--json]');
    error('Tip: set GITHUB_TOKEN to raise the GitHub API rate limit.');
    exit(1);
    return { exitCode: 1 };
  }

  return runAudit(parsed.username, { asJson: parsed.asJson });
}

export async function cli(argv = process.argv.slice(2), options = {}) {
  const { log = console.log, error = console.error, exit = (code) => process.exit(code) } = options;
  try {
    await main(argv, { ...options, log, error, exit });
  } catch (err) {
    if (err.usage || err.rateLimited || err.notFound) {
      error(err.message);
    } else {
      error(`Audit failed: ${err.message}`);
    }
    exit(1);
  }
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  try {
    return import.meta.url === pathToFileURL(process.argv[1]).href;
  } catch {
    return false;
  }
}

if (isDirectExecution()) {
  cli();
}
