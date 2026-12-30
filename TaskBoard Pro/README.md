# TaskBoard Pro

A Kanban-style task manager built with **React**, **JavaScript** and **plain CSS**.
Add tasks, move them from *To do* to *In progress* to *Done* (with buttons or drag and drop), search and filter them, and switch between light and dark themes.
Everything is saved in the browser with `localStorage`, so there is no backend and no sign-up.

![TaskBoard Pro in light mode](docs/screenshot-light.png)

## Features

- Add, edit and delete tasks with a title, description, priority and due date
- Form validation (title required, max 60 characters)
- Three columns: To do, In progress, Done
- Move tasks with arrow buttons or by dragging a card to another column (HTML5 drag and drop)
- Search by text, filter by priority, sort by newest, priority or due date
- Overdue tasks are highlighted
- Progress panel with counts and a progress bar
- Light and dark theme using CSS variables, with an animated switch
- Modern "glass" design: blurred see-through cards, gradients and floating background shapes
- Smooth CSS animations: cards slide in one after another, shrink away when deleted, tilt while dragged, lift on hover; numbers pop when they change; the form shakes on an error and glows while editing; striped progress bar
- Toast messages for add, save, move and delete
- Respects the "reduce motion" setting for people who turn animations off
- Data is kept after a page refresh (custom `useLocalStorage` hook)
- Responsive layout with CSS Grid, Flexbox and media queries
- Keyboard friendly: labels on every input and visible focus outlines

## Tech stack

| Part | Used |
| --- | --- |
| UI library | React 19 (function components and hooks) |
| Language | JavaScript (ES6+), JSX |
| Styling | Plain CSS: variables, Flexbox, Grid, media queries, @keyframes animations, transitions, backdrop-filter |
| Build tool | Vite |
| Storage | Browser `localStorage` |

## Run it

You need [Node.js](https://nodejs.org) (the LTS version).

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

To make a production build: `npm run build` (output goes to `dist/`).

## Folder structure

```
src/
├── main.jsx                 # entry point, renders <App />
├── App.jsx                  # owns the state and the add/edit/move/delete functions
├── App.css                  # layout and component styles
├── index.css                # colours (CSS variables), theme, reset
├── hooks/
│   └── useLocalStorage.js   # custom hook: useState + save to localStorage
├── utils/
│   └── tasks.js             # plain JS helpers: create, filter, sort, dates
└── components/
    ├── Header.jsx           # title and theme button
    ├── TaskForm.jsx         # add and edit form (controlled inputs)
    ├── Stats.jsx            # counts and progress bar
    ├── Toolbar.jsx          # search, filter, sort
    ├── Board.jsx            # makes the three columns
    ├── Column.jsx           # one column, accepts dropped cards
    ├── TaskCard.jsx         # one task with its buttons, drag and delete animations
    └── Toast.jsx            # small message that hides itself after 2.5 s
```

## Dark mode

![TaskBoard Pro in dark mode](docs/screenshot-dark.png)

## Dragging a card, with a toast message

![Dragging a card over a column](docs/screenshot-drag-toast.png)

## What I would add next

- Unit tests with Vitest and React Testing Library
- Sub-tasks and labels
- A small backend (Spring Boot REST API) so tasks sync across devices
