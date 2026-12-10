# KnowIT

KnowIT is a fake-news awareness project organized as two top-level workspaces.

## Workspaces

| Folder | Purpose |
| --- | --- |
| [`Frontend/`](Frontend/README.md) | React + Vite + Material UI app, including the home, news, history, about and premium pages plus themed login/signup flows. |
| [`Backend/`](Backend/README.md) | Reserved workspace for the future KnowIT API and server-side services. |

## Quick start

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL printed by Vite. The site opens on the login page (`#/login`); after
logging in you land on the home page (`#/home`). The home, news (`#/news`), history
(`#/history`), about (`#/about`) and premium (`#/premium`) pages are private, so signed-out
visitors are redirected to login. News article pages live at `#/news/<slug>`. Create an
account at `#/signup`.

## Demo account

```text
Email:    demo@knowit.app
Password: truth123
```

## Deployment

The frontend builds with the `/KnowIT/` base path for GitHub Pages:

```powershell
cd Frontend
.\deploy.ps1
```

## Repository layout

```text
KnowIT/
├── Frontend/   # React app, assets, build and deploy tooling
└── Backend/    # Backend workspace placeholder
```
