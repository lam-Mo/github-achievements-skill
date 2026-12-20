# Security Policy

## Scope

This repository contains documentation and a read-only Node.js audit script. It should never:

- Send your GitHub token anywhere except `https://api.github.com`.
- Write to GitHub (create issues, pull requests, stars, follows, or sponsorships).
- Store or transmit audit results.

If you find behavior that violates this, report it privately.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab.
2. Click **Report a vulnerability**.
3. Include the affected file, reproduction steps, and impact.

Do not open a public issue for a security report, and do not include real tokens or personal data.

## Tokens

- Never paste a `GITHUB_TOKEN` or personal access token into an issue, PR, or discussion.
- If a token is exposed, revoke it immediately in GitHub settings and create a new one.
- Prefer fine-grained tokens with read-only public access when running the audit authenticated.

## Supported versions

The `main` branch receives fixes. Only the latest released version is supported.
