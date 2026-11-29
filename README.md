# Portfolio Refresh

can you help me upgrade my current portfolio website? Its on my github, it has html, css and javascript for now.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5e447351-4d16-4733-b438-fe7a6fa63990).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Hosting on GitHub Pages

This repo deploys to GitHub Pages (custom domain in `public/CNAME`) through `.github/workflows/deploy.yml`.
`vite.config.ts` builds in TanStack Start SPA mode (`nitro: false`, `spa.enabled`) so the output is static.
In the repo settings, set **Pages → Source** to **GitHub Actions**.
