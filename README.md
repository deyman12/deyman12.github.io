# G12 — deyman12

Personal portfolio for **deyman12**, hosted at [deyman12.github.io](https://deyman12.github.io).

They man, can be one, can be two.

## What it is

A single-page static site: hero, about, selected work, and a lab section.
Four colors only — black, grey, white, cyan. Japanese characters are used
as identity accents (十二, デイマン, section labels). No personal
information anywhere: no real name, education, or work history.

The showcase lists original deyman12 projects only — never forks or
contributions to other people's repositories.

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Motion (animation)
- Lenis (smooth scrolling)
- lucide-react (icons)

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and deploys `dist/` to GitHub Pages. This is a user site repository
(`deyman12.github.io`), so it serves from the root of `main`.
