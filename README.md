# PulseWorks AI

## Overview

PulseWorks AI is a full-stack task management application powered by Google Gemini. It combines structured task workflows with AI assistance, enabling users to generate descriptions, summarize tasks, and query attached documents. Access is governed by role-based permissions for Admin and Member users.

---

## Key Features

- JWT authentication with role-based access control (Admin / Member)
- Create, edit, and delete tasks with status, priority, and due dates
- File attachments per task (PNG and JPG, up to 5 MB)
- AI-generated task descriptions and summaries
- Ask questions about task-attached documents
- Analytics dashboard with task breakdowns by status and priority
- Admin panel for user management and platform statistics

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 8, Tailwind CSS, React Router |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose 9 |
| Authentication | JSON Web Tokens, bcryptjs |
| AI | Google Gemini (`@google/genai`) |

---

## Installation & Setup

**Prerequisites:** Node.js v18+, npm, MongoDB, Google Gemini API key

```bash
# Clone the repository
git clone https://github.com/VainaviNehru/PulseWorks-AI.git
cd PulseWorks-AI

# Install backend dependencies
cd server && npm install

# Install frontend dependencies
cd ../client && npm install
```

**Run the backend**

```bash
cd server
node index.js          # production
npm run dev            # development (nodemon)
```

**Run the frontend** (in a separate terminal)

```bash
cd client
npm run dev
```

The backend runs on `http://localhost:5000` and the frontend on `http://localhost:5173`.

---

## Environment Variables

**server/.env**

```env
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
JWT_EXPIRES_IN=1d
GEMINI_API_KEY=<your_google_gemini_api_key>
GEMINI_MODEL=gemini-2.0-flash
PORT=5000
NODE_ENV=development
```

**client/.env**

```env
VITE_API_URL=http://localhost:5000/api
```

> Never commit `.env` files. Both are listed in `.gitignore`.

## Separate Frontend and Backend Deployment

This project uses MongoDB Atlas for the database and Render for both the backend web service and frontend static site. The root [render.yaml](./render.yaml) configures both Render services.

1. **Create the Atlas database.** Create a MongoDB Atlas cluster and database user, then copy the application's connection string (`MONGO_URI`). In Atlas Network Access, allow connections from your Render backend.
2. **Push the project to GitHub.** Render deploys these services from the repository.
3. **Create a Blueprint in Render.** Choose **New > Blueprint**, select this repository, and provide `MONGO_URI` when prompted. Render creates the backend, generates `JWT_SECRET`, builds the frontend, and supplies the backend URL to the frontend build as `VITE_API_URL`.
4. **Allow the frontend in backend CORS.** Once both services are deployed, copy the frontend's `onrender.com` URL. In the backend service's Render dashboard, add `FRONTEND_URL` with that exact URL (no trailing slash), then save and redeploy/restart the backend.

The frontend is a static site with SPA routing enabled. Render provides `VITE_API_URL` at build time; the client adds `/api` to the backend origin. The local frontend continues to use `http://localhost:5000/api` when the variable is unset in development.

Add `GEMINI_API_KEY` for AI features and `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` for cloud uploads.

---

## Project Structure

```
mini_project/
├── client/
│   └── src/
│       ├── components/     # Sidebar, DevBanner
│       ├── context/        # AuthContext
│       ├── pages/          # Dashboard, TaskForm, TaskDetail,
│       │                   # Analytics, Settings, Admin,
│       │                   # Login, Register
│       └── services/       # Axios instance
│
└── server/
    ├── config/             # Database, Gemini client
    ├── controllers/        # auth, task, ai, upload, users
    ├── middlewares/        # auth, role, security, rateLimit
    ├── models/             # User, Task
    ├── routes/             # auth, task, ai, admin, upload
    └── uploads/            # Local file storage
```

---

**Developer:** Vainavi Nehru  
**Repository:** [github.com/VainaviNehru/PulseWorks-AI](https://github.com/VainaviNehru/PulseWorks-AI)
