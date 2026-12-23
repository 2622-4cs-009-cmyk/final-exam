# My Final Exam Project

Student: ____________  Roll no: ______  Option/topic: ____________

## Live links (fill in before submitting)
- App (Vercel): https://
- API (Render): https://
- GitHub: https://github.com/

## FIRST 10 MINUTES (do these in order)
1. Open this folder in VS Code.
2. Supabase: create project, SQL Editor, edit `supabase/schema.sql` for your topic, Run. Copy the Project URL and the SECRET key.
3. Backend:
   - `cd backend`
   - copy `.env.example` to `.env`, paste your real values
   - `npm install`
   - `npm run dev`  then open http://localhost:3000/api/health  (must show {"ok":true})
4. Frontend (second terminal):
   - `cd frontend`
   - copy `.env.example` to `.env`
   - `npm install`
   - `npm run dev`  then open http://localhost:5173
5. Follow the Step-by-Step Guide from Part 3, Step 3.4 (write your routes).

## Run it locally
See steps 3 and 4 above.

## API
| Method | Path | Description |
|---|---|---|
| GET | /api/items | list |
| GET | /api/items/:id | one |
| POST | /api/items | create |
| PATCH | /api/items/:id | update some fields |
| DELETE | /api/items/:id | delete |
(Rename "items" to your topic.)

## Project
Student Task Tracker: React, Express, Supabase.
