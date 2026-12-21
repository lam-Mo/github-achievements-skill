import test from 'node:test';
import assert from 'node:assert/strict';

import {
  THRESHOLDS,
  progress,
  describe,
  runAudit,
  parseArgs,
  usage,
  main,
  cli,
} from '../plugins/github-achievements/skills/github-achievements/scripts/audit.mjs';

function jsonResponse(body, { status = 200, headers = {} } = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', ...headers },
  });
}

function makeFetch({
  profile = {
    login: 'octocat',
    name: 'The Octocat',
    html_url: 'https://github.com/octocat',
    public_repos: 3,
  },
  repoPages = [[]],
  totalCount = 0,
  searchRemaining = '29',
  coreRemaining = '55',
} = {}) {
  const calls = [];
  const fetchImpl = async (url, init = {}) => {
    const u = String(url);
    calls.push({ url: u, headers: init.headers || {} });
    if (u.endsWith('/users/octocat')) {
      return jsonResponse(profile, { headers: { 'x-ratelimit-remaining': coreRemaining } });
    }
    if (u.includes('/users/octocat/repos')) {
      const page = Number(new URL(u).searchParams.get('page') || '1');
      const data = repoPages[page - 1] ?? [];
      return jsonResponse(data, { headers: { 'x-ratelimit-remaining': coreRemaining } });
    }
    if (u.includes('/search/issues')) {
      return jsonResponse({ total_count: totalCount }, { headers: { 'x-ratelimit-remaining': searchRemaining } });
    }
    throw new Error(`unexpected URL in mocked fetch: ${u}`);
  };
  return { fetchImpl, calls };
}

const repo = (name, stargazers_count, extra = {}) => ({
  name,
  full_name: `octocat/${name}`,
  html_url: `https://github.com/octocat/${name}`,
  stargazers_count,
  fork: false,
  ...extra,
});

test('progress selects the right tier at every threshold boundary', () => {
  assert.deepEqual(progress(0, THRESHOLDS.starstruck), {
    tier: null,
    tier_multiplier: 0,
    next: 16,
    remaining: 16,
  });
  assert.equal(progress(15, THRESHOLDS.starstruck).tier, null);
  assert.equal(progress(16, THRESHOLDS.starstruck).tier, 'default');
  assert.equal(progress(16, THRESHOLDS.starstruck).tier_multiplier, 1);
  assert.equal(progress(128, THRESHOLDS.starstruck).tier, 'bronze');
  assert.equal(progress(512, THRESHOLDS.starstruck).tier, 'silver');
  assert.deepEqual(progress(4096, THRESHOLDS.starstruck), {
    tier: 'gold',
    tier_multiplier: 4,
    next: null,
    remaining: 0,
  });
  assert.equal(progress(99999, THRESHOLDS.starstruck).tier, 'gold');

  assert.equal(progress(1, THRESHOLDS['pull-shark']).tier, null);
  assert.equal(progress(2, THRESHOLDS['pull-shark']).tier, 'default');
  assert.equal(progress(21, THRESHOLDS['pull-shark']).tier, 'bronze');
  assert.equal(progress(128, THRESHOLDS['pull-shark']).tier, 'silver');
  assert.equal(progress(1024, THRESHOLDS['pull-shark']).next, null);
});

test('describe formats singular units and next-tier hints', () => {
  const star = progress(1, THRESHOLDS.starstruck);
  assert.equal(describe(1, 'stars', star), 'no tier yet (1 star) · next Default at 16 (15 to go)');

  const shark = progress(6, THRESHOLDS['pull-shark']);
  assert.equal(
    describe(6, 'merged PRs', shark),
    'Default x1 (6 merged PRs) · next Bronze at 16 (10 to go)'
  );
  assert.equal(
    describe(21, 'merged PRs', progress(21, THRESHOLDS['pull-shark'])),
    'Bronze x2 (21 merged PRs) · next Silver at 128 (107 to go)'
  );

  const gold = progress(5000, THRESHOLDS.starstruck);
  assert.equal(describe(5000, 'stars', gold), 'Gold x4 (5000 stars) · highest tier');
});

test('runAudit excludes forks, finds the best owned repo, and builds the JSON report', async () => {
  const { fetchImpl, calls } = makeFetch({
    repoPages: [
      [
        repo('alpha', 5),
        repo('forked', 900, { fork: true }),
        repo('beta', 12),
      ],
    ],
    totalCount: 21,
  });
  const logs = [];
  const report = await runAudit('octocat', {
    asJson: true,
    token: null,
    fetchImpl,
    log: (line) => logs.push(line),
  });

  assert.equal(calls.length, 3);
  assert.match(calls[0].url, /\/users\/octocat$/);
  assert.match(calls[1].url, /\/users\/octocat\/repos\?per_page=100&page=1/);
  assert.match(calls[2].url, /\/search\/issues\?q=is%3Apr%20is%3Amerged%20author%3Aoctocat&per_page=1/);
  assert.equal(calls[0].headers.Authorization, undefined);

  assert.equal(report.user.login, 'octocat');
  assert.equal(report.user.name, 'The Octocat');
  assert.equal(report.user.repositories_scanned, 2);
  assert.equal(report.stars.total, 17);
  assert.equal(report.stars.max_on_single_repo, 12);
  assert.equal(report.stars.best_repo.name, 'beta');

  assert.equal(report.achievements.starstruck.tier, null);
  assert.equal(report.achievements.starstruck.remaining, 4);
  assert.equal(report.achievements['pull-shark'].value, 21);
  assert.equal(report.achievements['pull-shark'].tier, 'bronze');
  assert.equal(report.achievements['pull-shark'].next, 128);

  assert.equal(logs.length, 1);
  assert.deepEqual(JSON.parse(logs[0]), report);
});

test('runAudit prints the human report and sends auth only when a token is provided', async () => {
  const { fetchImpl, calls } = makeFetch({ totalCount: 6 });
  const logs = [];
  await runAudit('octocat', {
    token: 'test-token',
    fetchImpl,
    log: (line = '') => logs.push(line),
  });

  assert.equal(calls[0].headers.Authorization, 'Bearer test-token');
  const out = logs.join('\n');
  assert.match(out, /GitHub Achievements Audit — @octocat \(The Octocat\)/);
  assert.match(out, /Best repo: none public/);
  assert.match(out, /Pull Shark   Default x1 \(6 merged PRs\)/);
  assert.match(out, /Rate limit remaining — search: 29 · core: 55/);
  assert.doesNotMatch(out, /no GITHUB_TOKEN set/);
});

test('runAudit explains unauthenticated public-only results', async () => {
  const { fetchImpl } = makeFetch();
  const logs = [];
  await runAudit('octocat', {
    token: null,
    fetchImpl,
    log: (line = '') => logs.push(line),
  });
  const out = logs.join('\n');
  assert.match(out, /\(public-only, unauthenticated\)/);
  assert.match(out, /no GITHUB_TOKEN set/);
});

test('runAudit follows repository pagination only while pages are full', async () => {
  const fullPage = Array.from({ length: 100 }, (_, i) => repo(`r${i}`, 1));
  const { fetchImpl, calls } = makeFetch({ repoPages: [fullPage, [repo('last', 2)]], totalCount: 2 });
  const report = await runAudit('octocat', {
    asJson: true,
    token: null,
    fetchImpl,
    log: () => {},
  });
  assert.equal(calls.filter((c) => c.url.includes('/repos')).length, 2);
  assert.equal(report.user.repositories_scanned, 101);
  assert.equal(report.stars.max_on_single_repo, 2);
});

test('runAudit surfaces not-found, rate-limit, HTTP, and network errors clearly', async () => {
  const notFound = async () => jsonResponse({ message: 'Not Found' }, { status: 404 });
  await assert.rejects(
    runAudit('ghost', { fetchImpl: notFound, token: null, log: () => {} }),
    (err) => err.notFound === true && /was not found/.test(err.message)
  );

  const reset = 1800000000;
  const limited = async () =>
    jsonResponse(
      { message: 'API rate limit exceeded' },
      { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': String(reset) } }
    );
  await assert.rejects(
    runAudit('octocat', { fetchImpl: limited, token: null, log: () => {} }),
    (err) => err.rateLimited === true && err.message.includes(new Date(reset * 1000).toISOString())
  );

  const broken = async () => jsonResponse({ message: 'Server exploded' }, { status: 500 });
  await assert.rejects(
    runAudit('octocat', { fetchImpl: broken, token: null, log: () => {} }),
    /GitHub API 500 for \/users\/octocat: Server exploded/
  );

  const offline = async () => {
    throw new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } });
  };
  await assert.rejects(
    runAudit('octocat', { fetchImpl: offline, token: null, log: () => {} }),
    (err) => err.network === true && /ENOTFOUND/.test(err.message)
  );
});


test('parseArgs supports --json/--help/--version and rejects unknown flags', () => {
  assert.deepEqual(parseArgs(['lam-Mo', '--json']), { asJson: true, help: false, version: false, username: 'lam-Mo' });
  assert.equal(parseArgs(['--help']).help, true);
  assert.equal(parseArgs(['-h']).help, true);
  assert.equal(parseArgs(['--version']).version, true);
  assert.equal(parseArgs(['-v']).version, true);
  assert.throws(() => parseArgs(['--nope']), /Unknown option: --nope/);
});

test('main handles --help and --version without hitting the network', async () => {
  const logs = [];
  const errors = [];
  const exits = [];
  const log = (m = '') => logs.push(String(m));
  const error = (m = '') => errors.push(String(m));
  const exit = (code) => { exits.push(code); };
  const bomb = async () => { throw new Error('network should not be called'); };

  await main(['--help'], { log, error, exit, version: '9.9.9' });
  assert.match(logs.join('\n'), /Usage: node scripts\/audit\.mjs/);
  assert.deepEqual(exits, []);

  logs.length = 0;
  await main(['--version'], { log, error, exit, version: '9.9.9' });
  assert.deepEqual(logs, ['9.9.9']);

  logs.length = 0;
  await main([], { log, error, exit, version: '9.9.9' });
  assert.match(errors.join('\n'), /Usage: node scripts\/audit\.mjs <username>/);
  assert.deepEqual(exits, [1]);
});

test('cli prints usage errors cleanly', async () => {
  const errors = [];
  const exits = [];
  await cli(['--wat'], { error: (m = '') => errors.push(String(m)), log: () => {}, exit: (c) => exits.push(c) });
  assert.match(errors.join('\n'), /Unknown option: --wat/);
  assert.match(errors.join('\n'), /Usage: node scripts\/audit\.mjs/);
  assert.deepEqual(exits, [1]);
});
