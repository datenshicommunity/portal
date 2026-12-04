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
- Markdown blog with tag filtering, search and an RSS feed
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

Add a Markdown file to a folder in `posts/`, named `YYYY-MM-DD-title.md`. The folder only keeps files organised. The blog filter is built from `tag`: any tag used by at least three posts gets its own button.

```yaml
---
date: 2026-01-01 12:00:00
title: "Title"
description: "Short summary"
image: https://placehold.co/1200x630.png
author: yourname
tag: osu, news
---
```

All fields are required. `slug` and `url` are generated; do not add them. Remote images must come from a host listed in `next.config.mjs`.

No artwork for the post? Generate a cover. This writes `public/covers/<post name>.jpg` and updates the `image` line:

```bash
npm run cover -- posts/osu/2026-01-01-title.md
```

It needs Chrome, Edge or Chromium installed (set `CHROME_PATH` if it is not found) and a network connection for the logo. The colour and label follow the post's tags. Running it again replaces the cover, so do that after changing the title or date.

`src/lib/MDX.mjs` turns posts into `src/pages/blog/*.mdx`, `src/lib/MDXfm.json` and `public/feed.xml`. These are generated and ignored by git.

## Deployment

Vercel, through `.github/workflows/deploy-vercel.yml`. Pushing to `master` deploys production; pull requests get a preview.

Pull requests from forks are not deployed, so they get no preview.

## Contributing

Open a pull request against `master`. Report security problems privately to contact@datenshi.pw, not in a public issue.

## Credits

Thank you to the team who designed and built this site.

<table>
<tr>
<td align="center" width="25%"><a href="https://github.com/troke12"><img src="https://github.com/troke12.png?size=128" width="64" alt="troke12"><br><b>troke12</b></a><br><sub>Product Manager</sub></td>
<td align="center" width="25%"><a href="https://www.linkedin.com/in/elvaniachristie/"><img src="https://i.postimg.cc/1RCFMsk7/1697255524327.jpg" width="64" alt="Elvania Christie"><br><b>Elvania Christie</b></a><br><sub>UI/UX Designer</sub></td>
<td align="center" width="25%"><a href="https://github.com/miukyo"><img src="https://github.com/miukyo.png?size=128" width="64" alt="miukyo"><br><b>miukyo</b></a><br><sub>Frontend Lead</sub></td>
<td align="center" width="25%"><a href="https://github.com/Retiishia"><img src="https://github.com/Retiishia.png?size=128" width="64" alt="Retiishia"><br><b>Retiishia</b></a><br><sub>Frontend</sub></td>
</tr>
<tr>
<td align="center" width="25%"><a href="https://github.com/Nekolicious"><img src="https://github.com/Nekolicious.png?size=128" width="64" alt="Nekolicious"><br><b>Nekolicious</b></a><br><sub>Frontend</sub></td>
<td align="center" width="25%"><a href="https://github.com/ixfloma"><img src="https://github.com/ixfloma.png?size=128" width="64" alt="ixfloma"><br><b>ixfloma</b></a><br><sub>Frontend</sub></td>
<td align="center" width="25%"><a href="https://github.com/Rankioto"><img src="https://github.com/Rankioto.png?size=128" width="64" alt="Rankioto"><br><b>Rankioto</b></a><br><sub>Frontend</sub></td>
<td align="center" width="25%"><a href="https://github.com/afighufran"><img src="https://github.com/afighufran.png?size=128" width="64" alt="afighufran"><br><b>afighufran</b></a><br><sub>DevOps</sub></td>
</tr>
</table>

## License

Source code is [MIT](LICENSE). Brand assets, articles and company texts are excluded; see [NOTICE.md](NOTICE.md).
