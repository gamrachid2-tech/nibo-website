# NIBO – The Little Legend

React + Vite + Tailwind CSS + Lucide icons.

## Edit the site
Everything configurable is in `src/settings.js`: launch target and hours, X/Telegram links, contract address, announcement text, ticker messages, email endpoint, disclaimer.

- The countdown ends at the fixed moment in `launchTarget` (UTC), so it is identical for every visitor and device and never resets. Change that date to move the launch. If set to `null`, it falls back to a per-browser countdown of `launchHours` (120).
- X and Telegram buttons use the official links in `socials` (set a link to `""` to show a disabled "Coming Soon" button instead).
- Email form: with `notifyEndpoint` empty, addresses stay in the visitor's own browser and nothing is sent. Point it at a real service (a POST endpoint receiving `{ "email": "..." }`) to collect them.

## Run locally
    npm install
    npm run dev

## Deploy to Vercel
1. Upload this folder to a GitHub repository (or run `npx vercel` in this folder).
2. In Vercel choose **Add New → Project**, import the repo. Settings are detected from `vercel.json` (Vite, `npm run build`, output `dist`).
3. Click **Deploy**.
