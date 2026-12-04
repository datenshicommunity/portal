<div align="center">

<img src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png" alt="Datenshi logo" width="120">

# Datenshi Portal

The website of [Datenshi](https://datenshi.pw), an osu! private server with Vanilla, Relax and ScoreV2 leaderboards.

[Website](https://datenshi.pw) · [How to Play](https://datenshi.pw/play) · [Game site](https://osu.datenshi.pw) · [Discord](https://datenshi.pw/discord)

</div>

## Screenshots

| Home | How to Play |
|---|---|
| ![Home page](docs/screenshots/home.png) | ![How to Play page](docs/screenshots/play.png) |

| Blog | Community |
|---|---|
| ![Blog page](docs/screenshots/blog.png) | ![Community page](docs/screenshots/community.png) |

## Features

- Landing page and a step-by-step guide to joining the server
- Markdown blog with categories, tags, search and an RSS feed
- Disqus comments, loaded only when the reader asks for them
- SEO: per-page metadata, canonical URLs and a generated sitemap
- Security headers and a report-only Content Security Policy

## Tech stack

[Next.js 15](https://nextjs.org) (Pages Router) · React 18 · TypeScript · Tailwind CSS · MDX · Framer Motion · Vercel

## Development

Requires Node.js 24.

```bash
npm ci
npm run dev     # http://localhost:3000, regenerates posts on change
npm run build
npm run lint
```

## Writing a post

Add a Markdown file to `posts/<category>/`, named `YYYY-MM-DD-title.md`. Categories used by the blog filter: `osu`, `events`, `other`.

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

## Credits

### UI/UX Design

[**Elvania Christie**](https://www.linkedin.com/in/elvaniachristie/)

### Maintainer

| <a href="https://github.com/troke12"><img src="https://github.com/troke12.png?size=128" width="64" alt="troke12"><br><sub><b>troke12</b></sub></a> |
|:---:|

### The team who built the portal

Thank you to the team who designed and built this site together.

| <a href="https://github.com/miukyo"><img src="https://github.com/miukyo.png?size=128" width="64" alt="miukyo"><br><sub><b>miukyo</b></sub></a> | <a href="https://github.com/Retiishia"><img src="https://github.com/Retiishia.png?size=128" width="64" alt="Retiishia"><br><sub><b>Retiishia</b></sub></a> | <a href="https://github.com/Nekolicious"><img src="https://github.com/Nekolicious.png?size=128" width="64" alt="Nekolicious"><br><sub><b>Nekolicious</b></sub></a> | <a href="https://github.com/ixfloma"><img src="https://github.com/ixfloma.png?size=128" width="64" alt="ixfloma"><br><sub><b>ixfloma</b></sub></a> | <a href="https://github.com/Rankioto"><img src="https://github.com/Rankioto.png?size=128" width="64" alt="Rankioto"><br><sub><b>Rankioto</b></sub></a> | <a href="https://github.com/afighufran"><img src="https://github.com/afighufran.png?size=128" width="64" alt="afighufran"><br><sub><b>afighufran</b></sub></a> |
|:---:|:---:|:---:|:---:|:---:|:---:|

## License

Source code is [MIT](LICENSE). Brand assets, articles and company texts are excluded; see [NOTICE.md](NOTICE.md).
