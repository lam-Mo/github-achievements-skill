# AGENTS.md

This repository is an **Agent Skill** for auditing GitHub achievements and coaching honest contributions.

- **Canonical instructions:** `plugins/github-achievements/skills/github-achievements/SKILL.md`
- **Reference data:** `docs/achievements.md`
- **Honest plan:** `docs/playbook.md`
- **Audit CLI:** `node plugins/github-achievements/skills/github-achievements/scripts/audit.mjs <username>` or the root wrapper `node scripts/audit.mjs <username>`

## Rules for agents working in this repo

1. Keep the audit read-only: GET requests to `api.github.com` only.
2. Never add automation for fake stars, spam pull requests/issues, sockpuppet Q&A answers, or fake co-authors.
3. When changing achievement data, update all synced files listed in `CONTRIBUTING.md` and include a source.
4. Run `npm run check` before proposing changes.
5. Do not print or commit tokens.

For users asking about their achievements, load the `SKILL.md` above and follow its workflow and output template.
