# demo-frontend

Demo React application — consumer of
[ci-platform](https://github.com/anubhavdemoplatform/ci-platform) governance workflows.

Connects to [demo-api](https://github.com/anubhavdemoplatform/demo-api) for data.

## Local Development

```bash
npm install
npm run dev
```

Set the API URL via environment variable (defaults to `http://localhost:8000`):

```bash
VITE_API_URL=http://localhost:8000 npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Governance

This repo uses the `ci-platform` reusable workflows via `.github/workflows/governance.yml`.
Configuration is in `.github/ai-review-config.yml`.
