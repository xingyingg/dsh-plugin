/**
 * Host half of the task-board bundle.
 *
 * The board is a browser-side capability: it reads a Session's own `todo/write`
 * history through the existing generated `remote.session` namespace, and it
 * dispatches each task into a new conversation through `ctx.uiWorkspace`. The
 * Host therefore contributes no service of its own; this row exists so the
 * bundle has an entry and so its display metadata is discoverable.
 */
export function apply() {}
