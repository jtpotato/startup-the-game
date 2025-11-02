# Project Overview

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app). The project uses [React](https://reactjs.org/) and [TypeScript](https://www.typescriptlang.org/). The styling is done using [Tailwind CSS](https://tailwindcss.com/).

Must follow adaptive colour scheme based on user's system preference (light/dark mode), as outlined in globals.css

The main application logic is located in the `app` directory. The `app/page.tsx` file is the main page of the application, and the `app/layout.tsx` file is the main layout. The `app/globals.css` file contains the global styles for the application.

The project also includes configuration files for [ESLint](https://eslint.org/) (`eslint.config.mjs`) and [TypeScript](https://www.typescriptlang.org/) (`tsconfig.json`).

# Building and Running

To get started, install the dependencies:

```bash
bun install
```

Then, to run the development server:

```bash
bun run dev
```

To create a production build:

```bash
bun run build
```

To start the production server:

```bash
bun run start
```

To lint the code:

```bash
bun run lint
```

# Development Conventions

The project uses [ESLint](https://eslint.org/) to enforce code style. The configuration is in the `eslint.config.mjs` file.

The project uses [TypeScript](https://www.typescriptlang.org/) for static typing. The configuration is in the `tsconfig.json` file.

The project uses [Tailwind CSS](https://tailwindcss.com/) for styling. The configuration is in the `tailwind.config.ts` file. The global styles are in the `app/globals.css` file.
