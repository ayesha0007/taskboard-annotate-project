# Task Board + Annotation Tool — Frontend (Next.js + TypeScript)

Two-in-one workspace built on the Next.js App Router:

- **`/tasks`** — a date-scoped Kanban board with drag-and-drop
- **`/annotate`** — image upload + polygon annotation tool
- **`/login`** — email/password login against the Django API

## Tech stack

- Next.js 14 (App Router) + React 18 + TypeScript (strict mode)
- Tailwind CSS for styling
- Zustand for state (date selection, tasks, annotation images/polygons)
- `@dnd-kit` for accessible drag-and-drop on the Kanban board
- Axios with an interceptor that auto-refreshes expired JWTs

## Project structure

```
src/
├── app/                 # routes: /login, /tasks, /annotate
├── components/
│   ├── tasks/           # DateSelector, Board, Column, TaskCard, TaskModal
│   ├── annotate/        # ImageCarousel, AnnotationCanvas, PolygonList
│   └── ui/              # Button, Input, Modal, Navbar, AuthGuard
├── store/               # zustand: dateStore, taskStore, annotationStore
├── lib/                 # api.ts (axios + refresh), auth.ts (token storage)
└── types/               # task.ts, annotation.ts
```

## Getting started

```bash
# 1. install dependencies
npm install

# 2. configure the API URL
cp .env.local.example .env.local
# edit NEXT_PUBLIC_API_BASE_URL if your backend isn't on 127.0.0.1:8000

# 3. run the dev server (make sure the Django backend is running too)
npm run dev
```

Visit `http://localhost:3000` — you'll land on `/tasks`, and be redirected to
`/login` automatically if you don't have a valid session yet.

## Node version

Built and tested on **Node 20.x** (LTS). Node 18+ should also work.

## Architecture notes

- **Date and task state are intentionally separate stores.** `DateSelector`
  only touches `dateStore`; `Board` subscribes to both `dateStore` (to know
  which date to fetch) and `taskStore` (to know what to render). Neither
  component needs to know how the other is implemented.
- **Drag-and-drop is optimistic.** Moving a card updates the UI immediately
  and persists the new `status`/`position` to the backend in the
  background; if the request fails, the card snaps back and an error is
  shown.
- **Polygon points are normalized (0–1)**, not stored in raw pixels, so an
  annotation drawn at one canvas size still lines up correctly if the image
  is later rendered at a different size (e.g. a resized browser window).

## Difficulties faced & how they were solved

- **Keeping drag-and-drop state in sync with the server** without a laggy UI:
  solved with an optimistic update in `taskStore.moveTask` that rolls back
  on failure, so the board feels instant but is never silently wrong.
- **Deciding where a dropped card "landed"** when `@dnd-kit` reports either
  a column id or a sibling task's id as the drop target: solved by checking
  whether `over.id` matches a known `TaskStatus` first, falling back to the
  status of the task it was dropped on.
- **Drawing polygons without a canvas library**: an SVG overlay positioned
  exactly over the image, using a 0–100 `viewBox` mapped from normalized
  coordinates, turned out simpler and more reliable across screen sizes
  than a `<canvas>`-based approach, and it keeps polygons as real,
  independently styleable DOM nodes (useful for hover states, later).

## Demo login

Use the credentials from the backend README (create one with
`python manage.py createsuperuser`, or seed a demo user) to log in here.
