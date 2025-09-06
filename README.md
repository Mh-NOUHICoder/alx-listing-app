# ALX Listing App

**ALX Listing App** — a small listing / Airbnb-style demo used to learn/build Next.js + Tailwind + TypeScript components.

## Project Goal
Create a clean, componentized listing page that displays property cards, supports common UI elements (buttons, cards), and demonstrates storing and loading static assets (images, SVGs) from the public/assets directory.

## Project structure (key directories)
- components/ — React components used across the app.
  - components/common/Card.tsx — reusable Card component to show property info.
  - components/common/Button.tsx — reusable Button component for actions.
- interfaces/ — TypeScript interfaces and props definitions.
- constants/ — reusable constants (API URLs, UI text, defaults).
- public/assets/ — static assets (images, svgs, icons). Files placed here are served statically from the root (e.g. /assets/images/placeholder-property.svg).
- pages/ or pp/ — Next.js pages or app router (depending on which router you're using).
- styles/ — global CSS and Tailwind input/output files.

## Assets organization (recommended)
\\\
public/assets/
 ? images/        # large photos, placeholders (e.g. placeholder-property.svg)
 ? icons/         # logos, brand icons (e.g. logo.svg)
 ? svgs/          # small UI SVGs (e.g. pin.svg)
\\\

## How to run locally
1. Install dependencies:
\\\ash
npm install
\\\
2. Run the dev server:
\\\ash
npm run dev
\\\
3. Open http://localhost:3000 in your browser.

## Using assets in components
- Files in public/ are available at the root path. Example:
\\\	sx
<img src='/assets/images/placeholder-property.svg' alt='Property placeholder' />

// or with Next.js <Image>
import Image from 'next/image';
<Image src='/assets/images/placeholder-property.svg' alt='Property placeholder' width={800} height={533} />
\\\

## Git
After creating/updating files, commit them:
\\\ash
git add .
git commit -m \"Add public assets and project README\"
git push
\\\

## Notes
- Replace placeholder images with real property images when available.
- Optimize large images before committing.
