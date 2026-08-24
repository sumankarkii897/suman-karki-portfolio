# Suman Karki Portfolio

A Vite + React portfolio with an Express/tRPC backend.

## Local setup

```powershell
pnpm install
Copy-Item .env.example .env
pnpm run dev
```

The app runs at `http://localhost:3000/` by default.

## Environment variables

Keep real credentials in `.env`. Do not commit `.env` to GitHub. The committed `.env.example` lists the variables used by the app.

The portfolio images are stored locally under `client/public/assets/original`, so the public site does not depend on `/manus-storage` credentials for those visuals.

## Verify before pushing

```powershell
pnpm run check
pnpm test
pnpm run build
```

## GitHub push

```powershell
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
