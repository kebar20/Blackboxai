# Next.js Web App Scaffold

This repository contains a Next.js 14 App Router starter configured with TypeScript, Tailwind CSS, ESLint, Prettier, and basic CI/CD.

## Features

- ⚡️ Next.js 14 with the App Router
- 🧪 TypeScript with strict mode and dedicated `pnpm type-check` script
- 🎨 Tailwind CSS with a starter design system
- 🔍 ESLint (`next/core-web-vitals`) and Prettier with Tailwind plugin
- 🪝 Husky + lint-staged pre-commit hook
- ⚙️ GitHub Actions workflow for linting, type-checking, and building
- 🧭 Base layout components (header, footer) and a hero section with placeholder copy

## Requirements

- Node.js 18.19.0 (see [.nvmrc](./.nvmrc))
- [pnpm](https://pnpm.io/) ≥ 8 (the repo uses `pnpm@8.15.8` via the `packageManager` field)

## Getting Started

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Available Scripts

- `pnpm dev` – run the development server
- `pnpm lint` – lint the codebase with ESLint
- `pnpm type-check` – run TypeScript in no-emit mode
- `pnpm build` – create a production build
- `pnpm start` – run the production server after building
- `pnpm format` – format supported files with Prettier

## Environment Variables

Copy `.env.example` to `.env.local` and adjust the values as needed. At minimum, set `NEXT_PUBLIC_SITE_URL` to the fully qualified URL of your deployed site.

```bash
cp .env.example .env.local
```

## Continuous Integration

GitHub Actions runs linting, type-checking, and build checks on every push and pull request via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## Project Structure

```
app/              # App Router routes, layouts, and global styles
components/       # Shared UI components (header, footer, hero)
public/           # Static assets served from the root
```

Feel free to extend the scaffold with your own features and pages.
