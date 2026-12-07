# Faisal & Nisha — Wedding Invitation

A luxurious, mobile-first single-page Muslim wedding invitation built with **React + Vite + TypeScript**, **Tailwind CSS** and **Framer Motion**.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build
```

## Customise

All content lives in [`src/config/weddingConfig.ts`](src/config/weddingConfig.ts): names, families, countdown target, events (dates, venues, map links), contact details and closing note. UI components read only from this file.

- **Music:** add `public/audio/ambient.mp3` (or change `audio.src`). If the file is missing, a synthesized Maqam Hijaz ambience plays instead (`audio.synthFallback`).
- **Personalised greeting:** add `?to=Guest%20Name` to the URL to greet a guest by name on the entry curtain.

## Sections

Entry curtain with palace doors (starts audio) → Hero → Invitation & families → Event timeline with map links → Live countdown → Contact (Call / WhatsApp / Instagram) & footer.
