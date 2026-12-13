# ReRead — Presentation

Slidev presentation for **ReRead** (Web Programming Group Project at SUNY Westchester Community College).

## Local Development

```bash
npm install
npm run dev
```

## Build for GitHub Pages

This repository is configured with a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically builds with `--base /ReRead-presentation/` and deploys to GitHub Pages on every push to `main`.

To enable it on GitHub:
1. Push this repository to `https://github.com/<your-username>/ReRead-presentation` (branch `main`).
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
