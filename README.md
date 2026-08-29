# Todo

A small todo app built with Next.js (App Router), TypeScript and Tailwind CSS.
Todos live in the browser's `localStorage` — there is no server or database.

## Features

- Add, edit (click a todo to rename it) and delete todos
- Mark todos complete, and clear all completed ones at once
- Filter by **All** / **Active** / **Done**
- State persists across reloads via `localStorage`

## Getting started

Requires Node.js 18.18 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build (run `build` first) |

## Project structure

```
app/
  layout.tsx        Root layout and global styles
  page.tsx          Home page
components/
  TodoApp.tsx       Wires state, filtering and the list together
  AddTodoForm.tsx   New-todo input
  TodoItem.tsx      One row: toggle, inline edit, delete
  FilterBar.tsx     All / Active / Done buttons
lib/
  todos.ts          Todo type, filtering, defensive parsing of stored data
  useTodos.ts       State hook backed by localStorage
```
