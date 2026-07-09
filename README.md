# kenbun-vite-boundaries

A public, immutable external fixture for Kenbun project-detection tests.

## Purpose

An npm workspace with one Vite React app and one non-application library.

## Expected application projection

- apps/spa — Vite application (React)
- packages/library — excluded; library only

## Run

```sh
npm install
npm run dev
```

Generated outputs and dependency directories are intentionally not committed.
