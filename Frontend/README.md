# KnowIT Frontend

A playful fake-news awareness app built with React, Vite, and Material UI. KnowIT helps
readers pause and check a story before sharing it.

This is the frontend workspace of the KnowIT repository. Run all commands in this folder.

## Pages

- **Log in (`#/login`)** — the initial page. Email/password form, demo autofill, show/hide
  password, and a forgot-password demo dialog.
- **Home (`#/home`)** — check text, links, images, video, or audio with the friendly demo tools.
  A compact current-news ticker scrolls the curated headlines in a single line, stays compact on
  small screens, and pauses on hover or keyboard focus; the reduced-motion preference disables
  the animation.
- **News (`#/news`)** — browse curated stories with category filters, local search, a featured
  story, and full article pages at `#/news/<slug>`. Summaries are written for KnowIT, and every
  article links to its original report on The Times of India.
- **History (`#/history`)** — browse sample verification checks with search, content-type,
  result and date filters, pagination, a details dialog, and a friendly empty state.
- **About Us (`#/about`)** — the story behind KnowIT, including its mission, vision, workflow,
  multilingual goals, technology stack, feature status, and CTAs back to the fact-check tool.
- **Go Premium (`#/premium`)** — a Free versus Premium preview with plan cards, an honest feature
  comparison, planned-benefit cards, FAQs, and an upgrade-preview dialog. Pricing, subscriptions
  and payments are not live; the page is a frontend demonstration only.
- **Create account (`#/signup`)** — name, email, live password-strength meter, confirmation,
  and friendly terms.

Authentication is a local-only demo. Sessions are saved in `localStorage`, so the profile
menu can greet you after a refresh. Nothing is sent to a server. Opening the site while
signed out starts on the login page, and the home, news, history, about and premium pages are
protected: signed-out visitors are redirected to login. After login or signup you are taken
to the home page.

The history page uses local sample data only (`src/data/verificationHistory.js`). The news
page uses local curated data only (`src/data/newsData.js`), the About Us page uses local
copy and illustrations only (`src/data/aboutContent.js` and `src/assets/about/`), and the Go
Premium page uses local plan copy and an illustration only (`src/data/premiumContent.js` and
`src/assets/premium/`). None of these call an API or connect to a backend, and no payment
details are collected. News source links open the original publisher page in a new tab.

## Demo account

```text
Email:    demo@knowit.app
Password: truth123
```

You can also click **Fill demo** on the login page.

## Tech stack

- React 19
- Vite
- Material UI (MUI) + Emotion
- Oxlint

## Getting started

From the repository root:

```bash
cd Frontend
npm install
npm run dev
```

## Scripts

```bash
npm run dev      # start the Vite dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run Oxlint
```

The production build uses the `/KnowIT/` base path for the GitHub Pages project site.

To publish, run `.\deploy.ps1` from this `Frontend` folder.
