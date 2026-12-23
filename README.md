# ConstructOS Design System

Documentation site for the ConstructOS design tokens, foundations and React components.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # type-check + production build
npm run lint
```

## Adding a component page

1. Copy the component from `constructos-fe` into `src/components/ui` or `shared`, unchanged.
2. Add it to `src/config/navigation.ts`.
3. Add examples to `src/examples/<slug>/` (default export).
4. Add `src/content/components/<slug>.mdx`.

`src/styles/tokens.css` is the `@theme` block of `constructos-fe/src/index.css`.
