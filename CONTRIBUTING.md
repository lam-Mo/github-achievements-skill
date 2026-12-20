# Contributing

Thanks for helping make this skill more accurate and useful.

## Ground rules

- **Honesty first.** Contributions must not help farm stars, spam PRs/issues, use bots, create sockpuppets, or fake co-authors.
- **Be kind.** Follow the [Contributor Covenant](https://www.contributor-covenant.org/version/2/1/code_of_conduct/) in issues and PRs.
- **Evidence beats guesses.** For achievement thresholds or status changes, link a live profile or official GitHub source.

## What we welcome

- Corrections to achievement names, descriptions, tiers, or availability, with a live example profile where possible.
- Missing achievements or profile highlights we overlooked.
- Better honest recipes in the playbook or skill instructions.
- Translations (a full `README.ar.md` exists; other languages welcome).
- Read-only audit improvements that respect rate limits and privacy.
- Bug fixes and clearer error messages in `audit.mjs`.

## What we will not merge

- Star trading, fake-star services, bot scripts, mass-PR scripts, or "auto-answer" tools.
- Scrapers that ignore rate limits or require storing other people's tokens.
- Changes that write to GitHub (create issues, PRs, stars, follows) from this repo.
- Promotional links added to the README without relevance.

## Development

Requirements: Node 18+. No dependencies.

```bash
git clone https://github.com/lam-Mo/github-achievements-skill.git
cd github-achievements-skill

# syntax check
npm run check

# run the audit against a public profile
node scripts/audit.mjs lam-Mo
node scripts/audit.mjs lam-Mo --json
```

The canonical script lives at:

```text
plugins/github-achievements/skills/github-achievements/scripts/audit.mjs
```

`scripts/audit.mjs` is a thin wrapper that imports it so both `node scripts/audit.mjs` and plugin installs work.

## Keeping files in sync

When adding or changing an achievement:

1. Badge images: `assets/badges/<slug>-<tier>.png`.
2. Reference: `docs/achievements.md`.
3. README tables: `README.md` and `README.ar.md`.
4. Skill guidance: `plugins/github-achievements/skills/github-achievements/SKILL.md`.
5. If it belongs in the manual list: `plugins/github-achievements/skills/github-achievements/scripts/audit.mjs`.
6. Run `npm run check`, `npm test`, and `node scripts/audit.mjs <username>`.

## Pull requests

- Keep one logical change per PR.
- Describe what changed and why, and include the output of `npm run check` and the audit command if relevant.
- For data changes, include the profile URL you used to verify.
- Update docs in the same PR.

## Commits

Conventional prefixes are appreciated:

```text
docs: correct Finishing Touch tier thresholds
fix(audit): handle rate limit reset header
feat: add <new achievement>
```

## Security

Do not paste tokens, `.env` contents, or private profile data in issues or PRs. See [SECURITY.md](SECURITY.md).
