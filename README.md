# xingyingg DSH plugins

Unified repository for DeepSeek Harness plugins.

## Install

Enable the experimental **Custom plugin indexes** bundle, open **Plugins -> Discover -> Add index source**, and add:

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin@v0.1.1/index.json
```

Then install any listed plugin. Each plugin is a package inside this repository; DSH installs it with the repository URL, a pinned commit, and the plugin directory.

## Plugins

- [pm-question-share](./pm-question-share) — export a pending question as an offline HTML sheet, import the reply, review it, and submit.
- [workspace-jump](./workspace-jump) — a workspace rail beside the sidebar session list that jumps to a workspace group on hover.
- [deepseek-hover-open-session](./deepseek-hover-open-session) — hovering a sidebar session row for about 150 ms opens that session.
- [task-board](./task-board) — turns a session's task list into a board with per-task actions and status tracking.

Requires DSH `^0.3.0-rc.4`. Each package declares its own license; see the package directories.
