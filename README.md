# Sakshi Ganeshkar — Portfolio

A static, no-build-step personal portfolio site. Plain HTML/CSS/JS — no framework, no npm install required.

## Structure
```
index.html          → all page content
styles.css           → design system + layout
script.js             → nav, skills readout, role explorer, certificate lightbox, ⌘K command palette
assets/img/           → profile photo
assets/certs/         → certificate images (used in the Credentials section)
assets/resume/        → downloadable resume PDF
```

## Deploy in under 2 minutes

### Option A — Vercel (drag & drop)
1. Go to https://vercel.com/new
2. Drag the whole `portfolio` folder onto the page (or "Deploy" → browse folder)
3. Framework preset: choose **Other** — no build command needed
4. Deploy. Done — you'll get a live `.vercel.app` URL.

### Option B — Netlify (drag & drop)
1. Go to https://app.netlify.com/drop
2. Drag the `portfolio` folder onto the page
3. It deploys instantly, no configuration needed.

### Option C — GitHub Pages
1. Push this folder to a GitHub repo (e.g. `sakshi-portfolio`)
2. Repo → Settings → Pages → Source: `main` branch, root folder
3. Your site goes live at `https://<username>.github.io/<repo>/`

## Updating content later
- **Add a new project**: duplicate a `.mini-card` block in `index.html` (Foundation Builds) or a `.flagship` article (for a major project), and add its GitHub link.
- **Add a certificate**: drop the image in `assets/certs/`, add a `.cert-card` button in the Credentials section, and register it in the `certData` object in `script.js` (so the lightbox knows about it).
- **Swap the resume**: replace `assets/resume/Sakshi_Ganeshkar_Resume.pdf` with a new file of the same name (or update the path in `index.html`).

## Notes
- No backend, no build tools, no dependencies to install — just open `index.html` in a browser to preview locally, or use any static host.
- Contact form was intentionally left out in favor of a working `mailto:` link and one-click "copy email" — a real contact form needs a backend or a service like Formspree, which would otherwise be a non-functional placeholder.
- Command palette: press `Cmd/Ctrl + K` anywhere on the site.
