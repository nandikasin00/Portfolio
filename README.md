# Nandika.exe — Interactive Developer Portfolio

A React + Vite portfolio concept built around a cinematic digital workspace, interactive project folders and selectable technology objects.

## Stack

- React + Vite
- Three.js / React Three Fiber / Drei (installed for the next 3D-scene implementation stage)
- GSAP (installed for future camera and transition choreography)
- Lucide React
- CSS with responsive layouts and reduced-motion support

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  app/                 App composition
  components/overlays/ Reusable desktop-style windows
  data/                Editable portfolio content
  features/home/       Homepage feature (expand as it grows)
  features/my-work/    My Work feature (expand as it grows)
  features/tech-stack/ Technology interaction
  hooks/               Reusable React hooks
  styles/              Global visual system
public/
  images/              Workspace scene artwork
  models/              Future optimized GLB assets
  resume/              Add the approved PDF resume here
```

## Updating content

- Profile and social links: `src/data/profile.js`
- Client and personal projects: `src/data/projects.js`
- Technology list and project associations: `src/data/technologies.js` and `src/data/projects.js`
- Freelance services: `src/data/services.js`

Client projects are intentionally text-only. Do not add confidential client screenshots, private architecture diagrams, internal URLs or sensitive business information. Verify every project statement and technology association before publishing.

## Important visual implementation note

The current workspace artwork is a generated visual scene used as the hero environment. The monitor interface, My Work folder, technology tiles and project windows are real interactive React UI layered over it. The character and desk are not yet independent animated GLB models. The next 3D milestone is to replace the scene artwork with licensed/custom GLB assets and a React Three Fiber scene while preserving the current interface and interactions.

## Before publishing

1. Replace the placeholder email and social URLs in `src/data/profile.js`.
2. Review all project descriptions and technology associations in `src/data/projects.js`.
3. Add your approved resume PDF to `public/resume/` and wire its final link.
4. Add real personal-project demo and repository URLs when ready.
5. Confirm permission to disclose each client-project overview.
