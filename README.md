<div align="center">

<img src="assets/banner.svg" alt="GitHub Achievements Skill — audit your profile, build a real plan, earn it honestly" width="100%" />

# GitHub Achievements Skill

**An Agent Skill that audits your GitHub profile and builds an honest, step-by-step plan to earn achievements — without fake stars, spam, or bots.**

[![Agent Skill](https://img.shields.io/badge/Agent_Skill-SKILL.md-6f42c1?style=flat-square)](plugins/github-achievements/skills/github-achievements/SKILL.md)
[![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?style=flat-square)](https://docs.claude.com/en/docs/claude-code/plugins)
[![Node 18+](https://img.shields.io/badge/Node-18%2B-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

[English](README.md) · [العربية](README.ar.md) · [Achievement reference](docs/achievements.md) · [30-day playbook](docs/playbook.md) · [Launch kit](docs/launch-kit.md) · [FAQ](docs/faq.md)

</div>

---

## Why this exists

GitHub achievements are fun, but most "achievement guides" are either incomplete or teach you to game the system with star-for-star schemes and spam PRs. That gets accounts flagged, wastes maintainers' time, and turns a nice signal into noise.

This project takes the opposite approach: **a skill for AI agents that helps you earn achievements the same way you earn a good reputation — by doing real work.** It audits what you already have, shows exactly what is missing, and turns the gap into a short, realistic plan.

> **Not affiliated with GitHub.** Achievements, thresholds, and availability can change. Always verify on your own profile.

---

## What it does

| | |
|---|---|
| 🔍 **Audits your profile** | Reads your public repos, stars, and merged PRs, then maps them to achievement tiers. |
| 📊 **Shows real progress** | `1 / 16 stars to Starstruck`, `16 / 128 merged PRs to Pull Shark Silver`, and so on. |
| 🗺️ **Builds an honest plan** | Picks 1–3 actions that fit your stack and time budget — not a generic checklist. |
| 🛡️ **Refuses to cheat** | No fake stars, star trades, spam issues, sockpuppets, or fake co-authors. Ever. |

The skill works with **Claude Code**, **Cursor**, **Codex**, **Gemini CLI**, and any agent that can read a `SKILL.md` file.

---

## Install

### Claude Code (plugin marketplace)

```bash
/plugin marketplace add Iam-Moe/github-achievements-skill
/plugin install github-achievements@github-achievements
```

Then ask:

```text
Audit my GitHub achievements and give me a 30-day honest plan.
```

### Any agent (copy the skill)

```bash
git clone https://github.com/Iam-Moe/github-achievements-skill.git
cp -r github-achievements-skill/plugins/github-achievements/skills/github-achievements ~/.claude/skills/
```

For other agents, point them at:

```text
plugins/github-achievements/skills/github-achievements/SKILL.md
```

### CLI audit (no agent required)

```bash
git clone https://github.com/Iam-Moe/github-achievements-skill.git
cd github-achievements-skill
node scripts/audit.mjs your-username
```

Optional: set `GITHUB_TOKEN` to raise the API rate limit and include private contributions where GitHub exposes them.

```bash
GITHUB_TOKEN=ghp_xxx node scripts/audit.mjs your-username --json
```

---

## Quick start

```bash
# Human-readable report
node scripts/audit.mjs Iam-Moe

# Machine-readable report
node scripts/audit.mjs Iam-Moe --json > audit.json
```

Example output:

```text
GitHub Achievements Audit — @Iam-Moe (bmo)
https://github.com/Iam-Moe
Repositories scanned: 7 · Total stars: 2 · Best repo: Bemora.lol (1★)
Rate limit remaining — search: 9 · core: 50 (public-only, unauthenticated)

AUTOMATED PROGRESS
  Starstruck   no tier yet (1 star) · next Default at 16 (15 to go)
  Pull Shark   Default x1 (6 merged PRs) · next Bronze at 16 (10 to go)

MANUAL CHECKS (not reliably exposed by the REST API)
  Verify on your profile:
  https://github.com/Iam-Moe?tab=achievements
  - Pair Extraordinaire  co-authored commits on merged PRs
  - Galaxy Brain         accepted answers in Discussions Q&A
  - Quickdraw            issue/PR closed within 5 minutes
  - YOLO                 PR merged without review
  - Public Sponsor       public GitHub Sponsors payment
  - Finishing Touch      merged PRs improving GitHub UI quality
  - Heart On Your Sleeve, Open Sourcerer (switched off)
  - Arctic Code Vault, Mars 2020 (retired)
  - Proxima badges (GitHub staff only)
```

> Without `GITHUB_TOKEN`, only public merged PRs are counted. Profiles that count private
> contributions can show a higher Pull Shark tier than the unauthenticated audit.

---

## Achievements at a glance

Tier legend: **Default ×1** · **Bronze ×2** · **Silver ×3** · **Gold ×4**

### Earnable now

| Achievement | Badge | Tiers | What earns it |
|---|---|---|---|
| **Starstruck** | <img src="assets/badges/starstruck-default.png" width="56" alt="Starstruck badge"> | 16 · 128 · 512 · 4096 stars | A repository you own gets stars. |
| **Pull Shark** | <img src="assets/badges/pull-shark-default.png" width="56" alt="Pull Shark badge"> | 2 · 16 · 128 · 1024 merged PRs | Pull requests you open get merged. |
| **Pair Extraordinaire** | <img src="assets/badges/pair-extraordinaire-default.png" width="56" alt="Pair Extraordinaire badge"> | 1 · 10 · 24 · 48 co-authored PRs | Co-author commits on merged pull requests. |
| **Galaxy Brain** | <img src="assets/badges/galaxy-brain-default.png" width="56" alt="Galaxy Brain badge"> | 2 · 8 · 16 · 32 accepted answers | Answers accepted in GitHub Discussions Q&A. |
| **Quickdraw** | <img src="assets/badges/quickdraw-default.png" width="56" alt="Quickdraw badge"> | — | Close an issue or PR within 5 minutes of opening it. |
| **YOLO** | <img src="assets/badges/yolo-default.png" width="56" alt="YOLO badge"> | — | Merge a pull request without a review. |
| **Public Sponsor** | <img src="assets/badges/public-sponsor-default.png" width="56" alt="Public Sponsor badge"> | — | Sponsor open source through GitHub Sponsors, publicly. |
| **Finishing Touch** | <img src="assets/badges/finishing-touch-default.png" width="56" alt="Finishing Touch badge"> | 1 · 4 · 16 · 32 UI PRs | PRs that improve GitHub's UI quality get merged. |

### Switched off · retired · staff-only

| Achievement | Badge | Status | Notes |
|---|---|---|---|
| **Heart On Your Sleeve** | <img src="assets/badges/heart-on-your-sleeve-default.png" width="56" alt="Heart On Your Sleeve badge"> | Switched off | React with ❤️. Existing earners keep it; no longer awarded. |
| **Open Sourcerer** | <img src="assets/badges/open-sourcerer-default.png" width="56" alt="Open Sourcerer badge"> | Switched off | Merged PRs across public repositories. No longer awarded. |
| **Arctic Code Vault Contributor** | <img src="assets/badges/arctic-code-vault-contributor-default.png" width="56" alt="Arctic Code Vault badge"> | Retired | 2020 Arctic Code Vault archive. |
| **Mars 2020 Contributor** | <img src="assets/badges/mars-2020-contributor-default.png" width="56" alt="Mars 2020 badge"> | Retired | Repos used by NASA's Mars 2020 Helicopter Mission. |
| **Proxima Pioneer / Staffshipper / Staffuser** | <img src="assets/badges/proxima-pioneer-default.png" width="40" alt="Proxima Pioneer badge"> <img src="assets/badges/proxima-staffshipper-default.png" width="40" alt="Proxima Staffshipper badge"> <img src="assets/badges/proxima-staffuser-default.png" width="40" alt="Proxima Staffuser badge"> | GitHub staff only | Internal employee recognition badges. |

Full details, tier images, and verification steps: **[docs/achievements.md](docs/achievements.md)**.

---

## The honest rules

The skill enforces these, and so should you:

1. **No fake stars.** Buying stars, trading stars, or using alt accounts is inauthentic activity and can get your account restricted.
2. **No spam PRs or issues.** Maintainers can tell. A closed-as-spam PR does not help you, and it poisons the well for everyone.
3. **No sockpuppet answers.** Galaxy Brain requires answers that real maintainers accept.
4. **No fake co-authors.** Only add `Co-authored-by:` for someone who actually worked on the change.
5. **Respect maintainers.** Read `CONTRIBUTING.md`, keep diffs small, respond to review, and accept "no" gracefully.
6. **Disclose AI assistance** where the project asks you to. Using an agent is fine; pretending it did not happen is not.

The skill will **refuse** requests to automate star farming, mass-open issues/PRs, or generate fake engagement. That is a feature, not a limitation.

---

## Starstruck: the real path to 16 stars

Starstruck is the one achievement that depends on other people finding your work useful. There is no shortcut that survives scrutiny.

A repeatable path:

1. **Scratch your own itch.** Build the small tool, template, or action you wished existed.
2. **Make the first screen count.** A clear one-line pitch, a GIF or screenshot, and a copy-paste quick start.
3. **Add topics and a license.** `github-actions`, `cli`, `developer-tools`, `ai`, `claude` — whatever actually fits.
4. **Write for search.** Use the words people type: "GitHub achievements", "Claude skill", "audit GitHub profile".
5. **Share where it is welcome.** Relevant Discord/Slack communities, `r/ClaudeAI`, `r/github`, Hacker News `Show HN`, Dev.to. Read each community's self-promotion rules first.
6. **Ship updates.** A repo that is clearly alive earns more stars than a one-day launch.

> 16 real stars is achievable for a genuinely useful tool. 16 bought stars is a liability.

The repo includes a ready-to-edit **[launch kit](docs/launch-kit.md)** with post drafts for X, LinkedIn, Reddit, Hacker News, and Dev.to.

---

## How the audit works

`scripts/audit.mjs` uses the public GitHub REST API and needs no dependencies:

- **Starstruck** — reports your best repository by stars and your total stars.
- **Pull Shark** — searches for merged PRs authored by you.
- **Everything else** — the REST API does not expose accepted answers, co-authored commits, review state, sponsorship status, or GitHub's UI-quality PR classification reliably, so the skill tells you to verify those on your profile instead of guessing.
- **Rate limits** — works unauthenticated (60 requests/hour); set `GITHUB_TOKEN` for 5,000 requests/hour.

The report is read-only. It never creates issues, PRs, stars, or follows.

---

## FAQ

**Is this allowed?**  
Yes. Auditing your profile and planning real contributions is normal open-source work. The skill explicitly refuses fake engagement.

**Will I get flagged?**  
Not for using the skill. You can get flagged for spam, fake stars, or inauthentic activity — which the skill will not help you do.

**Why not automate the PRs?**  
Because low-quality automated PRs waste maintainers' time and violate the spirit (and often the rules) of the projects you target. The skill helps you find and ship one good change at a time.

**An achievement is not showing up.**  
Achievements can lag by hours or days. Check your profile's **Achievements** tab and the achievement detail page for history.

**Can I still earn Arctic Code Vault or Mars 2020?**  
No. Both were tied to 2020 events and are retired. **Heart On Your Sleeve** and **Open Sourcerer** were switched off and cannot be earned by new accounts. **Proxima** badges are GitHub staff-only.

More: **[docs/faq.md](docs/faq.md)**.

---

## Repository layout

```text
.
├── .claude-plugin/marketplace.json          # Claude Code marketplace
├── scripts/audit.mjs                        # Convenience wrapper
├── plugins/github-achievements/
│   ├── .claude-plugin/plugin.json           # Plugin manifest
│   └── skills/github-achievements/
│       ├── SKILL.md                         # The agent skill
│       └── scripts/audit.mjs                # Canonical audit CLI
├── docs/
│   ├── achievements.md                      # Every achievement + tiers
│   ├── playbook.md                          # 30-day honest plan
│   ├── launch-kit.md                        # Post drafts
│   └── faq.md
└── assets/                                  # Banner + badge images
```

---

## Contributing

Contributions are welcome — especially corrections to achievement thresholds, new verification steps, and translations. Read [CONTRIBUTING.md](CONTRIBUTING.md) first.

If this helped you earn something honestly, a star is appreciated. If it did not, open an issue and tell us what is missing.

---

## License

[MIT](LICENSE) © 2026 Iam-Moe

<div align="center">

[![Star History Chart](https://api.star-history.com/svg?repos=Iam-Moe/github-achievements-skill&type=Date)](https://star-history.com/#Iam-Moe/github-achievements-skill&Date)

</div>
