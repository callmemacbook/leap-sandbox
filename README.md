# leap-sandbox

A small test frontend for trying Claude Code + Jira before using the real LeapLink repos.

## Start

```
npm ci
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Try the Jira flow

1. Create the tickets from `TICKETS.md` in your Jira test project and assign them to yourself.
2. Run `claude` in this folder.
3. `/my-tickets` lists your tickets.
4. `/do-ticket TEST-1` does one ticket: branch from `dev`, code, tests, push.
