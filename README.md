# FlowDesk

FlowDesk is a responsive project dashboard built with HTML, CSS, JavaScript, and a lightweight Node.js backend. It connects the frontend to a file-backed task database so tasks can be created, viewed, updated, deleted, and kept after the server restarts.

## Features

- Responsive dashboard layout for desktop, tablet, and mobile screens
- Sidebar navigation, project metrics, task board, and progress panel
- Task filtering by All, Design, and Dev
- Search box for finding tasks by keyword
- Database-backed task creation, completion, and deletion
- REST API with basic CRUD operations
- Backend validation for task titles, categories, summaries, and statuses

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- JSON file database
- Google Fonts

## File Structure

```text
FlowDesk/
  frontend/
    index.html
    styles.css
    script.js
  backend/
    data/
      tasks.json
    database.js
    server.js
    package.json
    README.md
    BACKEND_DOCUMENTATION.md
  README.md
  FlowDesk_Project_Report.md
```

The root `README.md` and project report stay in the main FlowDesk folder, while application files are categorized into `frontend` and `backend`.

## How to Run

Run the backend server from the main FlowDesk folder:

```bash
node backend/server.js
```

Or use the npm script:

```bash
cd backend
npm start
```

Then open:

```text
http://localhost:3000/
```

## API Endpoints

```text
GET /api/tasks
GET /api/tasks/:id
POST /api/tasks
PUT /api/tasks/:id
PATCH /api/tasks/:id
DELETE /api/tasks/:id
```

Example create request:

```json
{
  "title": "Test tablet layout",
  "category": "dev"
}
```

Example update request:

```json
{
  "status": "done"
}
```

## Database Schema

Tasks are stored in `backend/data/tasks.json`:

```json
{
  "lastId": 4,
  "tasks": [
    {
      "id": 1,
      "title": "Polish mobile navigation",
      "summary": "Refine tap targets, active states, and collapsed menu behavior.",
      "category": "design",
      "status": "done"
    }
  ]
}
```

Each task has:

- `id`: numeric task identifier
- `title`: task name
- `summary`: short description
- `category`: `design` or `dev`
- `status`: `active`, `done`, or `warning`

## Project Goal

The goal of this project is to demonstrate database integration by connecting a responsive frontend to a backend that stores and retrieves task data through CRUD API endpoints.
