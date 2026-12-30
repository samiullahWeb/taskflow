# TaskFlow

A task management app where users organise work into boards, columns and tasks, and reorder it with drag and drop.

## Screenshots

![Landing page](docs/screenshots/landing.png)
![Dashboard](docs/screenshots/dashboard.png)
![Board](docs/screenshots/board.png)

## Features

- Email and password sign up and login (Better Auth)
- Create, rename and delete boards (free limit: 3 boards)
- Default columns (To Do, In Progress, Done), plus add, rename and delete empty columns
- Create, edit and delete tasks with priority and due date
- Drag and drop within and between columns, saved in the database
- Search by title and filter by priority
- Settings: change name and password, delete account

## Tech stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 7, PostgreSQL (Neon), Better Auth, Zod, dnd-kit

## Setup

1. `npm install`
2. Copy `.env.example` to `.env` and fill in your own values
3. `npx prisma migrate deploy`
4. `npm run dev` and open http://localhost:3000

## Database

```mermaid
erDiagram
  User ||--o{ Board : owns
  User ||--o{ Session : has
  User ||--o{ Account : has
  Board ||--o{ Column : contains
  Column ||--o{ Task : contains
```

## Challenge: keeping task order after drag and drop

Each task stores a `position` number. After a drop the screen updates immediately, then the API rewrites positions (0, 1, 2...) of the affected columns in one transaction. The server first checks that the columns belong to the logged-in user and that the task list matches the database. If saving fails, the previous order is restored.

## Author

Samiullah
