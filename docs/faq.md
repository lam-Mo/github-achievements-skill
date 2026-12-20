# FAQ

### Is this allowed under GitHub's Terms of Service?

Yes. Auditing your own profile, planning real contributions, and sharing your own project are normal open-source activity. The skill explicitly refuses fake stars, star trading, bots, spam, sockpuppets, and fake co-authors — those are the behaviors that are not allowed.

### Will using this get me flagged?

Not by itself. You can get flagged for spam, inauthentic activity, or fraud — the things the skill refuses to help with. A useful contribution or a genuinely useful repo is not spam.

### Why can't the audit compute every achievement?

Some data is not reliably exposed by GitHub's REST API:

- Accepted discussion answers (Galaxy Brain).
- Co-authored commit history (Pair Extraordinaire).
- Whether a PR was merged without review (YOLO).
- Sponsorship totals (Public Sponsor).
- GitHub's UI-quality classification (Finishing Touch).

The script shows Starstruck and Pull Shark progress and tells you which ones to check on your profile instead of guessing.

### Why not automate opening pull requests?

Because maintainers can tell, it wastes their time, and it can violate repository and GitHub rules. The skill helps you find one good change and describe it well. You still do the work.

### Do private contributions count?

Often yes. GitHub's achievement pages can include private repositories. The audit only sees public repositories unless you set `GITHUB_TOKEN` with access to private repos. Starstruck's star scan only uses public data and repositories you own.

### Do stars on forks or organization repos count for Starstruck?

Starstruck is tied to repositories you own. The audit scans non-fork repositories returned by `/users/{username}/repos?type=owner`. Organization-owned repositories are not included in that scan. Verify your own profile if you contribute through an organization.

### How accurate are the tier thresholds?

The thresholds in this repo are checked against live profile data and community records as of **2026-12-20**. GitHub can change thresholds or retire achievements at any time. Always confirm on your profile.

### Why doesn't my new achievement show up yet?

Achievements can lag by hours or days after a merge, accepted answer, or sponsorship. Check the achievement detail page for history. If it still is not there after a week, open an issue and we can look into the documented criteria.

### Can I still earn Heart On Your Sleeve or Open Sourcerer?

No. Both were experimental and GitHub switched them off. Existing earners keep their badges.

### Can I still earn Arctic Code Vault Contributor or Mars 2020 Contributor?

No. Both were tied to 2020 events and are retired.

### What are the Proxima badges?

Internal GitHub staff recognitions (Proxima Pioneer, Proxima Staffshipper, Proxima Staffuser). They cannot be earned by the public.

### Do GitHub Sponsors sponsorships cost money?

Yes. Public Sponsor requires a real sponsorship through GitHub Sponsors. Only do it if you genuinely want to support a maintainer. The skill never recommends it as a first step.

### Does Pair Extraordinaire work in private repositories?

It can, if the merged PR with the co-authored commit is counted by GitHub. The other person must have a GitHub account linked to the email in the trailer.

### Does this work with Cursor, Codex, or Gemini CLI?

Yes. The skill is a plain `SKILL.md` following the Agent Skills format. Install the directory wherever your agent loads skills, or point the agent at the file directly. The CLI audit only needs Node 18+.

### Is it free?

Yes. MIT licensed. No telemetry. The CLI reads the public GitHub API and writes nothing except the report you see (or JSON when you pass `--json`).

### Can I contribute corrections or translations?

Yes — see [CONTRIBUTING.md](../CONTRIBUTING.md). Threshold corrections with a live profile link are especially welcome.
