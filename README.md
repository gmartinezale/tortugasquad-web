# Tortuga Squad Web

Landing page for Tortuga Squad, a creative collective that organizes illustration fairs, workshops and editorial projects. It is a single page, and its content is in Spanish.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later (required by Next.js 16)
- [pnpm](https://pnpm.io/installation)

## Getting started

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`. No environment variables are needed.

## Available scripts

```bash
pnpm dev      # Development server (Turbopack)
pnpm build    # Production build
pnpm start    # Production server
pnpm lint     # ESLint, including Prettier rules
pnpm format   # Format the code with Prettier
```

## Project structure

```
app/
├── page.tsx         All the sections, their text and image lists
├── layout.tsx       Metadata and the Sora font
├── globals.css      Brand palette, semantic tokens and Tailwind utilities
├── contact-form.tsx Contact form (not used yet)
└── components/
    ├── navbar.tsx             Sticky navigation with a mobile sidebar
    ├── carousel.tsx           Image carousel with a lightbox
    └── editorial-carousel.tsx Magazine covers that link to Heyzine
public/images/       Photos, one folder per section
```

## Editing the content

- **Text**: each section is a component in `app/page.tsx`.
- **Photos**: add the file to its folder in `public/images/`, then update the matching list at the top of `app/page.tsx`. Most lists are built from numbered file names, such as `Tortuferia (1).jpg`, so keep the pattern and raise the count.
- **Magazines**: edit `EDITORIAL_FEATURED` and `EDITORIAL_SMALL` in `app/page.tsx`. Both the flipbooks and their covers are hosted on Heyzine.
- **Menu**: a new section needs an `id` in `app/page.tsx` and an entry in `SECTIONS` in `app/components/navbar.tsx`.
- **Colors**: change the brand palette at the top of `app/globals.css`.

The Instagram feed in the first section is an external [RSS.app](https://rss.app) widget. To replace it, change the `rssapp-carousel` id in `app/page.tsx`.

## Pending

- The portfolio section shows a placeholder instead of the Behance embed.
- The contact section shows a placeholder. `app/contact-form.tsx` exists, but it is not on the page and does not send messages.
- "Conoce nuestro equipo" reuses the photos from the "¿Quiénes somos?" section.
