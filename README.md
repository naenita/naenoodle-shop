# naenoodle shop

Static Astro storefront. Run `npm ci` and `npm run dev` for local development.

## Deploy to GitHub Pages

1. Push this project to GitHub on the `main` or `master` branch.
2. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
3. The workflow builds and deploys the site on each push. The site URL appears in the workflow deployment.

The Astro config detects the repository name and sets the correct base path for project sites and `username.github.io` sites. Set a `SITE_URL` repository variable if deploying to a custom domain.
