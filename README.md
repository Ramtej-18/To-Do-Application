# My To-Do List — Full Stack Developer Assignment

A clean, responsive Full Stack To-Do application built with **React JS (Vite)**, **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

---

## Project Structure

```text
├── Backend/                 # Node.js + Express + MongoDB REST API
│   ├── api/
│   │   └── index.js         # Vercel serverless entry point
│   ├── config/
│   │   └── db.js            # Cached MongoDB connection setup
│   ├── controllers/
│   │   └── taskController.js # CRUD & status controllers
│   ├── models/
│   │   └── Task.js          # Mongoose Task schema
│   ├── routes/
│   │   └── taskRoutes.js    # /api/tasks routes
│   ├── .env.example         # Sample environment variables
│   ├── package.json
│   ├── server.js            # Express entry point
│   └── vercel.json          # Vercel serverless routing config
│
├── Frontend/                # React JS + Vite client application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx   # App title, subtitle & dynamic task count badge
│   │   │   ├── TaskForm.jsx # Task title input & Add button
│   │   │   ├── TaskRow.jsx  # Task row (checkbox, inline edit, status, delete)
│   │   │   └── TaskTable.jsx# Responsive task table
│   │   ├── services/
│   │   │   └── taskApi.js   # REST API client functions
│   │   ├── App.jsx          # Main application state & handlers
│   │   ├── index.css        # Clean responsive styles
│   │   └── main.jsx         # React entry point
│   ├── .env.example         # Sample frontend API URL config
│   ├── index.html
│   ├── package.json
│   ├── vercel.json          # SPA rewrite config for Vercel
│   └── vite.config.js
│
└── README.md
```

---

## Features

- **Create Task:** Add new tasks with validation.
- **Read Tasks:** Display all tasks in a clean, responsive table.
- **Update Task:** Edit any task title inline (`Enter` to save, `Escape` to cancel).
- **Delete Task:** Permanently delete a task.
- **Toggle Status:** Mark tasks as **Completed** or **Pending** via checkbox.
- **Database Persistence:** All tasks are stored in MongoDB using Mongoose.
- **Responsive UI:** Works seamlessly on both desktop and mobile screens.

---

## API Endpoints

| Method | Endpoint                | Description                          | Request Body Example |
| ------ | ----------------------- | ------------------------------------ | -------------------- |
| GET    | `/api/tasks`            | Get all tasks                        | —                    |
| POST   | `/api/tasks`            | Add a new task                       | `{ "title": "Create API" }` |
| PUT    | `/api/tasks/:id`        | Update a task title                  | `{ "title": "Updated task" }` |
| DELETE | `/api/tasks/:id`        | Delete a task                        | —                    |
| PATCH  | `/api/tasks/:id/status` | Update task status (`pending`/`completed`) | `{ "status": "completed" }` |

---

## Local Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally (`mongodb://127.0.0.1:27017`) or a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string

### 1. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in `Backend/` (you can copy `.env.example`):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
CORS_ORIGIN=http://localhost:5173
```

Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Or standard start
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal window:

```bash
cd Frontend
npm install
```

Create a `.env` file in `Frontend/` (you can copy `.env.example`):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Deployment Guide (Vercel)

Both `Backend` and `Frontend` are configured to deploy cleanly as separate Vercel projects from the same GitHub repository (giving you both a **Backend API URL** and a **Live Frontend URL**).

### 1. Deploy Backend on Vercel (Serverless Express + MongoDB Atlas)
1. Ensure your MongoDB Atlas cluster allows network access (`0.0.0.0/0` in Network Access) for Vercel's dynamic IPs.
2. Push this repository to GitHub.
3. In [Vercel](https://vercel.com/), click **Add New → Project** and import your repository.
4. Set **Root Directory** to `Backend` and Framework Preset to **Other**.
5. Add Environment Variables:
   - `MONGO_URI`: Your MongoDB Atlas connection string
   - `CORS_ORIGIN`: `*` initially (then update to your deployed Frontend Vercel URL, e.g. `https://your-todo-frontend.vercel.app`)
6. Click **Deploy** and copy your Backend URL (e.g. `https://your-todo-backend.vercel.app`).

### 2. Deploy Frontend on Vercel (React + Vite)
1. In [Vercel](https://vercel.com/), click **Add New → Project** and import the same GitHub repository.
2. Set **Root Directory** to `Frontend` (Framework Preset: **Vite**).
3. Add Environment Variable:
   - `VITE_API_URL`: `https://your-todo-backend.vercel.app/api`
4. Click **Deploy**!
5. *(Recommended)* Update `CORS_ORIGIN` in the Backend Vercel project settings to your new Frontend URL and redeploy the Backend.

> **Alternative:** You can also deploy `Backend` on [Render](https://render.com/) / [Railway](https://railway.app/) (`npm install` / `npm start`) and `Frontend` on [Netlify](https://www.netlify.com/).

