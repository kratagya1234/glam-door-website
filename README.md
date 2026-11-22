# Glam Door UAE — Marketing Website

Enterprise marketing site for **Glam Door**, the UAE salon & wellness platform.

## Stack

- **Client:** React (Vite), React Router, Framer Motion  
- **Server:** Node.js, Express, Mongoose  
- **Database:** MongoDB Atlas (local file fallback if Mongo is offline)

## Project layout

```
glam-door-website/
  client/                 # React frontend
  server/                 # Express API (+ serves client in production)
  .github/workflows/      # CI + Deploy pipelines
  render.yaml             # Render Blueprint
  Dockerfile
```

## Local setup

```bash
npm run install:all
copy server\.env.example server\.env
npm run dev
```

- Site: http://localhost:5173  
- API: http://localhost:5055/api/health  

## Production behaviour

With `NODE_ENV=production`, Express serves `client/dist` and the `/api/*` routes from one service.

```bash
npm run install:all
npm run build
set NODE_ENV=production
npm start
```

## GitHub CI/CD

Workflows in `.github/workflows/`:

| Workflow | Trigger | What it does |
|----------|---------|--------------|
| `ci.yml` | PR + push to `main` | Install, build, verify bundle |
| `deploy.yml` | Push to `main` / manual | Build, then trigger Render deploy hook |

### Deploy on Render (recommended)

1. Push this repo to GitHub (already set up for `kratagya1234` when published).
2. Go to [Render](https://render.com) → **New** → **Blueprint** → select this repository (`render.yaml`).
3. Set environment variables:
   - `NODE_ENV=production`
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `CLIENT_ORIGIN` = your Render URL (e.g. `https://glam-door-website.onrender.com`)
4. (Optional) Render → Service → **Settings** → **Deploy Hook** → copy URL  
   Add GitHub secret: **Settings → Secrets → Actions → `RENDER_DEPLOY_HOOK`**

Render also auto-deploys on every push to `main` when the service is linked to the repo.

### Docker

```bash
docker build -t glam-door .
docker run -p 5055:5055 -e NODE_ENV=production -e MONGODB_URI="your-uri" glam-door
```

## API

- `GET  /api/health`
- `POST /api/leads`
- `POST /api/contact`
