# DANISH portfolio

This portable project includes 22 English portfolio pages and the standalone Pixel Palette tool. The archive contains an editable React project, local media, the CV and a ready-to-serve build in `dist/`.

## Preview the included build

Extract the entire ZIP. Open a terminal in the folder containing `package.json`. With Node.js 22 or later and npm installed, run the following command. No package installation is needed for this preview.

```sh
npm start
```

Open [the portfolio](http://127.0.0.1:4173/) or [Pixel Palette](http://127.0.0.1:4173/tools/palette/). If the port is busy, set the `PORT` environment variable to an available port and use the URL printed by the server. Press Ctrl+C to stop it.

You can also preview the build with Python 3 using `python -m http.server 4173 --bind 127.0.0.1 --directory dist`. Use `python3` where needed. Opening HTML files directly skips the web root that their asset paths require.

## Edit and rebuild

Run these commands from the project folder. The first step requires internet access and installs the locked dependencies.

```sh
npm ci --include=dev
npm run build
npm run verify
npm start
```

The build copies static files from `public/`, renders 22 pages and bundles the interactive code. Pixel Palette is copied as a separate HTML tool. Verification checks the rendered pages, local links, static assets and audio files.

After installing dependencies, `npm run dev` builds once and starts a local server. To preview subsequent edits, run `npm run build` in a second terminal and refresh the browser. The server has no live reload.

## Source guide

| File or folder | Contents |
| --- | --- |
| `src/profile.json` | Profile, skills, education, work history, statistics and projects |
| `src/pages/` | HTML templates, metadata and page data in each `components.json` |
| `src/motion.js` | Animations, guide dialogue, sound, navigation, gallery and forms |
| `src/components.js` and `src/client.js` | Component mapping and browser hydration |
| `public/portfolio.css` and `public/theme.js` | Layout, themes, responsive rules and transitions |
| `public/assets/`, `public/fonts/` and `public/blog-covers/` | Artwork, fonts, audio and other media |
| `public/assets/docs/DANISH-CV.pdf` | Downloadable CV |
| `public/blog/feed.xml` | Blog RSS feed |
| `public/tools/palette/` | Standalone Pixel Palette app |
| `build.cjs` and `scripts/` | Renderer, asset copy, preview and verification |

For changes to names, contact links and project URLs, search both `src/` and `public/`. Preserve the `@@ComponentName@@` markers in the templates. Rebuilding can overwrite changes made directly in `dist/`.

## Hosting and privacy

Serve the contents of `dist/` at the domain root with directory index support. For a build service, run `npm ci --include=dev` and `npm run build`, then select `dist` as the publish directory. The exported project has no private-preview sign-in. Visitors can view the CV and contact details.

Before moving domains, update the preview origin `https://danish-in-the-clouds.aridstoat32.chatgpt.site` in `src/pages/` and `public/blog/feed.xml`. Rebuild and check canonical URLs, Open Graph metadata and sharing links. The preview uses `noindex,nofollow`. Change that setting only when you intend to allow indexing.

The contact composer opens a WhatsApp draft. It does not send or store submissions. The original CV email differs from the site address. Confirm the CV, contact details, sample prices, support terms and project illustrations before public use. Some illustrations represent interface concepts.

The design, motion and visual assets are adapted from the supplied reference at andikadevs.space. The instrumental soundtrack was made for DANISH. Review third-party permissions before distribution. The archive excludes credentials, hosting configuration, source control history and installed dependencies.
