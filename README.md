# Mimi’s Bakery

An Angular frontend for a fictional Seattle bakery. The homepage, menu, and order preview use hard-coded sample content. Orders stay in memory and are never sent, saved, or charged.

## Run locally

```sh
pnpm install
pnpm dev
```

- `src/app.ts` is the Angular standalone component and holds the order state.
- `src/app.html` is its template, with Angular `@if` and `@for` blocks.
- `src/menu.ts` is the sample catalog. Edit it to change options or prices.

## Deploy later

Run `pnpm build` and publish the generated `dist/` directory to a static host. The ordering page uses `#order`, so no routing rewrites or server are needed. A real checkout would require a backend and payment integration.
