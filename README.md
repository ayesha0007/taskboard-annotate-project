# Flowdeck

A 2-in-1 web app combining Kanban task management (with a per-task
document editor) and an image annotation workspace.

Built with Next.js + TypeScript on the frontend and Django REST
Framework on the backend.

## Screenshots

**Task Board**
![Task board](docs/screenshots/screenshot-taskboard.png)

**Annotation Tool**
![Annotation tool](docs/screenshots/screenshot-annotate.png)

## Demo Credentials

- Email: `nisa@gmail.com`
- Password: `12345`

## Running the Project

### Backend (Django)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

Runs at `http://127.0.0.1:8000`.

### Frontend (Next.js)

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Runs at `http://localhost:3000`.

Both need to be running at the same time, in separate terminals.

## Documentation

Detailed setup instructions, tech stack, project structure, API
overview, and the challenges faced during development are documented
separately:

- [`frontend/README.md`](frontend/README.md)
- [`backend/README.md`](backend/README.md)
