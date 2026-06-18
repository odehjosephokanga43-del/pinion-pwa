# PINION — Startup Factory PWA

**Discover. Start. Grow.**  
Africa's entrepreneurship platform — connecting aspiring entrepreneurs to 40 business opportunities and their resources.

---

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router v6
- PWA (Service Worker + Web Manifest)
- No backend, no database — data lives in `src/data/businesses.json`

---

## Project Structure

```
pinion/
├── public/
│   ├── manifest.json        ← PWA manifest
│   ├── sw.js                ← Service worker (offline support)
│   └── icons/               ← All 8 app icon sizes (72–512px)
├── src/
│   ├── data/
│   │   └── businesses.json  ← All 40 businesses (edit here)
│   ├── pages/
│   │   ├── Welcome.jsx      ← Screen 1: Welcome + CEO message
│   │   ├── Directory.jsx    ← Screen 2: Search, filter, browse
│   │   └── BusinessDetail.jsx ← Screen 3: Full details + Resource Hub
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## Local Development

```bash
npm install
npm run dev
```

App runs at `http://localhost:5173`

---

## Production Build

```bash
npm run build
```

Output goes to `dist/`. This is what you deploy.

---

## Deploy to Vercel (Recommended)

### Option A — Vercel CLI

```bash
npm install -g vercel
vercel
```

Follow the prompts. Vercel auto-detects Vite.

### Option B — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**

Vercel handles everything automatically. Your app will be live in ~1 minute.

---

## Deploy to Netlify (Alternative)

```bash
npm run build
```

Then drag the `dist/` folder into [app.netlify.com/drop](https://app.netlify.com/drop).

Or via Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

## Adding/Editing Businesses

All business data is in `src/data/businesses.json`.

Each entry follows this structure:

```json
{
  "id": 41,
  "name": "Your Business Name",
  "category": "Category Name",
  "description": "What this business does.",
  "minCapital": 50000,
  "maxCapital": 2000000,
  "locationType": "Urban/Rural",
  "capitalResource": "https://link-to-funding-source.com",
  "capitalLabel": "Funding Source Name",
  "labourResource": "https://link-to-labour-platform.com",
  "labourLabel": "Labour Platform Name",
  "landResource": "https://link-to-land-site.com",
  "landLabel": "Land Platform Name",
  "mentorshipResource": "https://link-to-youtube-or-training.com",
  "mentorshipLabel": "Learning Resource Name"
}
```

After editing, re-run `npm run build` and redeploy.

---

## PWA Installation on Android

1. Open the app in Chrome on Android
2. Chrome shows a banner: **"Add PINION to Home Screen"**
3. Tap **Install**
4. PINION appears on the home screen like a native app

---

## Design System

| Token         | Value       | Usage                          |
|---------------|-------------|-------------------------------|
| Navy Blue     | `#081B3A`   | Primary background             |
| Sea Green     | `#22E6C9`   | Accents, glows, CTA buttons    |
| Purple        | `#7B61FF`   | Secondary highlights           |
| White         | `#FFFFFF`   | Primary text                   |
| Soft White    | `#D9E6F2`   | Secondary text                 |

---

## CEO

**Odeh Joseph Okanga** — CEO, PINION  
Vision: Africa's leading entrepreneurship platform.

---

*Built with PINION Project Alpha dataset — 40 business opportunities across 11 categories.*
