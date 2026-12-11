# Contributing to Dirham Kit

Thank you for contributing to `dirham-kit`!

## Development Setup

```bash
pnpm install
pnpm build
pnpm test
pnpm lint
pnpm typecheck
```

## Guidelines
- Keep `dirham-kit` core free of React or browser-only dependencies.
- Never modify JavaScript built-in prototypes (`Number.prototype`, `String.prototype`).
- Never silently coerce invalid currency inputs into `0`.
- Add Vitest unit/component tests for all new features and bug fixes.
- Run `pnpm changeset` for user-facing changes.
