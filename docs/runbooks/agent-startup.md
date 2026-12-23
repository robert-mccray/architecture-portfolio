# Use Codex and Claude together — Architecture Portfolio

Start with [copyable prompts](../AGENT-STARTUP-PROMPTS.md). Use GitHub issues/PRs as the shared coordination channel. Do not run both agents in one checkout.

## Workspace setup (owner, once per repository)

Use an authenticated normal Git terminal with approved repo access; verify the existing folder before cloning. Never replace an existing clone or dirty worktree. Example from an empty parent directory (PowerShell or Bash, one command at a time):

```sh
git clone https://github.com/robert-mccray/architecture-portfolio.git architecture-portfolio-Integration
cd architecture-portfolio-Integration
git remote -v
git fetch origin --prune
git remote show origin
git status --short
git worktree list
# Use the confirmed default branch instead of main if different.
# Replace 123 and 124 with distinct claimed issue numbers.
git worktree add -b feat/codex-123 ../architecture-portfolio-Codex origin/main
git worktree add -b feat/claude-124 ../architecture-portfolio-Claude origin/main
```

For cloud sessions use separate isolated repo checkouts and distinct task branches instead. If a worktree already exists, inspect it and reuse only if appropriate; never force it. If git metadata is missing or DNS/auth fails, stop publishing until a verified real checkout is available; do not push reconstructed history.

## Start and coordinate

1. Engineering lead reviews current GitHub issues and dependencies, assigns two nonoverlapping issues, and records paths and criteria. Do not assume the example issue numbers exist.
2. In Codex select the Codex folder/repo and paste its startup prompt. In Claude select the Claude folder/repo and paste its startup prompt. Grant only scoped tools and network access; never global unrestricted access.
3. Each agent claims its issue with base SHA, branch, scope and required runtime resources. Use separate ports, DBs, environment files, temporary directories and test data. See [parallel development](parallel-development.md).
4. Commit verified task changes, open PRs, link issue and handoff. Each agent reviews the other agent's current PR head, not its own. Shared dependencies or conflicting files wait for an explicit owner decision.
5. Owner reviews CI and security outcomes, authorizes merges explicitly, then integration lead checks combined behavior. With clean checkouts, fetch origin and start new task branches from updated default branch; never overwrite dirty work.
6. For evening work append overnight instructions; morning review uses the prompt in the startup document. Blockers are recorded, not silently bypassed.

## Verification
npm ci; npm run lint; npm run build; validate responsive routes and links in local preview.

## Security
Do not copy private source, internal configurations or sensitive evidence into this public-facing portfolio. Verify project claims; no deployment, DNS changes or resume changes without scope approval.

See [architecture](../ARCHITECTURE.md), [security](../SECURITY.md), [roadmap](../ROADMAP.md) and [project state](../PROJECT-STATE.md).
