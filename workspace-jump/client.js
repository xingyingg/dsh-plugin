/**
 * Client half of the workspace jump rail.
 *
 * A narrow fixed rail docked at the left edge of the sidebar's session list,
 * one tile per registered Workspace, in list order. Tile heights follow each
 * Workspace's session count (capped, and always fitting the rail), so every
 * Workspace stays visible at once and the rail never scrolls itself. Hovering
 * a tile names the Workspace; clicking it reveals that group in the shipped
 * list — collapsed ancestors in Workspace Tree grouping are expanded, the
 * group is expanded, the group header scrolls to the top of the active list
 * scroller, and a short highlight marks the row.
 *
 * Data comes from the global `useWorkspaces` / `useSessions` standard hooks.
 * The rail is a `shell.overlay` entry that renders through the frame's
 * document portal (the seat shipped modals and notices use), so it is not
 * subject to the overlay layer's click-through, and it is positioned from the
 * shipped list area (`[data-sidebar-list-area]`). The jump addresses the list
 * through that marker, the group row key
 * `data-row-key="workspace:<workspaceId>"`, and `[data-sidebar-scrollport]`,
 * because no slot exposes "reveal this group".
 */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-workspace-jump',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const useRef = React.useRef
    const useState = React.useState
    const useEffect = React.useEffect
    const NS = 'workspaceJump'

    const zh = {
      'rail.aria': '工作区跳转条',
      'rail.hint': '鼠标停在左侧色块上，即刻跳到侧栏里对应的分组',
      'rail.miss': '没能跳到这个工作区分组：可能列表未按工作区分组、侧栏搜索没清空，或需要先展开上层分组',
      'rail.offset': '轨道位置异常：实际落在 {x},{y}，{width}×{height}（预期 {left},{top}）',
      'tile.aria': '跳到工作区 {name}',
      'tile.ariaEmpty': '跳到工作区 {name}（暂无会话）',
    }
    const en = {
      'rail.aria': 'Workspace jump rail',
      'rail.hint': 'Rest the pointer on a block to jump straight to that workspace group',
      'rail.miss': 'Could not jump to that workspace group: the list may not be grouped by workspace, the sidebar search may still be active, or an outer group needs expanding first',
      'rail.offset': 'Rail is misplaced: rendered at {x},{y}, {width}×{height} (expected {left},{top})',
      'tile.aria': 'Jump to workspace {name}',
      'tile.ariaEmpty': 'Jump to workspace {name} (no sessions)',
    }

    // Every layout- and input-critical declaration is inline on the elements
    // themselves: the rail, its blocks and its cards must be positioned and
    // receive pointer input even when the host does not apply this entry's
    // stylesheet. The stylesheet carries only the optional transitions.
    const RAIL_WIDTH = 24
    const RAIL_INSET = 4
    const RAIL_BORDER = 1
    const HOVER_MS = 160
    const RETRY_MS = 160
    const WEIGHT_CAP = 5
    const MIN_TILE = 8
    const HIGHLIGHT_MS = 1200
    const STATUS_MS = 2800
    const STEP_MS = 140
    const MAX_EXPANSIONS = 8
    const MAX_LABEL_DEPTH = 3
    const POLL_MS = 250
    const RAIL_GUTTER = 28
    const CSS = `
.dsh-wj-tile { transition: background-color 120ms ease; }
/* Give the rail its own gutter: the workspace toolbar and the session list move
   right by the rail width, so nothing sits under the blocks. This is the one
   shipped layout this plugin adjusts, through the list's published markers. */
[data-sidebar-workspace-header],
[data-sidebar-list-area] {
  padding-left: ${RAIL_GUTTER}px !important;
}
@media (prefers-reduced-motion: reduce) {
  .dsh-wj-tile { transition: none; }
}
`

    const ROOT_STYLE = {
      position: 'fixed',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      zIndex: 60,
      pointerEvents: 'none',
    }
    const RAIL_BASE_STYLE = {
      position: 'absolute',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      overflow: 'hidden',
      borderWidth: `${RAIL_BORDER}px`,
      borderStyle: 'solid',
      borderColor: 'var(--dsw-alias-border-l1)',
      borderRadius: '6px',
      pointerEvents: 'auto',
    }
    const TILE_BASE_STYLE = {
      flexGrow: 0,
      flexShrink: 0,
      width: '100%',
      boxSizing: 'border-box',
      margin: 0,
      padding: 0,
      borderWidth: 0,
      borderRadius: 0,
      background: 'var(--dsw-alias-bg-layer-1)',
      cursor: 'pointer',
      pointerEvents: 'auto',
      font: 'inherit',
    }
    const CARD_STYLE = {
      position: 'absolute',
      boxSizing: 'border-box',
      margin: 0,
      padding: '4px 8px',
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: 'var(--dsw-alias-border-l1)',
      borderRadius: '6px',
      background: 'var(--dsw-alias-bg-overlay)',
      color: 'var(--dsw-alias-label-primary)',
      fontSize: '12px',
      lineHeight: '16px',
      pointerEvents: 'none',
    }
    const LIVE_STYLE = {
      position: 'absolute',
      left: '-9999px',
      top: 0,
      width: 0,
      height: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
    }

    /**
     * Tile palette: ancient Chinese colours (胭脂 / 赭石 / 秋香 / 竹青 / 黛青 /
     * 群青 / 绛紫 / 青碧), assigned by position in the list. A deliberate
     * literal palette for the requested look; the light scheme uses the deeper
     * tones, the dark scheme the lighter ones, and borders, text and states
     * stay on theme tokens.
     */
    const ANCIENT_LIGHT = [
      '#9d2933',
      '#b05a3c',
      '#a68b5b',
      '#789262',
      '#4a5866',
      '#4c6a92',
      '#8c4351',
      '#5c7e8f',
    ]
    const ANCIENT_DARK = [
      '#c96a72',
      '#cf8f6b',
      '#c8b078',
      '#9ab884',
      '#8b98a6',
      '#7c9cc8',
      '#b5798c',
      '#8fb0bd',
    ]
    const TILE_ALPHA = 55
    const TILE_ALPHA_EMPTY = 26

    /** The group row marker the shipped list sets on every Workspace header. */
    function rowKeyOf(workspaceId) {
      return 'workspace:' + workspaceId
    }

    /** Last path segment; the tile fallback when a Workspace carries no title. */
    function baseName(path) {
      const trimmed = String(path).replace(/[\\/]+$/, '')
      const parts = trimmed.split(/[\\/]/)
      return parts[parts.length - 1] === '' ? trimmed : parts[parts.length - 1]
    }

    function normalizedPath(path) {
      return String(path).replace(/\\/g, '/').replace(/\/+$/, '')
    }

    function pathSegments(path) {
      return normalizedPath(path).split('/').filter(part => part !== '')
    }

    function isUnder(childPath, parentPath) {
      const child = normalizedPath(childPath)
      const parent = normalizedPath(parentPath)
      if (parent === '' || child === parent) return false
      return child.indexOf(parent + '/') === 0
    }

    function labelOf(item) {
      const title = item.title === undefined || item.title === null ? '' : String(item.title).trim()
      return title === '' ? baseName(item.path) : title
    }

    /**
     * Tile labels. Workspaces whose label repeats are extended with their
     * trailing path segments until the labels differ, so two "proj" entries in
     * different folders stay apart.
     */
    function itemLabels(items) {
      const labels = items.map(labelOf)
      const segments = items.map(item => pathSegments(item.path))
      const candidate = extra => labels.map((label, index) => {
        const parts = segments[index]
        const tail = parts.slice(Math.max(0, parts.length - extra))
        const prefix = tail.slice(0, Math.max(0, tail.length - 1)).join('/')
        return prefix === '' ? label : prefix + '/' + label
      })
      for (let extra = 1; extra <= MAX_LABEL_DEPTH; extra += 1) {
        const values = candidate(extra)
        const counts = {}
        for (let index = 0; index < values.length; index += 1) {
          counts[values[index]] = (counts[values[index]] === undefined ? 0 : counts[values[index]]) + 1
        }
        if (values.every(value => counts[value] === 1)) return values
      }
      return candidate(MAX_LABEL_DEPTH + 1)
    }

    /**
     * The box the rail is docked to, or null while the rail must stay hidden:
     * sidebar collapsed (56px rail), the frame in drawer mode (the drawer mask
     * sits above the overlay layer and would swallow the clicks), or a viewport
     * too small to hold the rail. A list body that renders no Workspace group
     * rows keeps the rail on screen so its gutter never moves; pressing a block
     * there marks it as not reachable instead of failing silently.
     */
    function listAreaBox() {
      if (document.querySelector('[data-sidebar-drawer]') !== null) return null
      if (document.querySelector('[data-sidebar-collapsed]') !== null) return null
      const area = document.querySelector('[data-sidebar-list-area]')
      if (area === null) return null
      const rect = area.getBoundingClientRect()
      if (rect.width < 160 || rect.height < 80) return null
      return {
        left: rect.left,
        top: rect.top + RAIL_INSET,
        height: rect.height - RAIL_INSET * 2,
        right: rect.right,
      }
    }

    function sameBox(left, right) {
      if (left === null || right === null) return left === right
      return left.left === right.left && left.top === right.top
        && left.height === right.height && left.right === right.right
    }

    /**
     * Explicit segment heights: weighted by session count, capped, and always
     * summing to the rail's content height, so the blocks form one continuous
     * ribbon instead of separate tiles.
     */
    function tileLayout(counts, height) {
      const count = counts.length
      const usable = Math.max(count, height)
      const weights = counts.map(value => Math.min(value, WEIGHT_CAP))
      const weighted = weights.some(value => value > 0)
      const total = weighted ? weights.reduce((sum, value) => sum + value, 0) : count
      const floorHeight = Math.max(1, Math.min(MIN_TILE, Math.floor(usable / count)))
      const spare = usable - floorHeight * count
      const heights = counts.map((value, index) => floorHeight
        + Math.floor(spare * (weighted ? weights[index] : 1) / total))
      let remainder = usable - heights.reduce((sum, value) => sum + value, 0)
      for (let index = 0; index < heights.length && remainder > 0; index += 1) {
        heights[index] += 1
        remainder -= 1
      }
      return heights
    }

    function findRow(area, workspaceId) {
      if (area === null) return null
      const key = rowKeyOf(workspaceId)
      const rows = area.querySelectorAll('[data-row-key]')
      for (let index = 0; index < rows.length; index += 1) {
        if (rows[index].getAttribute('data-row-key') === key) return rows[index]
      }
      return null
    }

    /** Whether the list currently renders any Workspace group row at all. */
    function hasWorkspaceRows(area) {
      if (area === null) return false
      return area.querySelector('[data-row-key^="workspace:"]') !== null
    }

    function wait(ms) {
      return new Promise(resolve => { setTimeout(resolve, ms) })
    }

    /** Registered ancestors of one Workspace path, deepest first. */
    function ancestorsOf(path, items) {
      const result = []
      for (let index = 0; index < items.length; index += 1) {
        if (isUnder(path, items[index].path)) result.push(items[index])
      }
      result.sort((left, right) => normalizedPath(right.path).length - normalizedPath(left.path).length)
      return result
    }

    /** The deepest collapsed ancestor row of the target path, or null. */
    function collapsedAncestor(area, path, items) {
      const ancestors = ancestorsOf(path, items)
      for (let index = 0; index < ancestors.length; index += 1) {
        const row = findRow(area, ancestors[index].workspaceId)
        if (row !== null && row.getAttribute('aria-expanded') === 'false') return row
      }
      return null
    }

    /** Expand a group header that is still folded, then re-query it. */
    async function settleRow(area, workspaceId, row) {
      if (row.getAttribute('aria-expanded') !== 'false') return row
      row.click()
      await wait(STEP_MS)
      return findRow(area, workspaceId) || row
    }

    /** Fold the ancestors this jump expanded, so a failed jump leaves no trace. */
    function restoreAncestors(expanded) {
      for (let index = expanded.length - 1; index >= 0; index -= 1) {
        const row = expanded[index]
        if (row.isConnected && row.getAttribute('aria-expanded') === 'true') row.click()
      }
    }

    /**
     * Locate the group header row of one Workspace, expanding the collapsed
     * ancestors that hide it. Returns null without touching anything when the
     * list body is not a Workspace-grouped session tree.
     */
    async function locateRow(area, workspaceId, path, items, expanded) {
      if (findRow(area, workspaceId) === null && !hasWorkspaceRows(area)) {
        // A grouping switch or a sidebar expansion may not have rendered yet.
        await wait(STEP_MS * 2)
        if (findRow(area, workspaceId) === null && !hasWorkspaceRows(area)) return null
      }
      for (let attempt = 0; attempt < MAX_EXPANSIONS; attempt += 1) {
        const row = findRow(area, workspaceId)
        if (row !== null) return row
        const ancestor = collapsedAncestor(area, path, items)
        if (ancestor === null) return null
        ancestor.click()
        expanded.push(ancestor)
        await wait(STEP_MS)
      }
      return findRow(area, workspaceId)
    }

    function prefersReducedMotion() {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }

    /** A box that actually scrolls right now; a clipped (`overflow: hidden`) list area does not. */
    function isScrollable(element) {
      if (element === null) return false
      const overflowY = getComputedStyle(element).overflowY
      if (overflowY !== 'auto' && overflowY !== 'scroll') return false
      return element.scrollHeight - element.clientHeight > 1
    }

    /** Put the row at the top of the scroller that currently owns the list. */
    function scrollRowToTop(row) {
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
      const candidates = [
        document.querySelector('[data-sidebar-list-area]'),
        document.querySelector('[data-sidebar-scrollport]'),
      ]
      for (let index = 0; index < candidates.length; index += 1) {
        const scroller = candidates[index]
        if (!isScrollable(scroller)) continue
        const offset = row.getBoundingClientRect().top - scroller.getBoundingClientRect().top
        scroller.scrollTo({ top: Math.max(0, scroller.scrollTop + offset - 4), behavior })
        return
      }
    }

    /** One transient highlight of the revealed row; skipped under reduced motion. */
    function highlightRow(row) {
      if (prefersReducedMotion() || typeof row.animate !== 'function') return
      const root = getComputedStyle(document.documentElement)
      const surface = root.getPropertyValue('--dsw-alias-bg-layer-2').trim()
      const ring = root.getPropertyValue('--dsw-alias-brand-primary').trim()
      if (surface === '' && ring === '') return
      const first = {}
      const last = {}
      if (surface !== '') {
        first.backgroundColor = surface
        last.backgroundColor = 'transparent'
      }
      if (ring !== '') {
        first.boxShadow = 'inset 0 0 0 2px ' + ring
        last.boxShadow = 'inset 0 0 0 2px transparent'
      }
      row.animate([first, last], { duration: HIGHLIGHT_MS, easing: 'ease-out' })
    }

    async function jumpToWorkspace(item, items) {
      const area = document.querySelector('[data-sidebar-list-area]')
      if (area === null) return false
      const expanded = []
      const row = await locateRow(area, item.workspaceId, item.path, items, expanded)
      if (row === null) {
        restoreAncestors(expanded)
        return false
      }
      const settled = await settleRow(area, item.workspaceId, row)
      scrollRowToTop(settled)
      highlightRow(settled)
      return true
    }

    const EMPTY_ITEMS = []

    function WorkspaceJumpRail(props) {
      const useWorkspaces = props.useWorkspaces
      const useSessions = props.useSessions
      const useDocumentPortal = props.useDocumentPortal
      const useTheme = props.useTheme
      const t = props.t
      // The standard kit is fixed for this registration's lifetime, so this
      // guard never changes the Hook order within one mount.
      if (typeof useWorkspaces !== 'function' || typeof t !== 'function') return null

      // A frame overlay entry inherits the overlay layer's click-through and
      // its stacking; the document portal is the seat shipped modals and
      // notices use, and it keeps the rail above every column.
      const DocumentPortal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
      const railRef = useRef(null)
      const dwell = useRef(0)
      const busy = useRef(false)
      const [rail, setRail] = useState(null)
      const [hovered, setHovered] = useState(null)
      const [focused, setFocused] = useState(null)
      const [status, setStatus] = useState(null)
      const [offset, setOffset] = useState(null)
      const items = useWorkspaces(state => state.items) || EMPTY_ITEMS
      const currentSessionId = typeof useSessions === 'function'
        ? useSessions(state => {
            for (let index = 0; index < state.ids.length; index += 1) {
              const summary = state.byId[state.ids[index]]
              const retained = summary === undefined ? 0 : (summary.retainedBy === undefined
                ? 0
                : (summary.retainedBy.mainView === undefined ? 0 : summary.retainedBy.mainView))
              if (retained > 0) return state.ids[index]
            }
            return null
          })
        : null
      const currentWorkspaceId = useWorkspaces(state => {
        if (currentSessionId === null) return null
        for (let index = 0; index < state.items.length; index += 1) {
          if (state.items[index].sessionIds.indexOf(currentSessionId) >= 0) return state.items[index].workspaceId
        }
        return null
      })
      const colorScheme = typeof useTheme === 'function'
        ? useTheme(state => state.active.colorScheme)
        : 'light'
      const itemCount = items.length

      // Follow the shipped list's box. Resize alone is not enough: the sidebar
      // also slides (drawer animation) and the outer viewport scrolls the
      // region without changing the list area's size.
      useEffect(() => {
        let frame = 0
        const measure = () => {
          frame = 0
          const box = listAreaBox()
          setRail(previous => (sameBox(previous, box) ? previous : box))
          // Self-check: the rail must land on the measured box. A foreign
          // containing block (transform, contain) would move it, and a moved
          // rail is unusable, so the difference is reported rather than failing
          // silently.
          const element = railRef.current
          if (element === null || box === null) {
            setOffset(previous => (previous === null ? previous : null))
            return
          }
          const rect = element.getBoundingClientRect()
          const found = Math.abs(rect.left - box.left) <= 1 && Math.abs(rect.top - box.top) <= 1
            && Math.abs(rect.width - RAIL_WIDTH) <= 1 && Math.abs(rect.height - box.height) <= 1
          const next = found ? null : {
            x: Math.round(rect.left), y: Math.round(rect.top),
            width: Math.round(rect.width), height: Math.round(rect.height),
            left: Math.round(box.left), top: Math.round(box.top),
          }
          setOffset(previous => {
            if (previous === null || next === null) return previous === next ? previous : next
            return previous.x === next.x && previous.y === next.y && previous.width === next.width
              && previous.height === next.height && previous.left === next.left && previous.top === next.top
              ? previous : next
          })
        }
        const schedule = () => { if (frame === 0) frame = requestAnimationFrame(measure) }
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null
        const area = document.querySelector('[data-sidebar-list-area]')
        if (observer !== null && area !== null) observer.observe(area)
        window.addEventListener('resize', schedule)
        document.addEventListener('scroll', schedule, true)
        const interval = setInterval(schedule, POLL_MS)
        measure()
        return () => {
          window.removeEventListener('resize', schedule)
          document.removeEventListener('scroll', schedule, true)
          clearInterval(interval)
          if (observer !== null) observer.disconnect()
          if (frame !== 0) cancelAnimationFrame(frame)
        }
      }, [itemCount])

      useEffect(() => {
        if (status === null) return undefined
        const handle = setTimeout(() => { setStatus(null) }, STATUS_MS)
        return () => { clearTimeout(handle) }
      }, [status])

      // The pending hover jump must not outlive the component.
      useEffect(() => () => {
        if (dwell.current !== 0) clearTimeout(dwell.current)
      }, [])

      if (rail === null || items.length === 0) return null

      const labels = itemLabels(items)
      const counts = items.map(item => item.sessionIds.length)
      const heights = tileLayout(counts, rail.height - RAIL_BORDER * 2)
      const stopDwell = () => {
        if (dwell.current !== 0) {
          clearTimeout(dwell.current)
          dwell.current = 0
        }
      }
      // Hovering a block jumps without a click, after a short dwell so that a
      // pointer simply crossing the rail does not thrash the list.
      const runJump = (item, index, retry) => {
        if (busy.current) {
          if (retry) {
            stopDwell()
            dwell.current = setTimeout(() => { dwell.current = 0; runJump(item, index, false) }, RETRY_MS)
          }
          return
        }
        stopDwell()
        busy.current = true
        void jumpToWorkspace(item, items).then((found) => {
          busy.current = false
          // Success is visible in the list itself; only a jump that could not
          // land is marked, on the block that was under the pointer.
          setStatus(found ? null : { index })
        })
      }
      const onEnter = (index) => () => {
        setStatus(null)
        setHovered(index)
        stopDwell()
        const item = items[index]
        dwell.current = setTimeout(() => { dwell.current = 0; runJump(item, index, true) }, HOVER_MS)
      }
      const onLeave = () => { stopDwell(); setHovered(null) }
      // Keyboard focus shows the same highlight but never jumps by itself;
      // Enter or Space on the focused block runs the jump.
      const onFocus = (index) => () => { setFocused(index); setHovered(index) }
      const onBlur = () => { setFocused(null); setHovered(null) }
      const onPress = (item, index) => () => { runJump(item, index, false) }

      const statusText = status === null ? '' : t('rail.miss')

      // Always mounted, so assistive technology hears a later change.
      const live = h('div', {
        key: 'live',
        className: 'dsh-wj-live',
        style: LIVE_STYLE,
        role: 'status',
      }, statusText)

      const layer = h('div', { key: 'root', className: 'dsh-wj-root', style: ROOT_STYLE },
        h('style', { key: 'style' }, CSS),
        h('div', {
          key: 'rail',
          ref: railRef,
          className: 'dsh-wj-rail',
          role: 'group',
          'aria-label': t('rail.aria'),
          title: t('rail.hint'),
          style: {
            ...RAIL_BASE_STYLE,
            left: `${rail.left}px`,
            top: `${rail.top}px`,
            height: `${rail.height}px`,
            width: `${RAIL_WIDTH}px`,
          },
        }, items.map((item, index) => {
          const label = labels[index]
          const empty = counts[index] === 0
          const current = item.workspaceId === currentWorkspaceId
          const active = hovered === index
          const ring = focused === index
          const failed = status !== null && status.index === index
          const tint = (colorScheme === 'dark' ? ANCIENT_DARK : ANCIENT_LIGHT)[index % ANCIENT_LIGHT.length]
          const resting = 'color-mix(in srgb, ' + tint + ' ' + (empty ? TILE_ALPHA_EMPTY : TILE_ALPHA) + '%, transparent)'
          const classes = ['dsh-wj-tile']
          if (current) classes.push('dsh-wj-tile-current')
          if (empty) classes.push('dsh-wj-tile-empty')
          return h('button', {
            key: item.workspaceId,
            type: 'button',
            className: classes.join(' '),
            style: {
              ...TILE_BASE_STYLE,
              height: `${heights[index]}px`,
              background: current || active ? tint : resting,
              outline: ring
                ? '2px solid var(--dsw-alias-brand-primary)'
                : failed ? '2px solid var(--dsw-alias-state-warn-primary)' : 'none',
              outlineOffset: '-2px',
            },
            'aria-label': t(empty ? 'tile.ariaEmpty' : 'tile.aria', { name: label }),
            title: label + ' · ' + item.path,
            onMouseEnter: onEnter(index),
            onFocus: onFocus(index),
            onMouseLeave: onLeave,
            onBlur,
            onClick: onPress(item, index),
          })
        })),
        offset === null ? null : h('div', {
          key: 'offset',
          className: 'dsh-wj-offset',
          style: {
            ...CARD_STYLE,
            left: `${rail.left}px`,
            top: `${rail.top + rail.height + 4}px`,
            width: `${Math.max(120, Math.min(240, rail.right - rail.left - 8))}px`,
            borderColor: 'var(--dsw-alias-state-warn-primary)',
            color: 'var(--dsw-alias-state-warn-primary)',
          },
        }, t('rail.offset', offset)),
        live,
      )

      return DocumentPortal === null ? layer : h(DocumentPortal, { key: 'portal' }, layer)
    }

    const plugin = {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'workspace-jump: dictionaries')
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'workspace-jump',
          order: 60,
          locale: NS,
        }, WorkspaceJumpRail))
      },
    }
    return plugin
  },
})
