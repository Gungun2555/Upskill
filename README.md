# UpSkill Project — Spoken English (React + Node.js + MongoDB + Express)

A simple full‑stack demo per the assignment:

- **Homepage:** brand + 3 sample courses
- **Course page:** details + “Enrol Now”
- **Enrolment form:** name, email → saved to DB
- **Confirmation message** after enrolling
- **Admin page:** list all enrolments

## Tech
- Frontend: React (Vite) + React Router
- Backend: Node.js, Express, Mongoose
- Database: MongoDB

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env   # edit MONGODB_URI if needed
npm install
npm run dev            # or: npm start
```
The API runs at `http://localhost:5000`.

### 2) Frontend
Open a new terminal:
```bash
cd frontend
cp .env.example .env   # set VITE_API_URL if your backend is on a different port/host
npm install
npm run dev
```
The app runs at `http://localhost:5173`.

## API
- **POST** `/api/enrolments` → `{ name, email, course }`
- **GET** `/api/enrolments`  → list of all enrolments

## Screenshots to include
- Home page with 3 courses
- Course details page
- Enrolment confirmation
- Admin list (optional fourth)

## Notes
- Code is intentionally simple and lightweight.
- Add authentication for the admin page if required in future.
