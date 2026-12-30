# Pradumn’s technical notes

[Site](https://pradumn12.github.io/Technical-content/) · [Workflow](https://github.com/pradumn12/Technical-content/actions) · [Pages settings](https://github.com/pradumn12/Technical-content/settings/pages)

## Write a note

1. Create a folder under `src/content/notes/` with a permanent name like `database-locks`. Add `index.md` using the template below. You can do this through GitHub’s **Add file** menu or a local editor.
2. Add images to that folder. Use relative paths such as `![Description of the diagram](./locks.png)`. Use trusted, sanitized SVGs only. Include a text explanation below each figure.
3. Set `draft: false` when ready and push to `main`. GitHub Actions builds the site and deploys it when Pages is set to **GitHub Actions**. Check the workflow for errors. Revert a bad commit to redeploy the previous content.

**Everything committed is public**, including drafts and old revisions. The draft flag only removes a note from the built site. Never commit confidential material.

````markdown
---
title: How locks protect a row
summary: What a second writer sees while the first transaction is open.
updated: 2026-03-17
topics: [databases]
draft: true
---

Two transactions want to change the same row.

```mermaid A second writer waits for the first writer to commit.
flowchart LR
  A[First writer commits] --> B[Second writer proceeds]
```

The waiting writer can proceed once the lock is released.
````

Use lowercase hyphenated topics and YYYY-MM-DD dates. The build renders Mermaid flowcharts and sequence diagrams using beautiful-mermaid, which supports a subset of Mermaid syntax.

## Local development

Use Node 24 and run `npm ci` followed by `npm run dev` for draft previews. For production search, link checks and full-size figure links run `npm run build` and `npm run preview`, then visit the printed URL under `/Technical-content/`. The build creates static files in dist. Keep this base path if using the current repository name.

For the optional browser smoke test, serve dist at /Technical-content/ on localhost port 4180 and run `node test.mjs` with Chromium installed at /usr/bin/chromium.

## Cost and limits

The current configuration requires no paid services. The site uses a free github.io address, local fonts, static diagrams, in-browser search and standard Linux runners in a public repository. No metered API, external database, paid font or custom domain is configured.

- [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) include a 1 GB published site and a soft 100 GB monthly bandwidth limit. Excess usage can result in throttling or needing another host.
- [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) can change if you switch to larger runners, private repositories or additional billable storage. Private Pages publishing can require a paid plan.
- A custom domain usually has annual renewal fees. No domain purchase is needed. Check current terms before enabling additional services.
