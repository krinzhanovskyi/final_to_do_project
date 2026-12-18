# Task API

A small Express to-do API with session-based authentication and JSON-file persistence.

## Features

- Login, session verification, and logout
- Protected CRUD operations for tasks
- Task completion, descriptions, and due dates
- Interactive API documentation with Swagger UI

## Requirements

- Node.js
- npm

## Setup

```bash
npm install
```

Create a `.env` file in the project root:

```env
AUTH_USERNAME=your_username
AUTH_PASSWORD=your_password
SESSION_SECRET=your_session_secret
```

Start the server:

```bash
npm start
```

The API runs at `http://localhost:3000`; Swagger UI is available at `http://localhost:3000/api-docs`.

## API

Authentication routes:

- `POST /login`
- `GET /verify`
- `DELETE /logout`

Protected task routes (`/tasks`):

- `GET /`
- `GET /:id`
- `POST /`
- `PUT /:id`
- `DELETE /:id`
- `POST /:id/done`

Tasks are stored in `data/tasks.json`.

## Project structure

```text
abschluss_project/
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── data/
│   └── tasks.json
├── middlewares/
│   └── authMiddleware.js
├── models/
│   ├── taskModel.js
│   └── taskStorage.js
├── routers/
│   ├── authRouter.js
│   └── taskRouter.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
├── swagger.json
└── README.md
```
