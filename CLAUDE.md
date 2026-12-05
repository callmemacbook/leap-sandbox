# CLAUDE.md: leap-sandbox

Instructions for Claude Code working in this repo. This is a small test frontend that works like LeapLink-FE, used to try the Jira -> Claude Code -> branch flow.

## What this repo is
A small React app: a rent calculator and a payment list.
React 18 + Vite 7, CSS Modules, Vitest + React Testing Library.

## Branches
- `dev`: the working branch. Start every branch from `dev`; PRs go into `dev`.
- `main`: production. Never commit or push to it directly.

## Commits and PRs
- Every commit message starts with the Jira task number, then a colon and a short summary: `TEST-1: Add late fee calculation`.
- One task per branch, with the task number in the name: `TEST-1-late-fee`.
- The PR title starts with the same task number. PRs go into `dev`.
- No commits without a task number. If there is no task, ask for one first.

## Commands
- Install: `npm ci` (Node 20+, npm only)
- Run locally: `npm run dev` (port 5173)
- Test: `npm test`
- Build: `npm run build`
- Before a push: `npm test` and `npm run build` must pass.

## Structure
- `src/App.jsx`: the page
- `src/components/<Name>/`: one folder per component: `Name.jsx`, `Name.module.css`, `Name.test.jsx`
- `src/utils/`: small pure functions with a test file next to each (`price.js` + `price.test.js`)
- `src/index.css`: colour variables (`--color-primary`, ...)

## Conventions
- Functional components with hooks, ES modules, `.jsx` for components, default export for components, named exports for utils.
- 2-space indent, single quotes, semicolons.
- Styling: a CSS Module next to the component, using the colour variables in `src/index.css`. No new colour values.
- Logic goes in `src/utils/`, not inside components.
- Show errors to the user with an element that has `role="alert"`.
- Money is always shown with `formatMoney()`.
- Keep user-facing text short and in sentence case.

## Tests
- Vitest + React Testing Library + user-event; setup in `src/test/setup.js`.
- The test file sits next to the file it tests.
- Find elements by label, role or text (like a user), not by class names.
- Every behaviour change gets a test. Bug fixes get a test that fails without the fix.

## Security rules
- Never commit `.env` files or secrets. Never log personal data.

## Do not change
- `package.json` dependencies, unless the ticket asks for it
- `vite.config.js`, unless the ticket asks for it

## Definition of done
- Acceptance criteria covered by tests
- `npm test` and `npm run build` pass
- Only the files the ticket needs are changed
