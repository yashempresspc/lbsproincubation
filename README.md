# L.B.S. Center for Innovation & Incubation — Website

React 19 + Vite + TypeScript + Tailwind CSS v4 + Lucide icons. Fully static (no backend).

## Develop / build

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks, then outputs static files to dist/
npm run preview   # serve the production build locally
```

## Configuration (`.env`)

Copy `.env.example` to `.env` and rebuild. If a value is empty, the site shows a fallback.

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Official email. Shown in the footer and Apply page, and turns on the "Email to LBS CII" button on the application receipt. |
| `VITE_CONTACT_PHONE` | Official phone number (footer and Apply page). |
| `VITE_MAP_QUERY` | Exact map pin (`lat,lng` or a verified Google Maps place name). Until it's set, the map shows the Lakshbar Bajha / Pratapganj area. |

## Content

- All institutional text lives in `src/data/content.ts` and comes from the official LBS CII deck.
- Photos were extracted from the deck into `public/images/` (`team/` and `facilities/`).
  The deck has no portrait of Mr. Avdhesh Verma, so his card shows a monogram until you add
  `public/images/team/avdhesh-verma.jpg` and set its `photo` path in `content.ts`.
- The logo in `src/components/Logo.tsx` is a placeholder monogram. Replace it with the official logo when you have it.

## Application form

The Apply form runs entirely in the browser. It validates the input, then builds a summary with a reference number
that the applicant can download (.txt/.json), print or copy. **Nothing is sent to a server.**
To collect applications online, connect the `onSubmit` handler in `src/pages/Apply.tsx` to a form service or API.

## Deploying

- **GitHub Pages (live):** https://yashempresspc.github.io/lbsproincubation/ — to redeploy after changes, run `./deploy-gh-pages.ps1` in PowerShell. It builds with the `/lbsproincubation/` base path and force-pushes `dist/` to the `gh-pages` branch.

- **Vercel:** `vercel.json` already sends every route to `index.html`.
- **cPanel / Apache:** upload the contents of `dist/`. `.htaccess` (copied from `public/`) handles SPA routing.
