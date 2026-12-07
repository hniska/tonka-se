# tonka.se

Live site: https://tonka.se

The homepage for tonka.se. It links to these projects:

- Kolla din bostad: https://bostad.tonka.se (folder `../kolla-bostad`)
- Skogskartan: https://skogskartan.tonka.se (folder `../skogskartan`)
- Skoterväder: https://skoter.tonka.se (folder `../../smhi-skotervader`, Cloudflare Pages)
- Trafikverket MCP: https://trafikverket-mcp-worker.hakan-3a6.workers.dev/mcp
- SMHI MCP: https://smhi-mcp.hakan-3a6.workers.dev/mcp
- Audio geolocation (section "Code on GitHub"): https://github.com/hniska/audio-geolocation-public (folder `~/code/audio-geolocation-public`)
- SMHI weather panel (section "Code on GitHub"): https://github.com/hniska/smhi-esp32-display (folder `~/code/smhi-esp32-display`)
- HopTrace (section "Code on GitHub"): https://github.com/hniska/hoptrace (folder `~/code/hoptrace`)
- RecordMeeting (section "Code on GitHub"): https://github.com/hniska/record-meeting-public. Do not link the private repo `hniska/record-meeting`. `scripts/publish-public.sh` in `~/code/record-meeting` makes the public repo; do not edit it by hand.
- Dayblink (section "Code on GitHub"): https://github.com/hniska/dayblink (folder `~/code/dayblink`)
- SMS Backup (section "Code on GitHub"): https://github.com/hniska/sms-backup (folder `~/code/sms-backup`)

It also has pages of its own:

- Absinthe 1891: https://tonka.se/absinthe/ (English) and https://tonka.se/absinthe/sv/ (Swedish), the absinthe chapter of J. Fritsch, 1891
- Eclipse Gambit (section "Games"): https://tonka.se/eclipse-gambit/, a browser game. Code: https://github.com/hniska/eclipse-gambit

## Absinthe pages

- There is one complete page per language: `public/absinthe/index.html` (English) and `public/absinthe/sv/index.html` (Swedish). Each page links to the other at the top. Do not hide one language with CSS or JavaScript on a shared page: readers did not find the Swedish text behind a small switch.
- Do not edit the pages by hand. Change the data in `scripts/absinthe/data.mjs` or the text in `scripts/build_absinthe.mjs`, then run `npm run build-absinthe`. A test fails if the pages are not up to date.
- Every quantity in `data.mjs` was read from the Gallica scan (`public/absinthe/scans/s<page>.jpg`). Gallica's OCR text and the 2004 transcription have wrong numbers. Do not copy a number from them; check the scan. `test/absinthe.test.js` holds the values that other versions have wrong.
- Gallica allows non-commercial reuse with the credit "Source gallica.bnf.fr / BnF". Keep that credit on the page.

## How it works

- Cloudflare serves the files in `public/`. The page is one HTML file with inline CSS. It does not load external scripts or fonts.
- The Worker in `src/index.js` runs first for each request. It sends `www.tonka.se` to `https://tonka.se` with a 301 redirect. It keeps the path and the query. It sends all other requests to the static files.
- `run_worker_first = true` in `wrangler.toml` is necessary. If you remove it, `www.tonka.se/` shows the page and does not redirect.
- `public/_headers` sets `Cache-Control: no-cache` on the page, so a new version reaches people at once.

## Commands

```sh
npm install                        # one time: installs wrangler
npm test                           # unit tests: the redirect, the absinthe page and its verified numbers, and the homepage style rules
npm run build-absinthe             # writes public/absinthe/index.html (en) and public/absinthe/sv/index.html from scripts/absinthe/data.mjs
npm run check-layout               # headless Chrome: the pages must not be wider than a phone screen (320, 360, 390 px)
npm run check                      # test and check-layout; run this before you push
npm run make-images                # new screenshots in public/img/ and a new public/og.jpg (needs cwebp: brew install webp)
npm run make-code-images           # new thumbnails in public/img/code/ from the README images on GitHub (needs cwebp)
npm run check-links                # after deploy: all links and MCP addresses on the page must answer
```

## Deploy

Cloudflare Workers Builds deploys the site. When you push to `main` on GitHub (https://github.com/hniska/tonka-se), Cloudflare runs `npm test && npx wrangler deploy`. Do not deploy from your computer with `wrangler deploy`: then the live site and GitHub can be different.

- Run `npm run check` before you push. The build cannot run `check-layout`, because the build has no Chrome.
- If the tests fail, Cloudflare does not deploy. The live site keeps the last good version.
- To see the builds: `npx cf builds list c1b7c8ec684444bf97e90a984663b207` (the Worker tag of tonka-se), or the dashboard: Workers & Pages > tonka-se > Deployments.

Right after a deploy, a new page can give 404 for some seconds before Cloudflare serves it. If `check-links` fails on a page you just added, wait a moment and run it again.

`check-layout` uses Google Chrome in `/Applications`. Set `CHROME_PATH` to use a different Chrome. Set `SCREENSHOT_DIR` to save a phone screenshot for each width.

Do not use `chrome --headless --window-size=390,...` to look at the phone layout. Headless Chrome has a minimum window width of approximately 500 px, so the screenshot shows a cut desktop layout.

## Screenshots and link preview

- The cards for Kolla din bostad, Skogskartan, Skoterväder and Eclipse Gambit show a screenshot from `public/img/<name>.webp` (800 x 500). The other items are rows in a plain list.
- Each row in "Code on GitHub" has a thumbnail from `public/img/code/<name>.webp` (480 x 360, 4:3). The image comes from the README of the project on GitHub. `npm run make-code-images` downloads the images again and makes the thumbnails. To make only some: `npm run make-code-images -- hoptrace dayblink`. `crop` in `CODE_SHOTS` (`scripts/code_images.mjs`) selects one detail of each image. Use a detail that a person can see at 160 px, not a full window. If a project gets a new screenshot, change `path` and `crop`, then look at the new thumbnail.
- The thumbnail is a link to the repo with `tabindex="-1"` and `aria-hidden="true"`: the name of the project is the link for keyboard and screen reader users.
- `public/og.jpg` (1200 x 630) is the image that chat apps and social sites show for a link to tonka.se. `scripts/og.html` is its layout; it uses three of the screenshots.
- `npm run make-images` opens the live apps in headless Chrome and makes all the images again. To make only some: `npm run make-images -- skoter og`. Look at the new images before you push.
- On a desktop a card is only about 230 px wide, so a screenshot of a full page is too small to read. For bostad, Skogskartan and Skoterväder, `clip` in `SHOTS` (`scripts/make_images.mjs`) selects one detail of the page (16:10). Chrome renders at 2x, so the text stays sharp. If an app changes its layout, look at the new image and move the clip.
- The bostad screenshot shows the report for "Nygatan 50, Skellefteå", the first example address on that page. Do not use a private home.
- The screenshots are decoration, so `alt=""`: the card text tells what the project is. `test/images.test.js` checks that each image exists, is less than 100 KB and has the correct `width` and `height`.

## Add a project

1. Add a card or a list row in `public/index.html`. Obey these rules:
   - Use a card only for a live app or a game, with a screenshot.
   - Make all other items rows in a `<ul class="list">`. A code project row has a thumbnail (see "Screenshots and link preview").
   - Do not use emoji.
   - Mark only a Swedish project ("in Swedish"). English is the default.
   - Do not write how the site is made or where it is hosted.
   - Nothing moves on hover.
   - `test/homepage-style.test.js` checks these rules.
2. Run `npm run check`, then push to `main`.
3. When the build is done, run `npm run check-links`.

## Cloudflare setup

- `workers_dev = false`, so the site has no `*.workers.dev` address.
- Workers Builds (2026-12-03): the Worker `tonka-se` (tag `c1b7c8ec684444bf97e90a984663b207`) builds from `hniska/tonka-se`, branch `main`. Previews are off. The build token is "Workers Builds - 2026-12-03 19:38". See the settings with `npx cf builds workers get <tag>`, and change them with `npx cf builds workers edit`.
- If Settings > Builds says "This project is disconnected from your Git account", a push does not start a build, but a manual build (`npx cf builds create <tag> --branch main`) still works. To fix it, click **Manage** next to the Git repository on that page and approve the Cloudflare Workers and Pages GitHub App.
- `tonka.se` and `www.tonka.se` are custom domains in `wrangler.toml`. Wrangler makes the DNS records. Keep `routes` above `[assets]`.
- A custom domain fails if a different DNS record exists for the same name. On 2026-11-24 we deleted the old A records (46.21.104.77) for `tonka.se` and `www.tonka.se`.
- On 2026-11-24 we deleted the Access app "SSH". It was on `tonka.se` and had no policies, so nobody could open the site.
- `skoter.tonka.se` is a custom domain of the Pages project `smhi-skotervader`, with a CNAME to `smhi-skotervader.pages.dev`. The Access app "Skoterväder admin" also protects `skoter.tonka.se/admin` and `skoter.tonka.se/api/admin`.
- The `*.tonka.se` wildcard A record still goes to the old server, so an unknown subdomain gives error 522.

## Eclipse Gambit page

- `public/eclipse-gambit/index.html` is a copy of `dist/index.html` from the game repo (`~/code/archon-web-version`). Do not edit it here.
- To update: run `npm run build` in the game repo, copy `dist/index.html` to `public/eclipse-gambit/index.html`, then push to `main`.
- The page loads three.js from cdn.jsdelivr.net and fonts from Google Fonts. The homepage still loads no external scripts or fonts.
- The public GitHub repo is a clean snapshot with a fresh history, made from the folder `~/code/eclipse-gambit-public`.
