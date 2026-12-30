# CSE343 Lab 10: Docker, Railway and CI/CD

| Folder | What it is |
|---|---|
| `server/` | Express + Mongoose API (continues Lab 9), with Dockerfile and tests |
| `client/` | React frontend for the bonus, with Dockerfile (Caddy serves the build) |
| `compose.yaml` | Runs the API and MongoDB together |
| `../.github/workflows/ci.yml` | Runs the tests and a Docker build on every push to `main` |

Routes: `GET /api/health`, `GET /api/posts`, `POST /api/posts` (`{ "name", "content" }`)

## 1. Dockerize the backend

Install Docker Desktop, start it, then from this folder:

    docker build -t first-time ./server
    docker run -p 5000:5000 first-time

Open http://localhost:5000/api/health. Posts return 503 here because there is no database yet.
Stop it with Ctrl+C before the next step, which uses the same port.

## 2. Add MongoDB with Compose

    docker compose up --build

In a second PowerShell window:

    Invoke-RestMethod http://localhost:5000/api/posts -Method Post -ContentType application/json -Body '{"name":"Test","content":"Hello"}'
    Invoke-RestMethod http://localhost:5000/api/posts

## 3. Environment variables

`server/server.js` reads `PORT` and `MONGO_URI`; `server/app.js` reads `CLIENT_URL`.
`server/.env.example` lists them. Never commit a real `.env`.

## 4. Push to GitHub, then deploy on Railway

This folder is part of the `web-development` repository. Pushing to `main` starts the CI workflow:

    git push

On railway.com:

1. New Project > Deploy from GitHub repo > select the repo.
2. Service > Settings > Root Directory: `/lab10/server`. Rename the service to `backend`.
3. Canvas > + New > Database > MongoDB.
4. backend > Variables: `MONGO_URI` = `${{MongoDB.MONGO_URL}}`, then Deploy.
5. backend > Settings > Networking > Generate Domain.
6. Open `https://<your domain>/api/health`.

## 5. Wait for CI

The workflow runs on the first push. When it is green in the Actions tab, screenshot it.
Then turn on backend > Settings > Wait for CI.

## 6. Break it, then fix it

In `server/app.test.js` change `toBe(200)` to `toBe(500)`, then:

    git commit -am "Break the test on purpose"
    git push

Screenshot the red run and check that Railway skipped the deployment.
Change it back to `toBe(200)`, commit and push again; Railway should deploy.

## Bonus: frontend

1. + New > GitHub Repo > same repo, Root Directory `/lab10/client`.
2. Variables: `VITE_API_URL` = `https://<backend domain>` (no trailing slash). Set it before
   building; if the first build already ran, redeploy.
3. Generate a domain for it.
4. backend > Variables: `CLIENT_URL` = `https://<frontend domain>` (no trailing slash).

Locally: `cd client`, `npm install`, `npm run dev`, then open http://localhost:5173.

## Submit

The Railway URL, one green and one red Actions screenshot.
