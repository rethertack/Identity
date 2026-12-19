# Md Eyasin — Official Digital Identity

Production portfolio hosted on GitHub Pages at [retheridentity.is-a.dev](https://retheridentity.is-a.dev).

## Editing

Update personal details, links, skills, and project data in [`profile.json`](profile.json). Core layout and styles live in `index.html` and `src/`.

## Contact form setup

The public site is static, so it cannot deliver messages directly. The contact form uses the owner-controlled Google Apps Script endpoint in `apps-script/Code.gs`.

1. Copy `apps-script/Code.gs` into a Google Apps Script project and authorize it to send email.
2. In **Project Settings → Script Properties**, set `ALLOWED_ORIGIN` to `https://retheridentity.is-a.dev` and `EMAIL_DESTINATION` to the private receiving Gmail address.
3. Deploy as a **Web app**, execute as the owner, and allow access to anyone. Copy the `/macros/s/.../exec` deployment URL into `contact.appsScriptUrl` in `profile.json`.
4. For WhatsApp notifications, configure these additional Script Properties privately: `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_RECIPIENT` (country code and digits), `WHATSAPP_TEMPLATE_NAME`, `WHATSAPP_TEMPLATE_LANGUAGE`, and `WHATSAPP_GRAPH_API_VERSION`.
5. The WhatsApp Business template must be approved and contain five body parameters for sender name, email, phone, inquiry type, and message. Email delivery continues if WhatsApp is not configured; the form reports partial delivery rather than claiming both succeeded.

Never put email destinations, WhatsApp tokens, or API credentials in `profile.json` or commit them. The form requires sender consent, validates inputs, includes a honeypot, and limits repeated submissions by email.

## Media

Profile details, project stages, skills, technology lists, and approved social/contact links are managed in [`profile.json`](profile.json). Project stages should remain accurate: ideas and experiments are not represented as launched products.

Add approved personal visual assets and update their paths in `profile.json`:

- `media/images/1791479421551.jpg` — profile photo (`identity.avatar`)
- `media/images/1791914324333.jpg` — Rethertack logo (`identity.companyLogo`)
- Project image paths are configured per project at `showcase[].image` in `profile.json`; replace placeholder paths with the actual files under `media/images/`.
- `media/audio/voice-intro.mp3`
- `media/audio/ambient-bgm.mp3`
- `media/videos/project-demo-1.mp4`
- `media/videos/project-demo-2.mp4`

The profile image and Rethertack logo paths are already configured for the supplied filenames. If those files are absent, the page uses the built-in portrait and Rethertack monogram fallbacks. Project cards use their `image` paths from `profile.json` and fall back to `work-placeholder.svg`.

## Deployment

The repository deploys automatically through `.github/workflows/static.yml` whenever `main` is updated. GitHub Pages must use **GitHub Actions** as the deployment source.
