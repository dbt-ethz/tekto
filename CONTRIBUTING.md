# Contributing to tekto

tekto is shared by several people and by the coding agents they work with, and
apps in other repos depend on it. These rules keep that from turning into chaos.
Most of them are enforced by GitHub, so you find out early.

## The workflow

1. **Branch from `main`.** Name it after the change: `feat/markup-export`,
   `fix/nurbs-seam`, `docs/readme-intro`. Nobody pushes to `main` directly, the
   maintainer included (branch protection applies to admins too).
2. **One concrete change per PR.** Unrelated cleanups get their own PR. Small PRs
   get reviewed quickly and rarely conflict.
3. **Open a PR.** The template has a short checklist.
4. **CI must be green.** Every PR runs `npm run lint`, `npm test` and
   `npm run build` on a clean install (`npm ci`). Run the first two locally first.
   A second job runs the browser tests (`npm run test:ui`), which load every
   playground page in Chromium and fail on any console error.
5. **Review.** `.github/CODEOWNERS` requests the right reviewer automatically.
6. **Squash-merge**, then delete the branch.

Keep your branch current with `git pull --rebase origin main` rather than
merge commits.

## Never edit `dist/` in a normal PR

`dist/` is committed so apps can install tekto from GitHub without a build step.
It is rebuilt **only** in release PRs; otherwise every pair of open PRs would
conflict on generated files. CI fails a non-release PR that touches `dist/`.
If you ran `npm run build` by accident: `git checkout origin/main -- dist`.

## Two kinds of test

- **`npm test`** (vitest, `tests/*.test.ts`) — geometry and logic, in Node.
- **`npm run test:ui`** (Playwright, `tests/e2e/*.spec.ts`) — the library in a
  real browser: every playground page must mount a live canvas and log nothing.
  This is what catches renderer breakage that unit tests cannot see, such as a
  three.js API that moved under us. Add a slug to `PAGES` when you add a page.
  First run: `npx playwright install chromium`.

`node tools/check-starter.mjs` (after `npm run build`) checks a third thing, the package: it makes
a project from `starter/` as a new team member would, installs it and looks at every app. The
skill Claude Code gets in such a project is `starter/.claude/skills/tekto/SKILL.md`: when agents
make the same mistake in two apps, the rule goes there.

## The public API is a promise

Everything exported from `src/index.ts` (and `src/react.ts` for `tekto/react`) is
what apps rely on. Deep imports are not allowed.

- **Adding** an export: fine. Update the README's "What's available" list.
- **Renaming, removing or changing the behaviour** of an export is a
  **breaking change**. Mark it **Breaking** in `CHANGELOG.md` with how to migrate,
  and rename every caller in the same PR. No backward-compat aliases: one name
  per concept. Apps pin a version, so they upgrade deliberately and read the
  changelog then — an alias would only postpone that.
  CI checks the part it can see: if an export or a public member is gone from
  `llms-full.txt`, the PR's changelog lines must contain "Breaking"
  (`node tools/check-api.mjs origin/main` runs the same check locally).

### The stable core

The names in [tools/stable-api.json](tools/stable-api.json) (`sketch`, `appShell`, `Mesh`, `Doc`,
`Sheet` …: what most apps are made of) do not break before the date in that file. Code written
on them during the semester still runs at its end, whatever is released in between. For these
names the rule above is turned around: keep the old name or option working, mark it
`@deprecated` with what to use instead, and remove it after the date, in one release. CI refuses
a PR that takes one of them, or one of their public members, away. It cannot see a changed
signature or behaviour, so the reviewer asks: would an app from last month still run?

Everything else may still change between minor versions, with a **Breaking** line.

Every PR that users would notice adds a line under **Unreleased** in
`CHANGELOG.md`.

Changed an export, its JSDoc, or the README's *Start here* block? Run
`node tools/gen-llms.mjs` and commit `llms.txt` / `llms-full.txt` — CI checks they
match the code and that every name *Start here* cites still exists.

## Releases and versions

tekto follows [semantic versioning](https://semver.org). Before 1.0, a breaking
change bumps the **minor** version (0.2 → 0.3), anything else the **patch**.

Releases come every second week at most, so that a team can follow; only a fix for something
broken goes out at once. Between releases `main` collects.

To release (maintainer):

1. Branch `release/vX.Y.Z` from `main`.
2. Bump `version` in `package.json`, move the **Unreleased** notes in
   `CHANGELOG.md` under the new version, run `npm run build` and
   `node tools/gen-llms.mjs` (the files carry the version), and commit `dist/` with them.
   With the playground running, `node tools/doc-shots.mjs` refreshes the documentation's
   screenshots (`docs/public/shots/`) from the playground pages.
3. PR, green CI, squash-merge.
4. Tag the merge commit and push the tag:
   `git tag -a vX.Y.Z -m "tekto vX.Y.Z" && git push origin vX.Y.Z`

## Apps pin a release

Apps in other repos must depend on a release, never on the moving `main`. Two
ways, same effect:

```json
"tekto": "github:dbt-ethz/tekto#v0.4.0"
```

or a **vendored copy** of a release — its `package.json` plus `dist/` checked
into the app under `vendor/tekto`:

```json
"tekto": "file:vendor/tekto"
```

Vendor when the app is installed where a git dependency is fragile: a `github:`
spec forces a build-from-source on install, needs git (and keys) on the machine,
and some npm versions choke on the `#tag` URL. That broke a partner's install of
buchholz-stair once, which is why it vendors and guards against git specs in
`prebuild`. Vercel-deployed apps and anything a partner installs should vendor;
your own dev machine can pin the tag.

Either way, upgrading is a deliberate change in the app: bump the tag or refresh
the vendored copy, read the changelog, run the app. Only the maintainer's local
workspace uses `"file:../tekto"` to develop tekto and an app side by side.

## Working with coding agents

[CLAUDE.md](CLAUDE.md) holds the rules agents follow in this repo. They follow
the same workflow as people: a branch, a PR, green CI and a human review. If an
agent makes the same mistake twice, add a rule to `CLAUDE.md` in its own PR.

## An app needs something tekto does not do

This is how most of tekto came about, and the project that needs it knows best what is right.

1. Solve it in the app first, in a file of its own.
2. **Never patch `node_modules/tekto`, a vendored copy or `dist/`.** It works until the next
   upgrade takes it away, and nobody else gets the fix.
3. Open an issue with the smallest example that shows it, or a PR from a fork. An agent can
   write either in the session where the need came up, while the context is there.
4. When it is released, delete the app's own version.

## Owning an area

An area has one person who decides about it: `bim/`, `fabrication/`, `drawing/`, the curves, the
viewer, Python. They answer its issues, review its PRs first (GitHub asks them, through
`.github/CODEOWNERS`) and say what it should become. The maintainer still merges. Whoever has
built an app on an area is the natural owner: a PR that adds yourself to `CODEOWNERS` is a good
first PR.

## Adding someone to the team

The maintainer adds them as a collaborator (Settings → Collaborators) and, once
they own an area, adds a line for it to `.github/CODEOWNERS`.
