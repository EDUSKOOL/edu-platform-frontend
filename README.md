# EDU Platform Frontend

React + Vite frontend for authentication, school setup, students, grades, and reports.

## Tech Stack
- React 18 + TypeScript
- Vite
- Redux Toolkit
- Axios
- React Router
- Formik / React Hook Form / Yup
- Chart.js
- Vitest (tests)

## Getting Started

```bash
npm install
npm run dev
```

Backend API base URL is controlled by Vite env var:
- Create `.env` and set `VITE_API_BASE_URL=http://localhost:8000`

## Scripts
- dev: start Vite dev server
- build: production build
- preview: preview build
- lint: run ESLint
- test: run unit tests

## Pages
- /login
- /register
- /schools
- /students
- /grades
- /reports
