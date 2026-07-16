---
name: final-portfolio-commit
description: Use only when the user explicitly requests the final portfolio commit. Do not use during implementation milestones, previews, testing, or routine saves.
---

# Final Portfolio Commit

1. Confirm the branch is `redesign/portfolio-v2`.
2. Inspect Git status and all diffs.
3. Identify unexpected or unrelated files before staging.
4. Run the production build, type/Astro checks, and relevant validation.
5. Scan the staged scope for secrets and prohibited practicum information.
6. Present the proposed file list and commit message before committing.
7. Stage files explicitly; never use `git add .` or `git add -A`.
8. Use Conventional Commits: `<type>(<scope>): <concise imperative summary>`.
9. Default expected final message: `feat(portfolio): redesign portfolio experience`.
10. Create only the local commit.
11. Do not push, merge, publish, deploy, or amend unless explicitly requested.
12. Report the commit hash and remaining worktree status.
