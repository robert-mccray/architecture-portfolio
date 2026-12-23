# Architecture Portfolio: initialization and startup prompts

Search for **AGENT-STARTUP-PROMPTS** whenever starting a new session. Copy only the relevant prompt into ChatGPT, Codex or Claude. Use [the operating runbook](runbooks/agent-startup.md) for workspace setup.

Repository: https://github.com/robert-mccray/architecture-portfolio

## 1. Initialize or resume (ChatGPT engineering lead)

```text
Open https://github.com/robert-mccray/architecture-portfolio. Read AGENTS.md, CLAUDE.md, docs/PROJECT-STATE.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SECURITY.md and docs/runbooks/agent-startup.md. Inspect current default branch, existing issues, PRs, handoffs and CI. My objective is [insert objective]. Assess gaps and update the proposed roadmap only where necessary; preserve existing work. Prepare two independent, unblocked GitHub assignments with exact scope, dependencies, acceptance criteria, test commands and approval gates. Do not duplicate active issues. Coordinate Codex and Claude and report decisions requiring my approval. Do not merge or deploy without my approval.
```

## 2. Codex startup prompt

```text
Open my separate architecture-portfolio-Codex worktree (or the assigned isolated cloud checkout) for https://github.com/robert-mccray/architecture-portfolio. Read AGENTS.md, docs/PROJECT-STATE.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SECURITY.md, docs/runbooks/agent-startup.md, latest handoffs and assigned issue. Verify repository, branch, current origin/default branch, dirty changes, ancestry and permissions. My assigned scope is [issue number and approved objective]. Preferred lane: Frontend, build reliability, routing and release verification. Claim only an unblocked issue with explicit paths; check other agent's assignments first. Implement, verify with actual commands, document results, publish only to your feature branch if authorized, create/update PR and handoff. Independently review Claude's PR when assigned. Do not merge, deploy, bypass security or change another checkout. If blocked, record it and only pick another authorized independent issue.
```

## 3. Claude startup prompt

```text
Open my separate architecture-portfolio-Claude worktree (or the assigned isolated cloud checkout) for https://github.com/robert-mccray/architecture-portfolio. Read CLAUDE.md, AGENTS.md, docs/PROJECT-STATE.md, docs/ROADMAP.md, docs/ARCHITECTURE.md, docs/SECURITY.md, docs/runbooks/agent-startup.md, latest handoffs and assigned issue. Verify repository, branch, current origin/default branch, dirty changes, ancestry and permissions. My assigned scope is [issue number and approved objective]. Preferred lane: Architecture/content accuracy, accessibility, evidence provenance and independent review. Claim only an unblocked issue with explicit paths; check other agent's assignments first. Implement, verify with actual commands, document results, publish only to your feature branch if authorized, create/update PR and handoff. Independently review Codex's PR when assigned. Do not merge, deploy, bypass security or change another checkout. If blocked, record it and only pick another authorized independent issue.
```

## 4. Overnight (append to either startup prompt)

```text
Continue approved independent work while I am away. Check issue dependencies and ownership before every task; never start blocked or unapproved work. Keep exact commit/PR links, check outputs, blockers, security findings, coordination and next steps in the handoff. If blocked by approval, network or tool limits, report it and continue other independent approved tasks if available. Stop when no safe authorized work remains. Do not merge to main, modify production, secrets, permissions, spend money or make major architecture decisions without my approval. Never bypass controls. Sessions may stop; report last verified progress, not assumptions.
```

## 5. Morning review (ChatGPT)

```text
Review https://github.com/robert-mccray/architecture-portfolio overnight activity: current issues, PRs, commits, CI, vulnerability findings and handoffs. Cross-check evidence against current heads, flag risks and approvals, recommend merge order and prepare the next independent Codex/Claude assignments. Do not merge until I explicitly approve the exact PRs and heads.
```

## Project-specific scope and gates

- Codex: Frontend, build reliability, routing and release verification.
- Claude: Architecture/content accuracy, accessibility, evidence provenance and independent review.
- Verify: npm ci; npm run lint; npm run build; validate responsive routes and links in local preview.
- Security: Do not copy private source, internal configurations or sensitive evidence into this public-facing portfolio. Verify project claims; no deployment, DNS changes or resume changes without scope approval.

The actual issue scope supersedes these suggested lanes; no prompts automatically grant tool access or keep sessions running.
