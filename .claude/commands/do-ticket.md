---
description: Do one Jira ticket - branch from dev, change code, test, push a new branch
argument-hint: <TICKET-KEY e.g. TEST-1>
---
Do Jira ticket $ARGUMENTS in this repo. Follow CLAUDE.md and REVIEW.md.

1. **Read the ticket.** Use the Atlassian (Jira) tools to get the title, description and acceptance criteria of $ARGUMENTS. Show me a 3-line summary.
   If the ticket is unclear or too big for one PR, stop and ask me. Don't change anything in Jira.

2. **Make the branch.** `git status` must be clean (untracked files are okay). Then:
   `git fetch origin` and `git checkout -b $ARGUMENTS-<short-title> origin/dev`
   (short-title: 3-5 lowercase words with dashes).

3. **Plan.** List the files you will change and the tests you will add. Then do it.

4. **Change the code** and add or update tests.

5. **Check that nothing breaks.** Run `npm test` and `npm run build`. If something fails, fix it and run both again (at most 3 tries).
   If it still fails, stop. Don't commit; show me the error.

6. **Show me the result:** a short summary, the diff (`git diff --stat` and the important parts), and the test and build results.

7. **Commit and push only if tests and build passed:**
   - Stage only the files you changed for this ticket (never `.env*`).
   - Commit message: `$ARGUMENTS: <short summary>`
   - `git push -u origin <branch>`
   - Never push to `dev` or `main`. Never force-push.

8. **Finish:** print the branch name and the GitHub link to open a PR into `dev`
   (build it from `git remote get-url origin`: `https://github.com/<owner>/<repo>/compare/dev...<branch>?expand=1`).
   Don't open the PR and don't change the Jira ticket. I review and open the PR myself.
