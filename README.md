# Priyanshu Kumar Portfolio

React and Vite portfolio deployed to GitHub Pages at
https://priyanshurajput198.github.io/portfolio/.

## Local development

```sh
npm ci
npm run dev
```

## Deployment

Pushing to `main` runs the GitHub Actions workflow in
`.github/workflows/deploy.yml`, builds the site, and deploys `dist` to GitHub
Pages. Set the repository's **Settings → Pages → Build and deployment → Source**
to **GitHub Actions**.
