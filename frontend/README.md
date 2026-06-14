# Spring Music — Frontend

A standalone [React](https://react.dev/) (React 19) single-page app, built with
[Vite](https://vite.dev/), that consumes the Spring Music REST API. The backend lives in
the parent directory and serves JSON only.

## Prerequisites

* **Node.js 20+** and npm
* The Spring Music **backend running** (default <http://localhost:8080>) — see the
  [root README](../README.md).

## Getting started

~~~
$ npm install
$ npm run dev        # Vite dev server on http://localhost:5173
~~~

Open <http://localhost:5173>. The page lists the seeded albums and lets you add, edit,
delete, and search them.

## Configuration

The backend base URL is read from the `VITE_API_BASE_URL` environment variable (see
[`.env`](.env)), defaulting to `http://localhost:8080`. For a different backend (e.g. a
deployed API), create a `.env.local` or `.env.production`:

~~~
VITE_API_BASE_URL=https://my-music-api.example.com
~~~

The backend must allow this app's origin via its `app.cors.allowed-origins` setting.

## Scripts

| Command           | Description                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Start the Vite dev server (HMR)      |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Structure

~~~
src/
├── api/
│   └── albums.js          # REST client (fetch wrappers)
├── components/
│   ├── Header.jsx         # title bar + API status / profile
│   ├── AlbumForm.jsx      # add / edit form
│   └── AlbumList.jsx      # album grid + cards
├── App.jsx                # state, data loading, CRUD orchestration
├── App.css                # app styles
└── index.css              # theme / global styles
~~~
