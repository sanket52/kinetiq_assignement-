# KINETIQ — Physiotherapy & Rehabilitation

Responsive, frontend-only clinic website built with React, Vite, React Router, Framer Motion, Lucide React and custom CSS.

## Start locally

```bash
npm install
npm run dev
```

If `vite` is not recognized, dependencies have not been installed in this project folder yet. Run the commands above from the folder containing `package.json`. If PowerShell blocks the npm script, use `npm.cmd install` and `npm.cmd run dev`.

Create and preview a production build with `npm run build` and `npm run preview`.

## Structure

- `public/images/` — folders for hero, services, team, facilities and testimonial images; `public/logo.svg` and `public/favicon.svg` are included.
- `src/assets/` — local image and icon asset folders.
- `src/components/common/` — shared button, section heading, container and scroll-to-top components.
- `src/components/layout/` — navbar, footer and page layout.
- `src/components/home/` — individual homepage sections.
- `src/components/about/` — About page sections.
- `src/components/contact/` — contact form, information and location sections.
- `src/components/animations/` — reveal, 3D tilt, floating and parallax components.
- `src/pages/` — route-level Home, About and Contact composition.
- `src/data/`, `src/hooks/`, `src/utils/` — content, reusable hooks and form validation.
- `src/styles/` — global styles, responsive styles and animation styles.

## Notes

The contact form validates in the browser and displays a demo success state; it does not deliver messages. Team profiles, contact details, facility imagery and review content are samples and should be replaced with verified clinic information. Current image URLs use Unsplash; use locally optimized, licensed clinic photography for production.

For Vercel, set build command to `npm run build`, output directory to `dist`, and add a rewrite to `index.html` for client-side routes.
