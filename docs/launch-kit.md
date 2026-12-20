# Launch kit

Ready-to-edit posts for sharing this repo honestly. Do not spam the same text everywhere; adapt it and read each community's rules first.

- **Repo:** `https://github.com/Iam-Moe/github-achievements-skill`
- **One-liner:** An Agent Skill that audits your GitHub achievements and builds an honest plan to earn them — no fake stars, no spam.
- **Suggested topics:** `github`, `achievements`, `agent-skills`, `claude-code`, `ai-agents`, `productivity`, `developer-tools`, `open-source`
- **Suggested description:** `An Agent Skill for Claude Code, Cursor, Codex and other AI agents: audit your GitHub achievements and build an honest plan to earn more. No fake stars, no spam.`

---

## X / Twitter

```text
I built a small Agent Skill that audits your GitHub achievements and gives you an honest 30-day plan to earn more.

It computes Starstruck and Pull Shark progress from public data, explains the rest, and refuses to help with fake stars or spam PRs.

Works with Claude Code, Cursor, Codex, Gemini CLI.

https://github.com/Iam-Moe/github-achievements-skill
```

Thread follow-ups:

```text
1/ Install in Claude Code:
/plugin marketplace add Iam-Moe/github-achievements-skill
/plugin install github-achievements@github-achievements

Or clone and copy the skill folder. The CLI audit needs Node 18+ and no dependencies.
```

```text
2/ What's inside:
- All known GitHub achievements with tier badges
- A read-only audit script for Starstruck + Pull Shark
- A 30-day honest playbook
- Templates for PRs, co-authored commits, and Q&A answers

No telemetry. MIT.
```

---

## LinkedIn

```text
GitHub achievements are a fun way to reflect real open-source work. I wanted a tool that helps people earn them without gaming the system, so I built GitHub Achievements Skill.

It is an Agent Skill for Claude Code, Cursor, Codex, Gemini CLI, and other agents that:

- Audits a GitHub profile and shows real progress toward tiers
- Builds a 30-day plan based on genuine contributions
- Documents every known achievement and its tiers
- Refuses fake stars, star trades, spam PRs, and fake co-authors

The audit script is zero-dependency Node and runs entirely from public GitHub data.

Open source, MIT: https://github.com/Iam-Moe/github-achievements-skill
```

---

## Reddit

Check each subreddit's rules and self-promotion policy before posting. Prefer one subreddit where the tools are genuinely relevant.

**r/ClaudeAI** (demonstrate the skill, not just the link):

```text
Title: Built an agent skill that audits GitHub achievements (and refuses to farm them)

I made a small Agent Skills package for Claude Code/Cursor/Codex. It audits a GitHub profile, shows how far you are from the next Starstruck/Pull Shark tier, and turns the rest into a realistic 30-day plan.

It also explicitly refuses fake stars, spam PRs, and sockpuppets — the whole point is to earn them honestly.

Repo: https://github.com/Iam-Moe/github-achievements-skill

Feedback on the SKILL.md structure or missing achievements is welcome.
```

**r/github** or **r/opensource**:

```text
Title: An open-source Agent Skill + CLI that audits GitHub achievements honestly

It reads only public GitHub data, prints a read-only report, and includes a guide to every known achievement and its tiers.

No telemetry, MIT licensed. Happy to fix any threshold that's out of date.
```

---

## Hacker News (Show HN)

```text
Title: Show HN: GitHub Achievements Skill – an Agent Skill for honest contributions
URL: https://github.com/Iam-Moe/github-achievements-skill

I built a small Agent Skills package plus a zero-dependency Node CLI that audits a GitHub profile's achievement progress (Starstruck, Pull Shark) and documents the rest. The skill's instructions push an agent toward real fixes, real Q&A answers, and real co-authored work — and explicitly refuse star farming and spam PRs.

The audit reads public GitHub data only. Curious whether the tier data and the SKILL.md structure hold up for people using other agents.
```

---

## Dev.to / blog outline

1. **Why achievements are a bad thing to game** — the signal is the point.
2. **What the skill does** — audit, plan, guardrails.
3. **How the audit works** — two REST endpoints and the tier table.
4. **How the skill is packaged** — `SKILL.md`, plugin manifest, marketplace.
5. **Demo** — paste the audit output.
6. **What it refuses** — fake stars, spam, sockpuppets.
7. **Try it** — install commands and repo link.

---

## Awesome lists (only where contribution is welcome)

Before opening a PR, read the list's contribution rules. Many awesome lists accept tools in a single, specific format and reject self-promotion that ignores the template.

Candidate categories:

- Agent skills / Claude Code plugins lists.
- Developer productivity tools.
- GitHub CLI tools.

Suggested entry format (check the target list's exact style):

```markdown
- [github-achievements-skill](https://github.com/Iam-Moe/github-achievements-skill) — Agent Skill + zero-dependency CLI that audits GitHub achievements and builds an honest plan to earn more.
```

Do not open more than a few targeted additions, and do not post the link in unrelated issue threads.

---

## Suggested 2-week schedule

| Day | Action |
|---|---|
| 1 | Publish repo, release v1.0.0, pin it to your profile |
| 2 | Share on X/LinkedIn with a screenshot of the audit output |
| 3 | Post to one relevant subreddit |
| 4 | Answer feedback, fix issues |
| 7 | Post a short update with any fixes or new tiers |
| 10 | Submit to 1–2 awesome lists that accept tools |
| 14 | Review progress, thank contributors, ship improvements |

---

## What not to do

- No star-for-star requests, follow trains, or DM spam.
- No posting the same link in multiple unrelated subreddits or Discord servers.
- No asking people to star "to help me get Starstruck". Build something useful and let stars follow.
- No fake accounts or comment pods.

The fastest way to get 16 genuine stars is a tool that solves a real problem for a small group of people.
