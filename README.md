# Datenshi Portal

Source of [datenshi.pw](https://datenshi.pw): a statically generated Next.js (Pages Router) site with the community blog.

## Development

Requires Node.js 24.

```bash
npm ci
npm run dev     # http://localhost:3000, regenerates posts on change
npm run build
npm run lint
```

## Writing a post

Add a Markdown file to `posts/<category>/`, named `YYYY-MM-DD-title.md`. Categories used by the blog filter: `osu`, `minecraft`, `events`, `other`.

```yaml
---
date: 2026-01-01 12:00:00
title: "Title"
description: "Short summary"
image: https://placehold.co/1200x630.png
category: osu
author: yourname
tag: osu, news
---
```

All fields are required. `slug` and `url` are generated; do not add them. Remote images must come from a host listed in `next.config.mjs`.

`src/lib/MDX.mjs` turns posts into `src/pages/blog/*.mdx`, `src/lib/MDXfm.json` and `public/feed.xml`. These are generated and ignored by git.

## Deployment

Vercel, through `.github/workflows/deploy-vercel.yml`. Pushing to `master` deploys production; pull requests get a preview.

Pull requests from forks are not deployed, so they get no preview.

## Contributing

Open a pull request against `master`. Report security problems privately to contact@datenshi.pw, not in a public issue.

## License

Source code is [MIT](LICENSE). Brand assets, articles and company texts are excluded; see [NOTICE.md](NOTICE.md).
