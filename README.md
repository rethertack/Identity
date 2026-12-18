# MD Eyasin — Official Digital Identity

Production portfolio hosted on GitHub Pages at [rethertack-identity.is-a.dev](https://rethertack-identity.is-a.dev).

## Editing

Update personal details, links, skills, and project data in [`profile.json`](profile.json). Core layout and styles live in `index.html` and `src/`.

## Media

Place real media in these locations:

- `media/images/profile.svg` or `media/images/profile.webp`
- `media/images/work-1.svg` and `media/images/work-2.svg`
- `media/audio/voice-intro.mp3`
- `media/audio/ambient-bgm.mp3`
- `media/videos/project-demo-1.mp4`
- `media/videos/project-demo-2.mp4`

Audio and project media are optional; the interface gracefully uses visual fallbacks when files are absent.

## Deployment

The repository deploys automatically through `.github/workflows/static.yml` whenever `main` is updated. GitHub Pages must use **GitHub Actions** as the deployment source.
