# Taskify - Full Stack Project Management System

Taskify is a modern, full-stack project management application built as part of the Sciana technical examination. It features a beautiful, responsive UI, real-time analytics, and efficient task workflows.

## 🚀 Tech Stack

### Frontend
- **React 19** with **Vite** for fast development and bundling.
- **TypeScript** for type safety and better developer experience.
- **Tailwind CSS v4** for premium styling and glassmorphism effects.
- **Apollo Client 3** for GraphQL state management.
- **Zustand** with persistence for global authentication state.
- **Lucide React** for beautiful icons.
- **Vitest** for unit testing.

### Backend
- **Node.js** with **Express 5**.
- **Apollo Server 5** for the GraphQL API.
- **Prisma 7** as the ORM.
- **SQLite** (via `better-sqlite3` adapter) for a portable, self-contained database.
- **JWT** for secure, token-based authentication.

## ✨ Key Features

1.  **Authentication Workflow**: Secure login and registration with persistent sessions.
2.  **Project Management**: Create and list projects with real-time progress visualization.
3.  **Kanban Board**: Drag-and-drop style task management (To Do, In Progress, Done).
4.  **Task Editor**: Detailed task management including title, description, and status updates.
5.  **Page Analytics**: Automated tracking of page views with a visual summary on the dashboard.
6.  **Push Notifications**: Browser-level notifications when new tasks are created.
7.  **Responsive Design**: Optimized for all screen sizes (Mobile, Tablet, Desktop).
8.  **Premium Aesthetics**: Modern UI with animations, gradients, and a "glass" design system.

## 🛠️ Getting Started

### Prerequisites
- Docker & Docker Compose

### Running the Application
1. Clone the repository and navigate to the project root.
2. Run the following command to start both frontend and backend:
   ```bash
   docker-compose up -d --build
   ```
3. Sync the database with prisma schema:
   ```bash
   docker-compose exec backend npx prisma db push
   ```
4. Seed the database with sample data:
   ```bash
   docker-compose exec backend npx prisma db seed
   ```
5. Access the application:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend (GraphQL)**: [http://localhost:4000/graphql](http://localhost:4000/graphql)

### Default Login Credentials
- **Email**: `admin@taskify.app`
- **Password**: `password123`

## 🧪 Testing
To run the frontend unit tests:
```bash
docker-compose exec frontend npm run test
```

## 📂 Project Structure
- `/frontend`: React application (Vite, Tailwind, Zustand, Apollo).
- `/backend`: Node.js server (Express, Apollo Server, Prisma).
- `docker-compose.yml`: Orchestration for local development.
