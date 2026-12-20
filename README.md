# Md Eyasin — Official Digital Identity

Production portfolio hosted on GitHub Pages at [rethertack.github.io/Identity](https://rethertack.github.io/Identity/).

## Editing

Update personal details, links, skills, and project data in [`profile.json`](profile.json). Core layout and styles live in `index.html` and `src/`.

## Media

Profile details, project stages, skills, technology lists, and approved social/contact links are managed in [`profile.json`](profile.json). Project stages should remain accurate: ideas and experiments are not represented as launched products.

Add approved personal visual assets and update their paths in `profile.json`:

- `media/images/1791479421551.jpg` — profile photo (`identity.avatar`)
- `media/images/1791914324333.jpg` — Rethertack logo (`identity.companyLogo`)
- `media/images/work-1.svg` and `media/images/work-2.svg` — project artwork
- `media/audio/voice-intro.mp3`
- `media/audio/ambient-bgm.mp3`
- `media/videos/project-demo-1.mp4`
- `media/videos/project-demo-2.mp4`

When the photo or logo is absent, the page uses the built-in portrait and Rethertack monogram fallbacks. Audio and project media are optional.

## Deployment

The repository deploys automatically through `.github/workflows/static.yml` whenever `main` is updated. GitHub Pages must use **GitHub Actions** as the deployment source. The project site URL is `https://rethertack.github.io/Identity/`; this repository does not use a custom domain.

## Offline Installation

The site registers `sw.js` as a service worker and caches the page, profile data, scripts, styles, manifest, and bundled images. After the first successful visit and installation, the installed app can reopen from the `/Identity/` URL without an internet connection.

Open **Add to Home Screen** or **Install App** once while online. Reinstalling is not required for normal offline use. Changes to profile or media require a later online visit so the service worker can update the cache.
