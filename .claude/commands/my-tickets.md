---
description: List my open Jira tickets
---
Use the Atlassian (Jira) tools to find the tickets assigned to me that are not done:
JQL: `assignee = currentUser() AND statusCategory != Done ORDER BY priority DESC, updated DESC`

Show them as a short table: key, title, status, priority, last updated.
Then tell me which ones look small and clear enough to do first.

Read only: don't change any ticket.
