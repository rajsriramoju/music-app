Spring Music
============

Spring Music is a sample application for managing a catalog of music albums. It is split
into two independently runnable applications:

* **Backend** (this repository root) — a [Spring Boot](https://spring.io/projects/spring-boot)
  REST API backed by [Spring Data JPA](https://spring.io/projects/spring-data-jpa) and an
  embedded **SQLite** database. It serves JSON only; it has no UI.
* **Frontend** ([`frontend/`](frontend/)) — a standalone [React](https://react.dev/) single-page
  app (built with [Vite](https://vite.dev/)) that consumes the REST API.

The backend stores `Album` records in SQLite and seeds the catalog from `albums.json` on
first start. It is intentionally simple — a focused example of a modern Spring Boot +
React stack.

## Technology stack

| Concern         | Technology                              |
|-----------------|-----------------------------------------|
| Backend language| Java 21                                 |
| Backend framework | Spring Boot 4.1 (Spring Framework 7)  |
| Backend build   | Apache Maven                            |
| Persistence     | Spring Data JPA / Hibernate 7 + SQLite  |
| Frontend        | React 19 + Vite                         |

## Repository layout

~~~
.
├── src/                 # Spring Boot backend (REST API)
├── frontend/            # React single-page app
├── postman/             # Postman collection for the API
└── pom.xml              # backend Maven build
~~~

---

## Running the full stack

The backend and frontend run as two separate processes. Start the **backend first**, then the
frontend.

**Prerequisites:** JDK 21, Maven 3.9+, and Node.js 20+.

**Terminal 1 — backend** (REST API on <http://localhost:8080>):

~~~
$ mvn spring-boot:run
~~~

**Terminal 2 — frontend** (Vite dev server on <http://localhost:5173>):

~~~
$ cd frontend
$ npm install        # first run only
$ npm run dev
~~~

Then open <http://localhost:5173> in your browser. The React app calls the backend at
`http://localhost:8080` (configured by `VITE_API_BASE_URL` in [`frontend/.env`](frontend/.env)),
and the backend already allows the `http://localhost:5173` origin via CORS — so no extra
configuration is needed for local development.

To stop either app, press `Ctrl+C` in its terminal.

> **Ports:** if you change the backend port, update `VITE_API_BASE_URL` in `frontend/.env`.
> If you serve the frontend from a different origin, add it to `app.cors.allowed-origins` in
> the backend's [`application.yml`](src/main/resources/application.yml).

The sections below cover each application in more detail.

---

## Backend (REST API)

### Prerequisites

* **JDK 21** (verify with `java -version`)
* **Apache Maven 3.9+**

No external database is required — SQLite runs in-process.

### Build & run

~~~
$ mvn clean package                 # compile, test, build target/spring-music.jar
$ java -jar target/spring-music.jar # run (listens on http://localhost:8080)
~~~

…or run from source during development:

~~~
$ mvn spring-boot:run
~~~

Run on a different port with `--server.port=8099`.

### REST API

| Method   | Path             | Description                                  |
|----------|------------------|----------------------------------------------|
| `GET`    | `/albums`        | List all albums                              |
| `GET`    | `/albums/{id}`   | Fetch a single album by id                   |
| `PUT`    | `/albums`        | Create an album (a random id is generated)   |
| `POST`   | `/albums`        | Update an existing album                     |
| `DELETE` | `/albums/{id}`   | Delete an album by id                        |
| `GET`    | `/appinfo`       | Active Spring profiles                       |
| `GET`    | `/errors/throw`  | Force an exception (failure-handling demo)   |
| `GET`    | `/errors/kill`   | Force the process to exit (demo only)        |

Spring Boot Actuator health and info endpoints are exposed under `/actuator`
(for example <http://localhost:8080/actuator/health>).

Example — add an album:

~~~
$ curl -X PUT http://localhost:8080/albums \
    -H 'Content-Type: application/json' \
    -d '{"title":"Kind of Blue","artist":"Miles Davis","releaseYear":"1959","genre":"Jazz","trackCount":5}'
~~~

### CORS

The API allows cross-origin requests from the frontend dev server. Configure the allowed
origin(s) via `app.cors.allowed-origins` in
[`application.yml`](src/main/resources/application.yml) (default: `http://localhost:5173`,
the Vite dev server). Comma-separate multiple origins.

### Persistence

The backend uses an **in-memory SQLite** database configured in
[`application.yml`](src/main/resources/application.yml):

~~~
spring:
  datasource:
    url: jdbc:sqlite:file:music?mode=memory&cache=shared
~~~

Because the database lives only in memory, its contents reset on every restart and the
catalog is re-seeded from `albums.json`. To persist to disk instead, use a file URL
(`jdbc:sqlite:music.db`) and set `spring.jpa.hibernate.ddl-auto: update`.

### API testing (Postman / Newman)

A [Postman collection](postman/spring-music.postman_collection.json) covers every endpoint.
Import it into Postman (set the `baseUrl` variable if not on port 8080), or run it headless
with [Newman](https://github.com/postmanlabs/newman):

~~~
$ npx newman run postman/spring-music.postman_collection.json \
    --folder "Health & Info" --folder "Albums" \
    --env-var baseUrl=http://localhost:8080
~~~

The `Albums` folder chains create → read → update → delete. The `Errors (demo)` folder is
destructive (`/errors/kill` stops the app), so run it separately and last.

---

## Frontend (React)

See [`frontend/README.md`](frontend/README.md) for details. Quick start:

~~~
$ cd frontend
$ npm install
$ npm run dev          # Vite dev server on http://localhost:5173
~~~

Make sure the backend is running first. The API base URL is configured via
`VITE_API_BASE_URL` in [`frontend/.env`](frontend/.env) (default `http://localhost:8080`).

---

## Project structure (backend)

~~~
src/main/java/com/itechlearn/music
├── MusicApplication.java                 # Spring Boot entry point
├── config/
│   └── WebConfig.java                    # CORS configuration
├── domain/                               # JPA entity + view models
│   ├── Album.java
│   └── ApplicationInfo.java
├── repositories/
│   ├── AlbumRepositoryPopulator.java     # seeds albums.json on startup
│   └── jpa/JpaAlbumRepository.java
└── web/                                  # REST controllers
    ├── AlbumController.java
    ├── ErrorController.java
    └── InfoController.java

src/main/resources
├── albums.json                           # seed data
└── application.yml                       # SQLite + JPA + CORS configuration
~~~

## Release notes

See [RELEASE_NOTES.md](RELEASE_NOTES.md) for the full list of changes.

## License

See [LICENSE](LICENSE).
