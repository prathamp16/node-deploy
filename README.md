# NODE//DEPLOY

A production-minded Node.js + Express application paired with a React + Vite + Tailwind CSS + Framer Motion developer platform UI, multi-stage Docker containerization, GitHub Actions CI/CD, and Google Cloud Compute Engine deployment configuration.

## Project Structure

```text
node-deploy/
├── server.js                    # Express API server & production SPA host
├── package.json                 # Backend dependencies & scripts
├── .env                         # Local runtime variables (gitignored & dockerignored)
├── .env.example                 # Environment variable template
├── Dockerfile                   # Multi-stage Docker build (non-root Alpine runtime)
├── .dockerignore                # Excludes .env, node_modules, .git, and build artifacts
├── .gitignore                   # Excludes .env, node_modules, dist, logs
├── .github/
│   └── workflows/
│       └── deploy.yml           # Build & push to GHCR + SSH deploy to GCP VM
└── frontend/                    # React + Vite + Tailwind CSS v4 + Framer Motion UI
    ├── vite.config.js           # Dev proxy for /, /secret, /health, /api
    ├── index.html
    └── src/
        ├── config/site.js
        ├── hooks/
        └── components/
```

## API Endpoints

| Method | Path | Auth | Behavior |
| ------ | ---- | ---- | -------- |
| `GET` | `/` | Public | Returns `Hello, world!` (`text/plain` or JSON `{ "message": "Hello, world!" }` when `Accept: application/json`), or serves `frontend/dist/index.html` for browser `Accept: text/html` requests |
| `GET` | `/secret` | HTTP Basic Auth | Validates credentials in constant time against `USERNAME` and `PASSWORD`; returns `{ "authenticated": true, "message": "<SECRET_MESSAGE>" }` or `401` |
| `GET` | `/health` | Public | Returns `{ "status": "healthy", "service": "node-deploy", "uptime": ..., "timestamp": "..." }` |
| `GET` | `/api/status` | Public | Returns non-sensitive runtime metadata (`app`, `version`, `environment`, `port`, `nodeVersion`, `uptime`) |

## Local Development

### Prerequisites

- Node.js v20+
- npm v10+
- Docker (for container builds)

### 1. Install Dependencies

```bash
npm install
cd frontend && npm install && cd ..
```

### 2. Configure Environment Variables

Ensure `.env` exists at the project root (copied from `.env.example`):

```env
SECRET_MESSAGE=your_secret_message_here
USERNAME=your_username
PASSWORD=your_password
PORT=3000
NODE_ENV=development
```

Optional frontend configuration (`frontend/.env`):

```env
VITE_GITHUB_URL=https://github.com/<your-username>/node-deploy
```

### 3. Build & Run

**Single-server mode (Express serving API + compiled frontend on port 3000):**

```bash
cd frontend && npm run build && cd ..
npm start
```

**Split hot-reload development mode (Express on 3000 + Vite on 5173):**

```bash
# Terminal 1: Backend API
npm run dev

# Terminal 2: Frontend Dev Server (proxies /, /secret, /health, /api to :3000)
cd frontend && npm run dev
```

## Testing the API via CLI

```bash
# Public endpoint
curl -i http://localhost:3000/

# Protected endpoint (unauthenticated -> 401)
curl -i http://localhost:3000/secret

# Protected endpoint (authenticated -> 200)
curl -i -u "<USERNAME>:<PASSWORD>" http://localhost:3000/secret

# Health check
curl -s http://localhost:3000/health
```

## Docker

`.dockerignore` prevents `.env`, `.env.*`, `.git`, `node_modules`, and `frontend/dist` from entering the Docker build context.

```bash
# Build image
docker build -t node-deploy .

# Run container with runtime secrets
docker run -d \
  --name node-deploy \
  --restart unless-stopped \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  -e SECRET_MESSAGE="your_secret_message" \
  -e USERNAME="your_username" \
  -e PASSWORD="your_password" \
  node-deploy
```

## GitHub Actions & GCP Compute Engine Setup

Pushing to `main` triggers `.github/workflows/deploy.yml`:
1. **Build job** — Logs into GitHub Container Registry (`ghcr.io`), builds the multi-stage Docker image, and pushes `:latest` and `:<commit-sha>`.
2. **Deploy job** — Connects to the GCP Compute Engine VM over SSH, authenticates to `ghcr.io`, pulls `:latest`, replaces the running container with secrets injected at runtime, and verifies `http://127.0.0.1:3000/health`.

### External Configuration Required Before Live Cloud Deployment

1. **GitHub Repository Secrets** (`Settings → Secrets and variables → Actions`):
   - `GCP_HOST` — External IP or domain of the GCP Compute Engine VM
   - `GCP_USERNAME` — SSH username on the VM
   - `GCP_SSH_KEY` — Private SSH key authorized on the VM
   - `APP_USERNAME` — Username for `GET /secret`
   - `APP_PASSWORD` — Password for `GET /secret`
   - `SECRET_MESSAGE` — Secret payload returned by `GET /secret`
2. **GCP Compute Engine VM**:
   - Ubuntu Linux VM with Docker Engine installed and user added to the `docker` group
   - VPC firewall rule allowing inbound TCP traffic on port `3000` (or reverse proxy HTTPS on `80`/`443` via Nginx/Caddy)
3. **Repository Link**:
   - Set `VITE_GITHUB_URL` before building the frontend (or update `frontend/src/config/site.js`) to point to your live GitHub repository URL.
