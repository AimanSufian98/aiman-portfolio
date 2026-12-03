# Aiman Bin Sufian — Brand & AI Portfolio

Editorial portfolio for **Aiman Bin Sufian** (Senior Brand Executive & AI Builder — Commercial Growth, Digital Products, Agentic Workflows).

## Project Structure

- `src/content.js` — All portfolio copy, KPIs, Brand Arenas (Power Root Oligo & XP, Nestlé MILO RTD, Samsung Tech), Campaign Proof Lookbook, 6 case studies, experience, education, capabilities, and contact details.
- `src/main.jsx` — React components (sticky navigation, mobile drawer, Brand Arenas switcher, Campaign Proof Lightbox, filterable case studies, clipboard copy, CV download links).
- `src/style.css` — Responsive brand-coded editorial stylesheet.
- `public/` — Full-color portrait (`portrait.jpg`, `portrait-avatar.jpg`), optimized campaign visuals (`work/`), and both original CV PDFs (`cv/`).
- `dist/` — Ready-to-deploy static production site (`index.html`, `assets/`, `work/`, `cv/`, plus `Aiman_Portfolio_Standalone.html`).

## Deploy Live (Free)

### Option 1: Cloudflare Pages (Recommended — works with this private repo)
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `AimanSufian98/aiman-portfolio`.
3. Leave **Build command** blank and set **Build output directory** to `dist`.
4. Click **Save and Deploy**.

### Option 2: Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `AimanSufian98/aiman-portfolio`.
2. Set **Output Directory** to `dist` (override Build Command to empty).
3. Click **Deploy**.
