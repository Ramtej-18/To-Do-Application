# My To-Do List — Full Stack Developer Assignment

A clean, responsive Full Stack To-Do application built with **React JS (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

---

## Live Links

- **Live Frontend (Vercel):** [https://to-do-application-5lgw.vercel.app](https://to-do-application-5lgw.vercel.app/)
- **Backend API (Vercel):** [https://to-do-application-three-wheat.vercel.app](https://to-do-application-three-wheat.vercel.app/)
- **API Health Check:** [https://to-do-application-three-wheat.vercel.app/api/health](https://to-do-application-three-wheat.vercel.app/api/health)

---

## Project Structure

```text
├── Backend/                        # Node.js + Express + MongoDB REST API
│   ├── api/
│   │   └── index.js                # Vercel serverless entry point
│   ├── config/
│   │   └── db.js                   # Cached MongoDB connection setup
│   ├── controllers/
│   │   └── taskController.js       # Input validation & CRUD/status controllers
│   ├── models/
│   │   └── Task.js                 # Mongoose Task schema
│   ├── routes/
│   │   └── taskRoutes.js           # /api/tasks REST routes
│   ├── .env                        # Local environment variables (gitignored)
│   ├── .env.example                # Sample environment variables template
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                   # Express app, CORS, middleware & local server
│   └── vercel.json                 # Vercel serverless routing configuration
│
├── Frontend/                       # React JS + Vite client application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx          # App title, subtitle & task progress badges
│   │   │   ├── TaskForm.jsx        # Task title input & "+ Add" button
│   │   │   ├── TaskRow.jsx         # Checkbox, inline edit, status badge, actions
│   │   │   └── TaskTable.jsx       # Responsive task table / mobile card layout
│   │   ├── services/
│   │   │   └── taskApi.js          # Fetch API client for Backend REST endpoints
│   │   ├── App.jsx                 # Main application state & CRUD handlers
│   │   ├── index.css               # Theme styling & desktop/mobile responsiveness
│   │   └── main.jsx                # React DOM entry point
│   ├── .env                        # Local API URL config (gitignored)
│   ├── .env.example                # Sample frontend API URL template
│   ├── .env.production             # Production API URL used in Vite build
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                 # SPA rewrite configuration for Vercel
│   └── vite.config.js              # Vite config & local /api proxy
│
├── .gitignore
└── README.md
```

---

## Features

- **Create Task:** Add new tasks with empty-input validation.
- **Read Tasks:** View all tasks ordered by newest first.
- **Update Task:** Edit any task title inline (`Enter` to save, `Escape` to cancel).
- **Delete Task:** Permanently delete any task.
- **Toggle Status:** Mark tasks as **Completed** or **Pending** via checkbox.
- **Database Persistence:** All tasks are stored persistently in MongoDB using Mongoose.
- **Responsive UI:** Desktop table layout automatically adapts into touch-friendly stacked cards on mobile screens (`<= 640px`).

---

## Complete Instructions to Start the Project Locally

### Prerequisites

Make sure you have the following installed on your machine:

1. **Node.js** (v18 or higher) and **npm** — [Download Node.js](https://nodejs.org/)
2. **Git** (optional, for cloning) — [Download Git](https://git-scm.com/)
3. **MongoDB** — either:
   - **Local MongoDB Community Server** running on `mongodb://127.0.0.1:27017`, **or**
   - A free **MongoDB Atlas** cluster connection string ([MongoDB Atlas](https://www.mongodb.com/atlas))

Verify Node.js and npm in your terminal:

```bash
node -v
npm -v
```

---

### Step 1: Clone or Open the Project

If cloning from GitHub:

```bash
git clone <your-github-repository-url>
cd <repository-folder-name>
```

---

### Step 2: Setup & Start the Backend (`Backend/`)

1. Navigate to the `Backend` folder and install dependencies:

   ```bash
   cd Backend
   npm install
   ```

2. Create a `.env` file inside `Backend/` by copying `.env.example`:

   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **macOS / Linux (Bash):**
     ```bash
     cp .env.example .env
     ```

3. Open `Backend/.env` and configure your environment variables:

   ```env
   # Port for local Express server
   PORT=5000

   # Option A: Local MongoDB
   MONGO_URI=mongodb://127.0.0.1:27017/todo_app

   # Option B: MongoDB Atlas (uncomment and replace with your connection string)
   # MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/todo_app

   # Allowed frontend origins (comma-separated, no trailing slashes)
   CORS_ORIGIN=http://localhost:5173,https://to-do-application-5lgw.vercel.app
   ```

4. Start the Backend server:

   ```bash
   # Development mode (auto-restarts on file changes using nodemon)
   npm run dev

   # OR standard production-style start
   npm start
   ```

5. Confirm the Backend is running cleanly — you should see:
   ```text
   MongoDB Connected: ...
   Server running on http://localhost:5000
   ```
   You can verify in a browser or terminal by visiting `http://localhost:5000/api/health` (should return `{"success":true,"status":"ok"}`).

---

### Step 3: Setup & Start the Frontend (`Frontend/`)

Keep the Backend terminal running, and open a **second terminal window**:

1. Navigate to the `Frontend` folder and install dependencies:

   ```bash
   cd Frontend
   npm install
   ```

2. Create a `.env` file inside `Frontend/` by copying `.env.example`:

   - **Windows (PowerShell):**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **macOS / Linux (Bash):**
     ```bash
     cp .env.example .env
     ```

3. Open `Frontend/.env` and set `VITE_API_URL` depending on which backend you want to connect to:

   - **To use your local Backend (`http://localhost:5000`):**
     ```env
     VITE_API_URL=http://localhost:5000/api
     ```
   - **To use the deployed Vercel Backend:**
     ```env
     VITE_API_URL=https://to-do-application-three-wheat.vercel.app/api
     ```

4. Start the Frontend Vite development server:

   ```bash
   npm run dev
   ```

5. Open your browser and visit:
   ```text
   http://localhost:5173
   ```

---

### Step 4: Build & Preview Production Bundle (Optional)

To test the production build of the Frontend locally:

```bash
cd Frontend
npm run build
npm run preview
```

---

## Available Scripts

### Backend (`Backend/package.json`)
| Command       | Description                                      |
| ------------- | ------------------------------------------------ |
| `npm run dev` | Starts Express server with `nodemon` hot-reload  |
| `npm start`   | Starts Express server with `node server.js`      |

### Frontend (`Frontend/package.json`)
| Command           | Description                                        |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Starts Vite dev server on `http://localhost:5173`  |
| `npm run build`   | Builds optimized production assets into `dist/`    |
| `npm run preview` | Serves the production `dist/` build locally        |

---

## API Endpoints Reference

Base URL (local): `http://localhost:5000/api/tasks`  
Base URL (deployed): `https://to-do-application-three-wheat.vercel.app/api/tasks`

| Method | Endpoint                | Description                                | Request Body Example         |
| ------ | ----------------------- | ------------------------------------------ | ---------------------------- |
| GET    | `/api/tasks`            | Get all tasks                              | —                            |
| POST   | `/api/tasks`            | Add a new task                             | `{ "title": "Create API" }`  |
| PUT    | `/api/tasks/:id`        | Update a task title                        | `{ "title": "Updated task" }`|
| DELETE | `/api/tasks/:id`        | Delete a task                              | —                            |
| PATCH  | `/api/tasks/:id/status` | Update task status (`pending`/`completed`) | `{ "status": "completed" }`  |

---

## Deployment Guide (Vercel)

Both `Backend` and `Frontend` deploy as separate Vercel projects from the same GitHub repository:

### 1. Deploy Backend on Vercel (Serverless Express + MongoDB Atlas)
1. In MongoDB Atlas **Network Access**, allow `0.0.0.0/0` so Vercel serverless functions can connect.
2. Push this repository to GitHub.
3. In [Vercel](https://vercel.com/), click **Add New → Project** and import your repository.
4. Set **Root Directory** to `Backend` and **Framework Preset** to `Other`.
5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `CORS_ORIGIN`: `http://localhost:5173,https://to-do-application-5lgw.vercel.app` (your Frontend URL)
6. Deploy and copy your Backend URL.

### 2. Deploy Frontend on Vercel (React + Vite)
1. In [Vercel](https://vercel.com/), click **Add New → Project** and import the same repository.
2. Set **Root Directory** to `Frontend` and **Framework Preset** to `Vite`.
3. Add Environment Variable:
   - `VITE_API_URL`: `https://<your-backend-vercel-url>/api`
4. Deploy!

> **Alternative:** You can also deploy `Backend` on [Render](https://render.com/) / [Railway](https://railway.app/) (`npm install` / `npm start`) and `Frontend` on [Netlify](https://www.netlify.com/).

---

## Troubleshooting

- **MongoDB Connection Error:**
  - If using local MongoDB, ensure the `MongoDB` service is started on port `27017`.
  - If using MongoDB Atlas, verify your username/password, database name (`/todo_app`), and IP whitelist in Atlas Network Access.
- **CORS Error in Browser:**
  - Make sure `CORS_ORIGIN` in `Backend/.env` (or Vercel Backend Environment Variables) includes your exact Frontend origin (without a trailing `/`), e.g., `http://localhost:5173`.
- **Frontend Not Calling Local Backend:**
  - Check `Frontend/.env` has `VITE_API_URL=http://localhost:5000/api` and restart `npm run dev` so Vite picks up the updated `.env` file.
- **Port Already in Use (`5000` or `5173`):**
  - Change `PORT` in `Backend/.env` (and update `VITE_API_URL` in `Frontend/.env`), or stop the conflicting process using that port.
