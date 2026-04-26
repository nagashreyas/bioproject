# CellBioLearn

Interactive 3D cell biology learning platform with 3D models, AI tutoring, and study materials for engineering students.

## Tech Stack
- React 19 + TypeScript
- Vite 6 (dev/build)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Three Fiber + drei + three.js (3D scenes)
- Motion (animations)
- Google GenAI (`@google/genai`) for the AI Tutor (Gemini)

## Project Layout
- `cellbiolearn/` – Vite React app
  - `src/` – components (`App.tsx`, `LandingPage.tsx`, `Dashboard.tsx`, `CellExplorer.tsx`, `CellProcesses.tsx`, `StudyNotes.tsx`, `Quiz.tsx`, `AITutor.tsx`, `gemini.ts`, etc.)
  - `CellProcesses.tsx` – animated 3D walkthroughs of protein synthesis, membrane transport and cell division (mitosis) with tabbed switcher and play/pause/restart controls
  - `vite.config.ts` – dev server bound to `0.0.0.0:5000` with `allowedHosts: true` for the Replit proxy preview
  - `index.html` – Vite entry point

## Replit Setup
- Workflow `Start application` runs `cd cellbiolearn && npm run dev` and serves the frontend on port 5000.
- Deployment is configured as a static site:
  - Build: `cd cellbiolearn && npm install && npm run build`
  - Public dir: `cellbiolearn/dist`

## Study Notes Syllabus
- Notes in `cellbiolearn/src/constants.ts` are aligned to **VTU 4th-sem AIML — BBOC407 Biology for Engineers (2022 scheme)**.
- 5 modules, 20 notes total:
  - Module 1: Cell & Biomolecules (8 notes)
  - Module 2: Biomolecules in Engineering Applications (3 notes)
  - Module 3: Human Organs as Engineering Systems — Eye, Heart, Lungs, Kidney (4 notes)
  - Module 4: Nervous & Musculoskeletal Systems (2 notes)
  - Module 5: Biomimetics & Bio-inspired Systems (2 notes)
- Sidebar in `StudyNotes.tsx` displays the course code & scheme.

## Environment Variables
- `GEMINI_API_KEY` – optional. Required only for the AI Tutor feature; the rest of the app works without it. Vite reads it via `loadEnv` and exposes it as `process.env.GEMINI_API_KEY`.
