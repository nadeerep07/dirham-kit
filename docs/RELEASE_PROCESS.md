# Release Process

## Prerequisites
1. Confirm personal npm account access for `dirham-kit`.
2. Configure npm Trusted Publishing (OIDC) linking `nadeerep07/dirham-kit` `.github/workflows/release.yml` (zero long-lived `NPM_TOKEN` secrets stored in GitHub).
3. Protect the `npm-release` GitHub Environment with required reviewer approval.

## Creating a Release
1. Add a changeset via `pnpm changeset`.
2. Run `pnpm version-packages` to bump version and update `CHANGELOG.md`.
3. Verify locally:
   - `pnpm lint`
   - `pnpm typecheck`
   - `pnpm build`
   - `pnpm test`
   - `pnpm docs:build`
   - `pnpm pack:check` and inspect tarball contents.
4. Merge to `main`.
5. Manually trigger the **Release** GitHub Actions workflow (`workflow_dispatch`) with confirmation input `PUBLISH` and approve the `npm-release` deployment gate.
