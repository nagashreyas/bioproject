# CellBioLearn

Interactive 3D cell biology learning platform with 3D models, AI tutoring, and study materials for curious learners of all backgrounds.

## Tech Stack
- React 19 + TypeScript
- Vite 6 (dev/build)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Three Fiber + drei + three.js (3D scenes)
- Motion (animations)
- Google GenAI (`@google/genai`) for the AI Tutor (Gemini)

## Project Layout
- `c1/c1/cellview/cellbiolearn/` – Vite React app
  - `src/` – components (`App.tsx`, `LandingPage.tsx`, `Dashboard.tsx`, `CellExplorer.tsx`, `CellProcesses.tsx`, `StudyNotes.tsx`, `Quiz.tsx`, `AITutor.tsx`, `gemini.ts`, etc.)
    - `CellExplorer.tsx` supports 7 cell types: Animal, Plant, Neuron, RBC, WBC, Stem, Cancer — each with click-to-explore organelles/components, cell-type-specific outer shell, and per-type camera/orbit settings.
    - "What if this dies?" simulator: clicking a pinned organelle reveals a failure button. It triggers a shrink+wobble damage animation in 3D and opens an overlay with the consequences at four levels (Cellular, Tissue, Organ, Organism) plus an optional real-world disease link. Restore button reverses the animation. Failure data lives in `FAILURE_EFFECTS` (constants.ts) and the `FailureEffect` type (types.ts).
  - `vite.config.ts` – dev server bound to `0.0.0.0:5000` with `allowedHosts: true` for the Replit proxy preview
  - `index.html` – Vite entry point

## Replit Setup
- Workflow `Start application` runs `cd c1/c1/cellview/cellbiolearn && npm run dev` and serves the frontend on port 5000.
- Deployment is configured as a static site:
  - Build: `cd c1/c1/cellview/cellbiolearn && npm install && npm run build`
  - Public dir: `c1/c1/cellview/cellbiolearn/dist`

## Environment Variables
- `GEMINI_API_KEY` – optional. Required only for the AI Tutor feature; the rest of the app works without it. Vite reads it via `loadEnv` and exposes it as `process.env.GEMINI_API_KEY`.
