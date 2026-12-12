# CZEDRICH Airconditioning Services

Informational business website for CZEDRICH Airconditioning Services, built with React and Vite.

## Technology stack

- React 19
- Vite 8
- CSS
- ESLint

The project is a single-page website and does not require a backend or database.

## Project structure

```text
czedrich/
├── public/
│   ├── achievements/
│   ├── partners/
│   └── projects/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   └── assets/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── eslint.config.js
```

### Main source files

- `src/main.jsx` — React entry point.
- `src/App.jsx` — Page sections, business data, navigation, and interactive UI.
- `src/App.css` — Page layout and component styles.
- `src/index.css` — Global document defaults.
- `public/` — Images, logos, achievement media, partner logos, project media, and the company profile PDF.

## Installation

Use Node.js 20.19 or newer, or Node.js 22.12 or newer.

```bash
npm install
```

## Local development

```bash
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
```

The production output is written to `dist/`.

## Preview the production build

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Deployment

The project is configured for Vite deployment on Vercel:

1. Set the build command to `npm run build`.
2. Set the output directory to `dist`.
3. Deploy the `main` branch.
