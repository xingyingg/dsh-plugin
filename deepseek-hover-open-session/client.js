/**
 * Browser half of the DeepSeek hover-to-open-session bundle.
 *
 * One invisible entry in the shipped `sidebar.workspaces.session.row.action`
 * list, so the plugin contributes through the slot the host already renders
 * once per session row instead of watching the whole document. The entry
 * renders `display: none` and therefore adds no layout to the row's action
 * strip. While the pointer rests on that row for DWELL_MS, the entry runs
 * `row.click()` — that row's own click handler — so the session opens through
 * the host's normal open path.
 *
 * Arming requires a real `mousemove` on the row. The visible row set is a
 * function of the current session here (group expansion, per-group watermarks,
 * the blank placeholder row, animated insertion and removal), so a row can
 * arrive under a stationary pointer when this plugin opens a session. Events
 * synthesized for such a change do not include `mousemove`, so a still pointer
 * can never arm a second row, and scrolling cannot either. The timer is
 * additionally dropped when the list or the wheel scrolls, the window loses
 * focus, or the page is hidden.
 *
 * Rows the shipped list refuses to open are skipped: the row that is already
 * current (`aria-selected="true"`), archived rows (`aria-description`, whose
 * click is refused with a notice) and rows whose own "…" menu is open. Resting
 * on one of the row's buttons never opens the row, so those controls stay
 * usable, and a mousedown or drag start cancels the wait.
 */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-deepseek-hover-open-session',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const useEffect = React.useEffect
    const useRef = React.useRef

    /** Dwell before a resting pointer opens the row, in milliseconds. */
    const DWELL_MS = 150
    /** Row identities the shipped session row publishes; tried in order. */
    const ROW_SELECTORS = ['[data-row-key^="session:"]', '[role="treeitem"]']
    /** The row's own menu trigger, while its menu is open. */
    const OPEN_MENU = '[data-context-menu-trigger][aria-expanded="true"]'
    /** The entry itself stays invisible and participates in no layout. */
    const ENTRY_STYLE = { display: 'none' }

    /** Every armed row's cancel, so one plugin-level effect can drop all waits. */
    const armed = new Set()

    /**
     * The session row that owns this entry. The slot's own `sessionId` decides
     * which row is ours; the marker selectors are the fallback when the key
     * does not name this Session (or is gone).
     */
    function rowElementOf(anchor, sessionId) {
      const parent = anchor.parentElement
      if (parent === null) return null
      const marked = parent.closest('[data-row-key]')
      if (marked !== null && marked.getAttribute('data-row-key') === 'session:' + sessionId) return marked
      for (let index = 0; index < ROW_SELECTORS.length; index += 1) {
        const row = parent.closest(ROW_SELECTORS[index])
        if (row !== null) return row
      }
      return null
    }

    /**
     * Whether the shipped list would open this row. Archived rows are skipped
     * so hovering them produces no notice; the current row is skipped so the
     * open session is not reopened; a row whose menu is open keeps its menu.
     */
    function openable(row) {
      if (row.isConnected !== true) return false
      if (row.getAttribute('aria-selected') === 'true') return false
      if (row.getAttribute('aria-description') !== null) return false
      if (row.querySelector(OPEN_MENU) !== null) return false
      return true
    }

    /** Whether the pointer is resting on one of the row's own buttons. */
    function onRowButton(target, row) {
      if (target === null || typeof target.closest !== 'function') return false
      const button = target.closest('button')
      return button !== null && row.contains(button)
    }

    /**
     * Arm one row: a pointer that stays on it for DWELL_MS opens it. Returns
     * the disposer that removes every listener and any pending timer.
     */
    function armHoverOpen(row) {
      let timer = 0
      let point = null
      const cancel = () => {
        if (timer !== 0) {
          clearTimeout(timer)
          timer = 0
        }
        point = null
        armed.delete(cancel)
      }
      const onMove = (event) => {
        // The control the pointer is on wins: the row menu and hover actions
        // must be reachable without switching the session first.
        if (onRowButton(event.target, row)) {
          cancel()
          return
        }
        point = { x: event.clientX, y: event.clientY }
        // Moving within the row keeps the running wait.
        if (timer !== 0) return
        if (event.buttons !== 0 || !openable(row)) return
        armed.add(cancel)
        timer = setTimeout(() => {
          timer = 0
          armed.delete(cancel)
          const at = point
          point = null
          // Re-check at fire time: the row may have become current, been
          // archived, unmounted, or moved out from under the pointer.
          if (at === null || !document.hasFocus() || !openable(row)) return
          const under = document.elementFromPoint(at.x, at.y)
          if (under === null || !row.contains(under)) return
          row.click()
        }, DWELL_MS)
      }
      const onOut = (event) => {
        const next = event.relatedTarget
        if (next !== null && typeof next === 'object' && row.contains(next)) return
        cancel()
      }
      row.addEventListener('mousemove', onMove)
      row.addEventListener('mouseout', onOut)
      row.addEventListener('mousedown', cancel)
      row.addEventListener('dragstart', cancel)
      return () => {
        cancel()
        row.removeEventListener('mousemove', onMove)
        row.removeEventListener('mouseout', onOut)
        row.removeEventListener('mousedown', cancel)
        row.removeEventListener('dragstart', cancel)
      }
    }

    /**
     * The slot entry: invisible, mounted for as long as its session row lives,
     * so the listeners and the pending wait disappear with that row.
     */
    function HoverOpenSession({ sessionId }) {
      const anchorRef = useRef(null)
      useEffect(() => {
        const anchor = anchorRef.current
        if (anchor === null) return undefined
        const row = rowElementOf(anchor, sessionId)
        if (row === null) return undefined
        return armHoverOpen(row)
      }, [sessionId])
      return h('span', { ref: anchorRef, style: ENTRY_STYLE, 'aria-hidden': true })
    }

    const plugin = {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action',
          id: 'deepseek-hover-open-session',
          order: 900,
        }, HoverOpenSession))
        // Shared safety net: no wait may survive scrolling, the wheel moving
        // rows under a still pointer, or the window going away.
        ctx.effect(() => {
          const dropAll = () => {
            for (const cancel of armed) cancel()
          }
          document.addEventListener('scroll', dropAll, true)
          document.addEventListener('wheel', dropAll, true)
          document.addEventListener('visibilitychange', dropAll)
          window.addEventListener('blur', dropAll)
          return () => {
            document.removeEventListener('scroll', dropAll, true)
            document.removeEventListener('wheel', dropAll, true)
            document.removeEventListener('visibilitychange', dropAll)
            window.removeEventListener('blur', dropAll)
            dropAll()
          }
        }, 'deepseek-hover-open-session: abandoned waits')
      },
    }
    return plugin
  },
})
