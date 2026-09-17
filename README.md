# Suraj's Portfolio

A single page personal portfolio, self hosted on a Raspberry Pi 5. A photo and bio in the center of the screen, with three buttons (Projects, Education, Work Experience) that open modals with the details.

Built with Next.js (App Router), TypeScript, React, and MUI.

## Running locally

```bash
npm install
npm run dev      # development server at http://localhost:3000
npm run lint     # ESLint
npm run build    # production build
npm run start    # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx        Root layout: metadata, MUI providers, loading screen
    providers.tsx     MUI ThemeProvider and CssBaseline (client side)
    page.tsx          The home page
  components/
    about/            Photo (or placeholder avatar), name, bio
    projects/         Projects button and modal
    education/        Education button and modal
    workExperience/   Work Experience button and modal
    loading/          "Powered by Raspberry Pi" loading overlay
  data/               All site content lives here (see note below)
  types/types.ts      The shapes of everything in data/
  utils/
    modal.tsx         Reusable modal shell used by all three sections
    links.ts          https URL validation for external links
  theme.ts            Every color on the site, in one place
```

## Editing content

All content is data, no content is hardcoded in components:

- `src/data/personal.ts`: name, bio, location, links, and `photoUrl` (leave empty to show the placeholder avatar).
- `src/data/projects.ts`, `src/data/education.ts`, `src/data/experience.ts`: arrays, add or remove entries freely. Dates are plain display strings like "Aug 2022".

Note: `src/data/` and `public/` are intentionally gitignored, so a fresh clone will not build until those folders exist. The shapes to recreate are in `src/types/types.ts`.

## Recoloring

Every color lives in `src/theme.ts`. Change the palette values there and nothing else.

## Deployment

Pushes to main trigger `.github/workflows/ci.yml`: ESLint on GitHub's servers, then build and deploy on a self hosted runner on the Raspberry Pi. The full Pi setup (OS, firewall, Node, systemd service, Actions runner, HTTPS reverse proxy) is in [RASPBERRY_PI_SETUP.md](RASPBERRY_PI_SETUP.md).

## More documentation

- [PLAN.md](PLAN.md): the build plan and the reasoning behind the structure.
- [PROGRESS.md](PROGRESS.md): what was built, part by part, and what each piece does.
