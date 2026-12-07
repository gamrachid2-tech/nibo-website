# NIBO – The Little Legend

React + Vite + Tailwind CSS + Lucide icons.

## Edit the site
Everything configurable is in `src/settings.js`: launch target and hours, X/Telegram links, contract address, announcement text, ticker messages, email endpoint, disclaimer.

- Fixed launch date for all visitors: set `launchTarget` (e.g. `"2026-12-25T18:00:00Z"`). With `null`, each visitor's 72-hour countdown starts on their first visit and is saved in their browser.
- Social buttons activate only after the countdown ends AND a URL is set in `socials`.
- Email form: with `notifyEndpoint` empty, addresses stay in the visitor's own browser and nothing is sent. Point it at a real service (a POST endpoint receiving `{ "email": "..." }`) to collect them.

## Run locally
    npm install
    npm run dev

## Deploy to Vercel
1. Upload this folder to a GitHub repository (or run `npx vercel` in this folder).
2. In Vercel choose **Add New → Project**, import the repo. Settings are detected from `vercel.json` (Vite, `npm run build`, output `dist`).
3. Click **Deploy**.
