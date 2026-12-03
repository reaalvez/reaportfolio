# Jennylyn Rea Alvez Portfolio

A personal portfolio built with Next.js, React, TypeScript, and Tailwind CSS v4.

## Getting started

```sh
npm install
npm run dev
```

The development server uses the `PORT` environment variable when set, or port `3000` by default.

## Scripts

- `npm run dev` starts the Next.js development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.

## Deploying to Netlify

Connect this repository to Netlify and deploy from the repository root. The included
`netlify.toml` sets Node.js 22, runs `npm run build`, and publishes the static export from
`out/`. The portfolio uses no request-time server features, so Netlify serves it as static
files without a Next.js runtime adapter.
