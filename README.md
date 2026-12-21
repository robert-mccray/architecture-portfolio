# Robert McCray — Engineering Portfolio

A React + TypeScript portfolio covering cloud/platform engineering, data and healthcare systems, AI orchestration, and full-stack products.

- **Project index:** searchable, filterable catalog with individual engineering summaries.
- **Architecture gallery:** preserves original diagrams and existing case-study URLs.
- **Evidence:** project types distinguish applications, prototypes, and reference designs. Private repository source and sensitive configuration are not included.

## Development

```sh
npm ci
npm run build
npm run dev
```

Project records are maintained in `src/data/projects.ts`. Verify repository visibility and the accuracy of project descriptions before adding public links. New or updated project IDs should remain stable.

Cloudflare Workers uses `wrangler.jsonc` to publish Vite's `dist/` assets and provide SPA fallback for direct navigation to project URLs. In the Cloudflare Workers Builds dashboard, use Node 22, build command `npm run build`, production deploy command `npx wrangler deploy`, and preview deploy command `npx wrangler versions upload`. For an authenticated manual deploy, run `npx wrangler deploy`. Do not commit account credentials.

[Live portfolio](https://architecture-portfolio.mccrayrobert26.workers.dev/)
