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

[Next.js 15](https://nextjs.org) (Pages Router) · React 18 · TypeScript · Tailwind CSS · Sanity · MDX · Framer Motion · Vercel

## Development

Requires Node.js 24.

```bash
npm ci
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

`npm run dev` and `npm run build` first save the leaderboards of the osu! server to `src/data/server.json`. The home page starts with those, and the visitor's browser then fetches the newest ones.

## Writing a post

Posts live in Sanity. Write and publish them in the Studio at https://datenshi.sanity.studio (ask an admin for an invite). The portal reads published posts from Sanity, so publishing needs no code change or deploy:

- The Sanity webhook calls `/api/revalidate`, which updates the home page, the blog and the post at once.
- Without the webhook, pages still update within an hour (`REVALIDATE_SECONDS` in `src/lib/sanity.ts`).
- `/feed.xml` and `/sitemap.xml` are generated from Sanity and cached for 10 minutes and 1 hour.

Every field in the Studio form is required except the forum thread id. The blog filter is built from tags: any tag used by at least three posts gets its own button. Keep the slug as it is after publishing, since it is the post's address.

No artwork for the post? Generate a cover, then upload it as the cover image in the Studio:

```bash
npm run cover -- --title "Title" --tags "osu, pp" --date 2026-01-01 --out cover.jpg
```

It needs Chrome, Edge or Chromium installed (set `CHROME_PATH` if it is not found) and a network connection for the logo. The colour and label follow the tags.

The Studio itself is in `studio/`, its own npm package. See its schema in `studio/schemaTypes/`.

## Deployment

Vercel, through `.github/workflows/deploy-vercel.yml`. Pushing to `master` deploys production; pull requests get a preview.

`datenshi.pw` and `www` are DNS-only in Cloudflare (grey cloud): Vercel serves them directly. Keep it that way. Revalidation makes Vercel request the site's own pages, and Cloudflare's Bot Fight Mode (which a Free plan cannot skip) answers those requests with a 403, so new posts would stop appearing at once.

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
