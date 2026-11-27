# AI Makers Lab website

React 19, TypeScript, Vite and React Router. The site is in English and Spanish and is deployed on Vercel.

## Run

```
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
npm run typecheck
```

## Layout

- `src/layout/`: header, footer, and `chrome.ts` (which header and footer each route shows).
- `src/pages/`: one component per page, each with an English and a Spanish body. `blog/` and `projects/` are data-driven.
- `src/components/sections/`: larger interactive blocks (contact form, project viewers, testimonials, demo day, projects gallery).
- `src/components/forms/`: shared form fields, the school and partner forms, and lead submission hooks.
- `src/components/projects/`: the project page viewers (embed, story and comic players).
- `src/content/`: blog posts (`blog/*.json`) and projects (`projects.ts`).
- `src/i18n/`: English and Spanish paths for every static page, and the language toggle's path mapping.
- `src/lib/`: site constants (`site.ts`), language detection, page metadata, lead submission.
- `src/styles/site.css`: the old site's compiled Tailwind CSS, reused as is. There is no Tailwind build here, so only classes already in that file work. `app.css` has styles for pages added later.
- `public/`: images, the 8 self-hosted games under `p/`, favicons and `manifest.json`.

## Fonts

Goudy Bookletter 1911, Karla, IBM Plex Mono and Caveat load from Google Fonts (see `index.html`). The only local font files are two tiny subsets in `public/fonts/` that draw the ordinal signs (º ª) in Spanish text, because Karla draws them like a plain "o". The self-hosted games load theirs through the small files in `public/p/_vendor/fonts/`, which also point at Google Fonts.

## Configuration

- **Sign-up forms**: set `VITE_LEAD_ENDPOINT` (see `.env.example`) to a URL that accepts the form POST. Without it, forms work in dev (logged to the console) and show their error state in production.
- **Hosting**: `vercel.json` sends every URL that is not a file to `index.html`, since this is a single-page app.
- **Contact details** (email, phone, WhatsApp, social handles) are in `src/lib/site.ts` and still hold the old site's values.
- **Login**: none for now.
