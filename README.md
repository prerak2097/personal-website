# Personal blog

Minimal blog built with Next.js and Tailwind. Posts are Markdown files;
there is no database and no CMS.

## Write a post

Create `posts/<slug>.md`:

```markdown
---
title: "Post Title"
date: "2026-12-19"
---

Post body in Markdown.
```

Push to `main` to publish. The post appears on the home page and at
`/posts/<slug>`.

## Develop

```bash
npm install
npm run dev   # http://localhost:3000
```
