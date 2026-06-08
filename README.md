# Vercel Ready Static App

This repository is configured as a minimal static Vercel deployment.

## What is Included

- `public/index.html` is the deployable static entry point.
- `vercel.json` sets the Vercel build command, output directory, clean URLs, and basic security headers.
- `scripts/verify-static.js` checks that the deployable output exists before Vercel publishes it.

## Local Check

```bash
npm run build
```

The build command does not download dependencies. It only validates the static output and Vercel configuration.

## Deploying to Vercel

Connect this repository to a Vercel project, or deploy with the Vercel CLI:

```bash
vercel deploy
```

For production:

```bash
vercel deploy --prod
```
