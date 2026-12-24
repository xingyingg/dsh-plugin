# Task board

Turns the task list an agent wrote in any session into a board page with one
card per task, and lets you act on each task from there.

## What it does

- **Import a session's task list.** Paste a session id (for example
  `session-00000000-0000-0000-0000-000000000000`), or pick one from the recent
  sessions the form lists. Choose what counts as a task:
  - **Agent's plan (todo_write)** — the execution plan the agent kept while it
    worked, with its own `pending` / `in progress` / `completed` states. Exact,
    and no picking step.
  - **To-dos in the final reply** — the work the agent's answer says is still
    outstanding. It reads the final message and offers candidates.
  - **Both.**
  The board reads the session's own log over the existing access-controlled
  session Remote, so the text is the agent's own, never a reconstruction.
- **Reply-sourced imports stop at a candidate list.** The reply is prose, so the
  parse is a guess: the board shows what it found, grouped by the reply's own
  headings with the original labels (`A1`, `①`, …) and the row's detail, and
  creates cards only for the candidates you tick.
- **Every card keeps where it came from.** A reply-sourced card carries the
  label the agent used (`A1`, `①`), the original heading it was filed under,
  and a level chip. The level is the agent's own word whenever the reply
  supplies one (a table column headed 等级 / 级别 / 优先级 / priority / severity);
  otherwise it is inferred from the heading's own phrase —
  「完全没做的」→ 未实现, 「口径不一致」→ 口径不一致, 「需要先处理的」→ 待处理.
  The inference only reads the heading's leading phrase, so a heading such as
  「需要先处理的（不属于"没做"…）」 is not misread as 未实现.
- **The board mirrors the reply's structure.** Cards are grouped under the
  heading they came from, and with more than one group the header offers a
  level filter.
- **One card per task** with its status, plus buttons:
  - **Start in a new conversation** — prepares a new session in the board's
    workspace and puts that task's prompt in its draft. It does not send it;
    you confirm in the composer.
  - **Open that session**, **Unlink**, and a manual status control
    (pending / in progress / completed / failed).
- **Completion prompt.** Once the dispatched session actually runs and its turn
  ends, the board shows a prompt — in the board itself and as a frame-wide
  notice when the board is closed — asking whether to mark that task
  completed, in progress, failed, or ignored.

## Where to find it

- A workspace row's **...** menu gains a **Task board** item. Opening it scopes
  the page to that workspace, so each board stays with the workspace it was
  created in.
- The left sidebar's panel list gains a **Task board** row that opens the same
  page. Use the scope selector to switch between all workspaces and one
  workspace.
- **Mod+Alt+T** on Desktop, **Mod+Shift+T** on Web (Mod is Command on macOS and
  Control on Windows). It is an ordinary shortcut command, so it appears in
  Settings → Shortcuts with this name and can be rebound or cleared there;
  Linux Web leaves it unbound, as that platform accepts editable bindings only
  on the three combinations it allows. A profile without the shortcuts service
  simply keeps the menu and panel-list entries.

## Boards

A board belongs to the workspace it was created in (taken from the source
session when you do not pick one) and to one source session. One workspace can
hold several boards, so several sessions' task lists can be tracked side by
side. A board stores only your own state — the status overrides and the link to
each dispatched session; the tasks themselves are always re-read from the
source session.

Each task's identity is derived from its own text, not from its position in the
list, so a status you set survives the agent rewriting that list — including
when it moves the task to `completed` and writes a new snapshot. Rewording a
task's text gives it a new identity, and its previous override no longer
applies.

Each board row in the list carries a **Clear tasks** button, so one import's
tasks can be emptied in a single click without opening the board. What it
clears is this board's own side — the list it holds, the status marks and the
dispatch links — because the task text itself lives in the source session's log
and is never deleted. The board, its source session, and the candidates you
picked all stay, so **Read again** brings the same list back (the marks do not
return). The notice offers **Undo**, which restores the marks and the list.

## Limits

- **Board state lives in this browser.** Overrides and dispatch links are kept
  in browser storage, the same way the right sidebar keeps its layout. They
  survive a reload but are not shared between browsers, devices, or peers, and
  clearing site data removes them. Two windows at the same origin each keep
  their own live copy, so a board created in one appears in the other only
  after a reload.
- **A dispatched session is matched, not minted.** `uiWorkspace.startSession`
  does not return the session it opens, so the board identifies it as whichever
  session your main view retains right after the dispatch, or as the blank it
  may legitimately reuse. When neither can be confirmed within about six
  seconds the card says so and keeps the task — and its status prompt — unlinked,
  rather than pointing the task at a session you were already reading.
- **The reply source is a heuristic over prose.** It recognises labelled table
  rows (`A1`, `A2`, …), checkbox items, bullets under a heading that reads as
  unfinished work, and a trailing "pick one of these" sentence built from
  circled numbers. It misses items in unusually shaped replies and can offer
  items you do not want — which is why it never creates cards on its own. Every
  candidate is text the agent already wrote; nothing is invented or summarised.
  A bounded backwards scan that ran out of history is reported as such rather
  than as "no tasks".
- **Every board remembers its source.** `Read again` re-runs the same source, so
  a plan board follows the agent's latest plan and a reply board follows the
  latest reply, keeping only the candidates you picked. Reworded candidates drop
  out, since a task's identity is its text.
- **Reading respects Session access.** The board reads through the same
  access-controlled session Remote the conversation uses, so it can go no
  further than your peer is allowed to.
- **Text-only statuses are suggestions.** Nothing forces an agent to finish the
  work a card describes; the prompt asks you to judge, and only you change a
  task's status.
