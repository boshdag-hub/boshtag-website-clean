# BOSHTAG — Innovation & Technology

A premium, responsive BOSHTAG portfolio website built with Next.js 14, React, TypeScript and Tailwind CSS.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
```

## Deploy to Netlify
1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the GitHub repository.
4. Netlify reads `netlify.toml` and uses the Next.js runtime.

## Contact form
The contact form is configured for Formspree. Confirm the endpoint in `src/lib/site.ts` before publishing.
