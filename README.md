# TaskApp
 
A simple task manager. Register, log in, and manage your own tasks.
 
**Stack:** Next.js (frontend) · Express (backend) · MongoDB Atlas (database) · JWT (auth)
 
## Features
 
- Register and login with JWT authentication
- Add, complete and delete tasks
- Each user sees only their own tasks
 
## Run Locally
 
**Backend**
 
```bash
cd backend
npm install
```
 
Create `backend/.env`:
 
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
```
 
```bash
node server.js
```
 
**Frontend**
 
```bash
cd frontend
npm install
```
 
Create `frontend/.env.local`:
 
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```
 
```bash
npm run dev
```
 
Open http://localhost:3000
 
## API
 
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login, returns token |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
 
Task routes need the header `Authorization: Bearer <token>`.
 
## Tests
 
```bash
cd backend
npm test
```
 
CI runs automatically on every push using GitHub Actions.
 
