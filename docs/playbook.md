# The honest 30-day playbook

A realistic plan for earning GitHub achievements through genuine contributions. It assumes about **3–5 hours per week**. If you have less time, scale each week down rather than skipping verification.

> The goal is not the badges. The badges are a side effect of shipping useful work and being a good collaborator.

---

## Week 0 — Audit

Run the audit and look at your profile:

```bash
node scripts/audit.mjs <username>
```

Then open `https://github.com/<username>?tab=achievements` and check the detail pages for anything the script cannot see.

Write down:

| Achievement | Current | Next tier at | Do I care? |
|---|---|---|---|
| Starstruck | 1★ | 16★ | yes / no |
| Pull Shark | 6 merged | 16 | yes / no |
| Galaxy Brain | ? | 8 | yes / no |
| Pair Extraordinaire | ? | 10 | maybe |
| Quickdraw | ? | — | |
| YOLO | ? | — | |
| Public Sponsor | ? | — | |
| Finishing Touch | ? | 4 | |

Pick **two** to pursue this month. One should be a contribution achievement (Pull Shark, Galaxy Brain, Pair Extraordinaire, Finishing Touch); one can be a launch achievement (Starstruck).

---

## Week 1 — One real fix

**Target:** Pull Shark, or progress toward it.

1. Choose a project you already use. Open its `CONTRIBUTING.md` and issue templates.
2. Search for a small, real problem:

   ```text
   is:issue is:open label:"good first issue" language:JavaScript
   is:issue is:open label:"help wanted" no:assignee
   ```

3. Reproduce the issue locally. Write down the exact steps.
4. Make the smallest correct change. Add or update a test if the project has tests.
5. Open one PR. In the description, include:
   - What was wrong.
   - What you changed and why.
   - How you tested it (commands and output).
   - Screenshots for UI changes.

**Do not:** ask the maintainer to merge, open multiple PRs on the same issue, or submit a change you cannot explain.

---

## Week 2 — Follow through

**Target:** get that PR merged, or learn from the review.

- Respond to review comments within a day or two.
- If the maintainer asks for changes, make them. If the PR is declined, thank them and move on.
- If the PR is stale after a week, a single polite follow-up is fine. Repeated pings are not.
- Once merged, note the PR link for your Pull Shark history.

**If you have time left:** answer one Q&A discussion in a repository you know (see Week 3).

---

## Week 3 — Share knowledge

**Target:** Galaxy Brain.

1. Find Q&A discussions in repositories you use. They live under the **Discussions** tab in the **Q&A** category.
2. Pick a question you can genuinely answer. Reproduce the problem if needed.
3. Use this template:

   ```markdown
   ### What is happening
   <one or two sentences>

   ### Why
   <root cause, with a link or snippet>

   ### Fix
   <smallest working snippet or steps>

   ### Verification
   <what you ran and the result>

   If this solved it, marking it as the answer helps others find it.
   ```

4. Do not ask for acceptance in the answer text; the sentence above is optional and should not be repeated.
5. Answer two or three questions. Acceptance is up to the asker and maintainers.

---

## Week 4 — Ship something of your own

**Target:** Starstruck.

1. Pick a small problem you can solve in a weekend. A CLI, a template, a GitHub Action, or an agent skill all work.
2. Write the README first:
   - One-line pitch.
   - Screenshot or GIF.
   - Install in one command.
   - Quick start in under 60 seconds.
   - License.
3. Add topics that match what people search for.
4. Share it in one or two communities where self-promotion is allowed. Follow each community's rules.
5. Respond to feedback and ship one improvement in the first week.

**Never** buy stars, trade stars, join star-for-star groups, or use alt accounts. That is inauthentic activity and can get your account restricted.

---

## Optional extras

### Pair Extraordinaire

Pair with a teammate on a real issue. Put the trailer on the commit itself:

```text
Co-authored-by: Teammate Name <123456+teammate@users.noreply.github.com>
```

Only use this when the co-author actually contributed. The email must be linked to their GitHub account.

### Quickdraw

When you open an issue or PR and immediately realize it is a duplicate, typo, or already fixed, close it with a one-line explanation within five minutes. This is normal triage. Do not create junk to close it.

### YOLO

In a repository you own, open a PR with your change, wait for CI, and merge without a review. Only do this where you own the rules.

### Public Sponsor

If you can afford it, sponsor a maintainer or project you rely on through GitHub Sponsors and choose a public sponsorship. Never sponsor someone as a swap.

### Finishing Touch

Contribute a real UI, accessibility, or interaction fix to a GitHub-owned public UI project such as Primer React or Primer CSS. Check that project's contributing guide, include before/after screenshots, and keep the change focused. Only PRs that GitHub classifies as improving UI quality count.

---

## Templates

### Pull request description

```markdown
## What changed
<short summary>

## Why
Fixes #<issue> — <one sentence on the user impact>

## How I tested
- [ ] Ran `<command>` and saw `<result>`
- [ ] Added/updated test for `<case>`

## Notes
<anything reviewers should know, including AI assistance if the project asks for disclosure>
```

### Commit with a co-author

```text
fix(parser): handle empty input without throwing

Co-authored-by: Teammate Name <123456+teammate@users.noreply.github.com>
```

### Launch post checklist

- [ ] README has a one-line pitch and a screenshot/GIF
- [ ] Install is one command
- [ ] License and topics set
- [ ] Posted where self-promotion is allowed
- [ ] Replies enabled and checked for a few days
- [ ] No star requests, no vote brigades, no alt accounts

---

## Anti-patterns that will backfire

- Buying stars or joining "star for star" rings.
- Opening dozens of AI-generated PRs with no understanding of the code.
- Commenting "please review" on every PR.
- Mass-opening and closing issues for Quickdraw.
- Creating alternate accounts to answer and accept your own questions.
- Adding fake `Co-authored-by:` trailers.
- Bypassing required reviews in repositories that do not belong to you.
- Spamming the same launch post across unrelated communities.

---

## Track it

Re-run the audit at the end of the month:

```bash
node scripts/audit.mjs <username>
```

Then check your achievements tab. If a metric did not move, that is normal — merge and acceptance timing is outside your control. Keep shipping.
