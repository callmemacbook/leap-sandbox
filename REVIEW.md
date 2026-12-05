# REVIEW.md: leap-sandbox

What the reviewer checks on every PR, including PRs made by Claude.

## Must have
- [ ] Solves the Jira ticket; every acceptance criterion is covered
- [ ] Commit messages and the PR title start with the Jira task number (e.g. `TEST-1: ...`)
- [ ] The branch was made from `dev` and the PR goes into `dev`
- [ ] Tests for the change; `npm test` and `npm run build` pass

## Must not have
- [ ] Changes outside what the ticket asks
- [ ] New dependencies without a reason in the ticket
- [ ] New colour values (use the variables in `src/index.css`)
- [ ] `console.log` left in the code, secrets or `.env` files

## Style
- Logic in `src/utils/`, UI in `src/components/`
- CSS Module and test next to each component
