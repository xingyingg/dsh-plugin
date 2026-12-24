/**
 * Browser half of the task-board bundle.
 *
 * Reads the `todo/write` task list an agent wrote in any Session through the
 * existing generated `remote.session` namespace, renders it as a board page in
 * the root-scoped `main` panel, dispatches one task into a new conversation of
 * the board's workspace, and asks the user to settle that task's status once the
 * dispatched Session's turn ends. Board data is owned by this plugin and kept in
 * browser storage because the board is a browser-side capability.
 */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-task-board',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'taskBoard'
    const PANEL_ID = 'task-board'
    const STORAGE_KEY = 'dsh.task-board.v1'
    const PAGE_MESSAGES = 200
    const MAX_PAGES = 10
    const ADOPT_ATTEMPTS = 50
    const ADOPT_INTERVAL_MS = 120

    // ------------------------------------------------------------------ copy
    const zh = {
      'panel.label': '任务看板',
      'menu.open': '任务看板',
      'shortcut.open': '打开任务看板',
      'page.title': '任务看板',
      'page.subtitle': '把会话里的任务清单变成可操作的看板。',
      'page.back': '返回会话',
      'page.refresh': '刷新',
      'scope.all': '全部工作区',
      'boards.heading': '看板',
      'boards.empty': '还没有看板',
      'boards.emptyHint': '从下面的「新建看板」粘贴一个会话 id，导入它的任务清单。',
      'boards.footnote': '看板只保存在当前浏览器，换设备不会同步。',
      'boards.new': '新建看板',
      'board.source': '来源会话 id',
      'board.sourcePlaceholder': 'session-00000000-…',
      'board.name': '看板名称',
      'board.namePlaceholder': '留空则用来源会话标题',
      'board.workspace': '所属工作区',
      'board.workspaceAuto': '自动（按来源会话）',
      'board.sourceKind': '任务来源',
      'src.plan': 'Agent 执行计划（todo_write）',
      'src.report': '最终回复里的待办项',
      'src.both': '两者都要',
      'src.planHint': '读 agent 自己的执行计划，直接建板，不需要勾选。',
      'src.reportHint': '读最后一条回复，解析出缺口/待办候选，先让你勾选。',
      'src.bothHint': '两者都读；回复里的候选仍需你勾选。',
      'level.gap': '未实现',
      'level.inconsistent': '口径不一致',
      'level.todo': '待处理',
      'level.other': '其他归类',
      'level.hint': '等级由该条所在的章节标题推断，原章节标题保留在右侧。',
      'level.statedHint': '等级取自该表自带的等级列。',
      'board.filterAll': '全部等级',
      'board.filterEmpty': '这个等级下没有任务。',
      'board.clear': '清除任务',
      'board.clearHint': '清空这个看板的任务列表，连同状态标记和派发关联；看板本身和来源会话保留。',
      'board.cleared': '这个看板的任务已清除。',
      'board.clearedHint': '点「重新读取」会按原来的来源重新取回任务清单（状态标记不会恢复）。',
      'board.preview': '读取候选…',
      'review.heading': '从最终回复里找到 {count} 项候选，勾选要建成看板的：',
      'review.all': '全选',
      'review.none': '全不选',
      'review.create': '创建看板（{count} 项）',
      'review.back': '返回',
      'review.noneSelected': '至少勾选一项。',
      'board.recent': '最近的会话',
      'board.import': '导入',
      'board.cancel': '取消',
      'board.delete': '删除看板',
      'board.openSource': '打开来源会话',
      'board.reload': '重新读取',
      'board.sourceMeta': '任务清单更新于 {time}',
      'board.noSourceTasks': '这个会话的日志里没有 todo_write 任务清单。',
      'board.select': '从左侧选择一个看板，或新建一个。',
      'board.counts': '已完成 {completed} / 共 {total}',
      'task.pending': '待办',
      'task.in_progress': '进行中',
      'task.completed': '已完成',
      'task.failed': '失败',
      'task.ignored': '已忽略',
      'task.start': '在新会话中处理',
      'task.startHint': '会在该工作区准备一个新会话并预填提示词，由你确认后发送。',
      'task.openDispatched': '打开该会话',
      'task.dispatch.draft': '草稿已准备，等待你发送',
      'task.dispatch.running': '会话进行中',
      'task.dispatch.done': '会话已结束',
      'task.dispatch.unlinked': '未能确认目标会话',
      'task.dispatch.adopting': '正在准备新会话…',
      'task.dispatch.clear': '解除关联',
      'task.confirm.heading': '这个会话的回合已结束。要更新任务状态吗？',
      'task.confirm.completed': '标记已完成',
      'task.confirm.inProgress': '标记进行中',
      'task.confirm.failed': '标记失败',
      'task.confirm.ignore': '标记忽略',
      'task.confirm.later': '不再提示',
      'task.statusLabel': '状态',
      'notice.noTasks': '该会话的日志里没有找到 todo_write 任务清单。',
      'notice.scanLimit': '已扫描大量历史仍未找到任务清单。',
      'notice.noReport': '这个会话里没有可解析的最终回复。',
      'notice.noCandidates': '最终回复里没有识别出待办项；可以改用「Agent 执行计划」来源。',
      'notice.notFound': '找不到这个会话。',
      'notice.dismiss': '关闭提示',
      'notice.cleared': '已清除「{name}」的任务。',
      'notice.undo': '撤销',
      'notice.readFailed': '读取会话失败：{message}',
      'notice.importFailed': '导入失败：{message}',
      'notice.dispatchFailed': '无法准备新会话：{message}',
      'dispatch.prompt': '{task}\n\n（来自任务看板；来源会话 {session}。只需处理这一项，完成后简要说明结果。）',
      'prompt.overlay': '任务「{task}」所在的会话已结束。',
      'prompt.more': '还有 {count} 项等待确认。',
      'prompt.openBoard': '打开看板',
      'prompt.dismiss': '关闭',
    }

    const en = {
      'panel.label': 'Task board',
      'menu.open': 'Task board',
      'shortcut.open': 'Open task board',
      'page.title': 'Task board',
      'page.subtitle': 'Turn a session\u2019s task list into a board you can act on.',
      'page.back': 'Back to conversation',
      'page.refresh': 'Refresh',
      'scope.all': 'All workspaces',
      'boards.heading': 'Boards',
      'boards.empty': 'No boards yet',
      'boards.emptyHint': 'Use New board below and paste a session id to import its task list.',
      'boards.footnote': 'Boards are stored in this browser only.',
      'boards.new': 'New board',
      'board.source': 'Source session id',
      'board.sourcePlaceholder': 'session-00000000-…',
      'board.name': 'Board name',
      'board.namePlaceholder': 'Defaults to the source session title',
      'board.workspace': 'Workspace',
      'board.workspaceAuto': 'Automatic (from the source session)',
      'board.sourceKind': 'Task source',
      'src.plan': 'Agent\u2019s plan (todo_write)',
      'src.report': 'To-dos in the final reply',
      'src.both': 'Both',
      'src.planHint': 'Reads the agent\u2019s own plan and creates the board directly.',
      'src.reportHint': 'Reads the final reply, parses its gaps and to-dos, and lets you pick first.',
      'src.bothHint': 'Reads both; reply candidates still need your pick.',
      'level.gap': 'Not implemented',
      'level.inconsistent': 'Inconsistent',
      'level.todo': 'To handle',
      'level.other': 'Other',
      'level.hint': 'The level is inferred from the heading the item was filed under; the original heading stays on the right.',
      'level.statedHint': 'The level is taken from the table\u2019s own level column.',
      'board.filterAll': 'All levels',
      'board.filterEmpty': 'No tasks at this level.',
      'board.clear': 'Clear tasks',
      'board.clearHint': 'Empties this board\u2019s task list together with its status marks and dispatch links; the board and its source session stay.',
      'board.cleared': 'This board\u2019s tasks were cleared.',
      'board.clearedHint': 'Read again restores the list from the same source; status marks are not restored.',
      'board.preview': 'Reading candidates…',
      'review.heading': 'Found {count} candidates in the final reply; pick the ones to track:',
      'review.all': 'Select all',
      'review.none': 'Select none',
      'review.create': 'Create board ({count})',
      'review.back': 'Back',
      'review.noneSelected': 'Select at least one.',
      'board.recent': 'Recent sessions',
      'board.import': 'Import',
      'board.cancel': 'Cancel',
      'board.delete': 'Delete board',
      'board.openSource': 'Open source session',
      'board.reload': 'Read again',
      'board.sourceMeta': 'Task list updated {time}',
      'board.noSourceTasks': 'This session\u2019s log has no todo_write task list.',
      'board.select': 'Select a board on the left, or create one.',
      'board.counts': '{completed} of {total} completed',
      'task.pending': 'Pending',
      'task.in_progress': 'In progress',
      'task.completed': 'Completed',
      'task.failed': 'Failed',
      'task.ignored': 'Ignored',
      'task.start': 'Start in a new conversation',
      'task.startHint': 'Prepares a new session in that workspace with the prompt in its draft; you send it.',
      'task.openDispatched': 'Open that session',
      'task.dispatch.draft': 'Draft prepared, waiting for you to send',
      'task.dispatch.running': 'Session running',
      'task.dispatch.done': 'Session finished',
      'task.dispatch.unlinked': 'Target session could not be confirmed',
      'task.dispatch.adopting': 'Preparing the new session…',
      'task.dispatch.clear': 'Unlink',
      'task.confirm.heading': 'That session\u2019s turn ended. Update this task\u2019s status?',
      'task.confirm.completed': 'Mark completed',
      'task.confirm.inProgress': 'Mark in progress',
      'task.confirm.failed': 'Mark failed',
      'task.confirm.ignore': 'Mark ignored',
      'task.confirm.later': 'Dismiss',
      'task.statusLabel': 'Status',
      'notice.noTasks': 'No todo_write task list was found in that session\u2019s log.',
      'notice.scanLimit': 'Scanned a lot of history without finding a task list.',
      'notice.noReport': 'That session has no readable final reply.',
      'notice.noCandidates': 'No to-dos were recognised in the final reply; try the plan source instead.',
      'notice.notFound': 'That session was not found.',
      'notice.dismiss': 'Dismiss notice',
      'notice.cleared': 'Cleared the tasks of "{name}".',
      'notice.undo': 'Undo',
      'notice.readFailed': 'Reading the session failed: {message}',
      'notice.importFailed': 'Import failed: {message}',
      'notice.dispatchFailed': 'Could not prepare the new session: {message}',
      'dispatch.prompt': '{task}\n\n(From the task board; source session {session}. Handle only this task, then briefly report the result.)',
      'prompt.overlay': 'The session for task "{task}" finished.',
      'prompt.more': '{count} more waiting to be confirmed.',
      'prompt.openBoard': 'Open board',
      'prompt.dismiss': 'Dismiss',
    }

    // ----------------------------------------------------------- board store
    function isBoard(value) {
      return value !== null
        && typeof value === 'object'
        && typeof value.id === 'string'
        && typeof value.sourceSessionId === 'string'
    }

    function readPersisted() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (raw === null) return []
        const parsed = JSON.parse(raw)
        if (parsed === null || typeof parsed !== 'object' || !Array.isArray(parsed.boards)) return []
        return parsed.boards.filter(isBoard).map((board) => ({
          id: board.id,
          name: typeof board.name === 'string' ? board.name : board.sourceSessionId,
          workspaceId: typeof board.workspaceId === 'string' ? board.workspaceId : null,
          workspacePath: typeof board.workspacePath === 'string' ? board.workspacePath : null,
          sourceSessionId: board.sourceSessionId,
          source: board.source === 'report' || board.source === 'both' ? board.source : 'plan',
          selected: Array.isArray(board.selected) ? board.selected.filter((key) => typeof key === 'string') : [],
          createdAt: typeof board.createdAt === 'number' ? board.createdAt : 0,
          status: board.status !== null && typeof board.status === 'object' ? board.status : {},
          dispatch: board.dispatch !== null && typeof board.dispatch === 'object' ? board.dispatch : {},
        }))
      } catch (error) {
        return []
      }
    }

    const persisted = readPersisted()
    const listListeners = new Set()
    let snapshot = {
      boards: persisted,
      activeBoardId: persisted.length > 0 ? persisted[0].id : null,
      scopeWorkspaceId: null,
      tasks: {},
      // One pending import awaiting the user's candidate review.
      pendingImport: null,
      notice: null,
    }

    function getSnapshot() { return snapshot }
    function subscribeToStore(listener) {
      listListeners.add(listener)
      return () => { listListeners.delete(listener) }
    }
    function emit() {
      for (const listener of Array.from(listListeners)) {
        try { listener() } catch (error) { console.error('[task-board] listener failed:', error) }
      }
    }
    function patch(next) {
      snapshot = Object.assign({}, snapshot, next)
      emit()
    }
    function persistBoards(boards) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, boards }))
      } catch (error) {
        console.warn('[task-board] could not persist the board:', error)
      }
    }
    function commitBoards(boards) {
      patch({ boards })
      persistBoards(boards)
    }
    function boardOf(boards, boardId) {
      for (const board of boards) if (board.id === boardId) return board
      return null
    }
    function randomId() {
      const crypto = window.crypto
      if (crypto !== undefined && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
      return String(Date.now()) + '-' + String(Math.random()).slice(2, 10)
    }

    // Stable identities for selector fallbacks: a fresh object per read would
    // break the standard hooks' snapshot comparison.
    const NO_SESSIONS = {}
    const NO_WORKSPACES = []

    // -------------------------------------------------------- plain helpers
    function normalizePath(value) {
      return String(value === undefined || value === null ? '' : value).replace(/[\\/]+$/, '').toLowerCase()
    }
    function shortId(value) {
      const text = String(value === undefined || value === null ? '' : value)
      return text.length > 14 ? text.slice(0, 8) + '…' + text.slice(-4) : text
    }
    function messageOf(error) {
      if (error === null || error === undefined) return 'unknown error'
      if (typeof error === 'string') return error
      if (typeof error.message === 'string' && error.message !== '') return error.message
      if (typeof error.code === 'string') return error.code
      return String(error)
    }
    function failureKeyOf(error) {
      const code = error !== null && typeof error === 'object' && typeof error.code === 'string' ? error.code : ''
      if (code === 'session/not-found' || code === 'SESSION_QUERY_SESSION_NOT_FOUND' || code === 'subagent/not-found') {
        return 'notice.notFound'
      }
      return null
    }
    function normalizeContent(value) {
      return String(value).trim().replace(/\s+/g, ' ')
    }
    /**
     * FNV-1a over normalized task text. A task's identity has to survive the
     * agent rewriting its list, which a positional or seq-based key cannot: the
     * key is what the status overrides and the dispatch links hang off.
     */
    function hashText(value) {
      let hash = 2166136261
      for (let index = 0; index < value.length; index += 1) {
        hash ^= value.charCodeAt(index)
        hash = Math.imul(hash, 16777619)
      }
      return (hash >>> 0).toString(36)
    }
    function itemsOf(event) {
      const data = event !== null && typeof event.data === 'object' && event.data !== null ? event.data : {}
      const list = Array.isArray(data.todos) ? data.todos : []
      const items = []
      const seen = new Map()
      for (const raw of list) {
        if (raw === null || typeof raw !== 'object') continue
        if (typeof raw.content !== 'string' || raw.content.trim() === '') continue
        const normalized = normalizeContent(raw.content)
        const ordinal = seen.get(normalized) || 0
        seen.set(normalized, ordinal + 1)
        const status = raw.status === 'completed' ? 'completed'
          : raw.status === 'in_progress' ? 'in_progress' : 'pending'
        items.push({
          key: hashText(normalized) + '@' + String(ordinal),
          content: raw.content,
          detail: '',
          label: '',
          level: '',
          section: '',
          origin: 'plan',
          status,
        })
      }
      return items
    }

    /** The plain text of one `assistant/message` event, which stores its blocks under `data.message`. */
    function assistantTextOf(event) {
      const data = event !== null && typeof event.data === 'object' && event.data !== null ? event.data : {}
      const message = data.message !== null && typeof data.message === 'object' ? data.message : {}
      const blocks = Array.isArray(message.content) ? message.content : []
      const parts = []
      for (const block of blocks) {
        if (block !== null && typeof block === 'object' && block.type === 'text' && typeof block.text === 'string') {
          parts.push(block.text)
        }
      }
      return parts.join('\n')
    }

    /** Drop inline Markdown so a table cell or bullet reads as a task title. */
    function stripMarkdown(value) {
      return String(value === undefined || value === null ? '' : value)
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        // Underscores stay: they are far more often part of an identifier such
        // as `ethics_veto` than of emphasis, and losing them corrupts the text.
        .replace(/[`*~]/g, '')
        .replace(/[；。]\s*$/, '')
        .replace(/\s+/g, ' ')
        .trim()
    }

    /** Split one Markdown table row into its cells. */
    function tableCellsOf(line) {
      let body = line.trim()
      if (body.startsWith('|')) body = body.slice(1)
      if (body.endsWith('|')) body = body.slice(0, -1)
      return body.split('|').map((cell) => cell.trim())
    }

    /**
     * Sections whose items are work to be done. A final reply states what is
     * finished and what is not side by side, so only the latter becomes a
     * candidate.
     */
    const ACTIONABLE_SECTION = /没做|未做|缺口|待办|未完成|需要|下一步|后续|建议|风险|问题|差异|不一致|偏差|不符合|TODO/i
    const CIRCLED = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫'

    /**
     * The reply states its own level of severity through the heading it filed an
     * item under, so the level is read back out of that heading rather than
     * invented. A board keeps the original heading too; this only labels it.
     */
    const LEVEL_RULES = [
      { level: 'gap', pattern: /没做|未做|未实现|缺口|缺失|遗漏/ },
      { level: 'inconsistent', pattern: /不一致|差异|偏差|不符合|冲突|口径/ },
      { level: 'todo', pattern: /需要|下一步|后续|待办|待处理|建议|风险/ },
    ]
    /** A table column that states the level outright, used verbatim when present. */
    const LEVEL_COLUMN = /等级|级别|严重|优先级|priority|severity|^level$/i
    function levelOf(section) {
      const text = String(section === undefined || section === null ? '' : section)
      if (text === '') return 'plain'
      // The heading's own phrase decides; its parenthetical is a qualifier that
      // can name another level, as in `需要先处理的（不属于"没做"…）`.
      const head = text.split(/[（(：:]/)[0].trim()
      const scope = head === '' ? text : head
      for (const rule of LEVEL_RULES) if (rule.pattern.test(scope)) return rule.level
      for (const rule of LEVEL_RULES) if (rule.pattern.test(text)) return rule.level
      return 'other'
    }
    /** Group a task list by the reply section each item came from. */
    function groupTasks(tasks) {
      const order = []
      const groups = new Map()
      for (const task of tasks) {
        const key = task.section
        if (!groups.has(key)) {
          groups.set(key, [])
          order.push(key)
        }
        groups.get(key).push(task)
      }
      return order.map((key) => ({ section: key, tasks: groups.get(key) }))
    }

    /**
     * Read a final reply as candidate tasks. It recognises a table of labelled
     * rows (A1, A2, …), checkbox and bullet items under an actionable heading,
     * and a trailing "pick one of these" sentence built from circled numbers.
     * Parsing prose is a guess, which is why the caller shows the candidates and
     * lets the user pick instead of creating cards directly.
     */
    function parseReportTasks(text) {
      const lines = String(text === undefined || text === null ? '' : text).split('\n')
      const candidates = []
      const seen = new Map()
      let section = ''
      let inTable = false
      let pastHeader = false
      let columnNames = []

      const push = (title, detail, label, stated) => {
        const clean = stripMarkdown(title)
        if (clean.length < 3) return
        const trimmedDetail = stripMarkdown(detail).slice(0, 240)
        const normalized = normalizeContent(clean)
        const ordinal = seen.get(normalized) || 0
        seen.set(normalized, ordinal + 1)
        candidates.push({
          key: hashText(normalized) + '@' + String(ordinal),
          content: clean,
          detail: trimmedDetail,
          label: stripMarkdown(label),
          level: stripMarkdown(stated === undefined ? '' : stated),
          section,
          status: 'pending',
          origin: 'report',
        })
      }

      for (const rawLine of lines) {
        const line = rawLine.replace(/\r$/, '')
        const heading = /^#{1,6}\s+(.*)$/.exec(line)
        if (heading !== null) {
          section = stripMarkdown(heading[1])
          inTable = false
          pastHeader = false
          continue
        }
        if (line.trim().startsWith('|')) {
          const cells = tableCellsOf(line)
          if (cells.length < 2) continue
          if (!inTable) {
            inTable = true
            pastHeader = false
            columnNames = []
          }
          // The alignment row, then the column-title row, then real rows.
          if (cells.every((cell) => /^[-: ]*$/.test(cell))) continue
          if (!pastHeader) {
            pastHeader = true
            columnNames = cells.map((cell) => stripMarkdown(cell))
            continue
          }
          const label = cells[0]
          const title = cells[1]
          if (stripMarkdown(title) === '') continue
          let stated = ''
          for (let index = 0; index < columnNames.length; index += 1) {
            if (!LEVEL_COLUMN.test(columnNames[index])) continue
            const value = stripMarkdown(cells[index])
            if (value !== '') {
              stated = value
              break
            }
          }
          push(title, cells.slice(2).join(' · '), label, stated)
          continue
        }
        inTable = false
        const checkbox = /^\s*[-*]\s*\[[ xX]\]\s+(.*)$/.exec(line)
        if (checkbox !== null) {
          push(checkbox[1], '', '')
          continue
        }
        if (line.indexOf('①') >= 0 || line.indexOf('②') >= 0) {
          const marked = []
          for (let index = 0; index < CIRCLED.length; index += 1) {
            const marker = CIRCLED[index]
            const at = line.indexOf(marker)
            if (at >= 0) marked.push({ marker, at })
          }
          if (marked.length >= 2) {
            for (let index = 0; index < marked.length; index += 1) {
              const start = marked[index].at + 1
              const end = index + 1 < marked.length ? marked[index + 1].at : line.length
              push(line.slice(start, end), '', marked[index].marker)
            }
            continue
          }
        }
        const bullet = /^\s*(?:[-*]|\d+[.)])\s+(.*)$/.exec(line)
        if (bullet !== null && ACTIONABLE_SECTION.test(section)) push(bullet[1], '', '')
      }
      return candidates
    }

    function statusOf(board, item) {
      const override = board.status !== undefined && board.status !== null ? board.status[item.key] : undefined
      if (override === 'completed' || override === 'in_progress' || override === 'pending'
        || override === 'failed' || override === 'ignored') return override
      return item.status
    }
    function tasksOf(board) {
      const cached = snapshot.tasks[board.id]
      if (cached === undefined || cached.phase !== 'ready') return []
      const selected = Array.isArray(board.selected) ? board.selected : []
      return cached.items
        // A reply-sourced candidate exists only once the user picked it.
        .filter((item) => item.origin !== 'report' || selected.indexOf(item.key) >= 0)
        .map((item) => ({
          key: item.key,
          content: item.content,
          detail: typeof item.detail === 'string' ? item.detail : '',
          label: typeof item.label === 'string' ? item.label : '',
          level: typeof item.level === 'string' ? item.level : '',
          section: typeof item.section === 'string' ? item.section : '',
          source: item.status,
          status: statusOf(board, item),
        }))
    }
    function pendingConfirmations() {
      const found = []
      for (const board of snapshot.boards) {
        const dispatch = board.dispatch !== undefined && board.dispatch !== null ? board.dispatch : {}
        for (const key of Object.keys(dispatch)) {
          const entry = dispatch[key]
          if (entry === null || typeof entry !== 'object') continue
          if (entry.phase !== 'done' || entry.confirmed === true) continue
          const task = tasksOf(board).find((item) => item.key === key)
          found.push({
            boardId: board.id,
            taskKey: key,
            boardName: board.name,
            content: task === undefined ? '' : task.content,
            sessionId: entry.sessionId,
          })
        }
      }
      return found
    }

    // ------------------------------------------------------------ components
    const CSS = `
.tb-page { display: flex; flex-direction: column; height: 100%; min-height: 0; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-size: 14px; }
.tb-header { display: flex; align-items: flex-start; gap: 12px; padding: 16px 20px 12px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.tb-header-text { flex: 1 1 auto; min-width: 0; }
.tb-title { margin: 0; font-size: 16px; font-weight: 600; }
.tb-sub { margin: 4px 0 0; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.tb-btn { display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; cursor: pointer; }
.tb-btn:hover { border-color: var(--dsw-alias-border-l2); }
.tb-btn:disabled { opacity: 0.5; cursor: default; }
.tb-btn-primary { border-color: transparent; background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.tb-btn-danger { color: var(--dsw-alias-state-error-primary); }
.tb-body { display: flex; flex: 1 1 auto; min-height: 0; }
.tb-side { width: 264px; flex: 0 0 auto; border-right: 1px solid var(--dsw-alias-border-l1); padding: 12px; overflow: auto; display: flex; flex-direction: column; gap: 8px; }
.tb-main { flex: 1 1 auto; min-width: 0; padding: 16px 20px; overflow: auto; }
.tb-scope { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tb-select { height: 28px; max-width: 100%; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; padding: 0 6px; }
.tb-input { width: 100%; box-sizing: border-box; height: 30px; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; padding: 0 8px; }
.tb-input:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
.tb-field { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tb-form { display: flex; flex-direction: column; gap: 10px; padding: 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-1); }
.tb-candidate-heading { font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tb-candidates { display: flex; flex-direction: column; gap: 8px; max-height: 320px; overflow: auto; }
.tb-candidate-group { display: flex; flex-direction: column; gap: 4px; }
.tb-candidate-section { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tb-candidate { display: flex; align-items: flex-start; gap: 6px; font-size: 12px; cursor: pointer; }
.tb-candidate-body { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.tb-candidate-label { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tb-candidate-detail { font-size: 11px; color: var(--dsw-alias-label-secondary); opacity: 0.85; }
.tb-recent { display: flex; flex-direction: column; gap: 4px; max-height: 132px; overflow: auto; }
.tb-recent-item { text-align: left; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11px; padding: 4px 6px; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-recent-item:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.tb-board-row { display: flex; align-items: center; gap: 2px; width: 100%; box-sizing: border-box; padding: 8px 6px 8px 10px; border-radius: 10px; border: 1px solid transparent; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; }
.tb-board-row:hover { border-color: var(--dsw-alias-border-l2); }
.tb-board-row[data-active="true"] { border-color: var(--dsw-alias-brand-primary); }
.tb-board-select { display: flex; flex-direction: column; gap: 2px; flex: 1 1 auto; min-width: 0; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; text-align: left; cursor: pointer; }
.tb-board-clear { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.tb-board-clear:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.tb-board-clear:disabled { opacity: 0.4; cursor: default; }
.tb-board-name { font-size: 13px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-board-meta { font-size: 11px; color: var(--dsw-alias-label-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tb-empty { padding: 24px 8px; color: var(--dsw-alias-label-secondary); font-size: 13px; text-align: center; }
.tb-board-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 4px; }
.tb-board-title { font-size: 15px; font-weight: 600; margin: 0; }
.tb-board-source { margin: 0 0 14px; font-size: 12px; color: var(--dsw-alias-label-secondary); }
.tb-cards { display: flex; flex-direction: column; gap: 10px; }
.tb-card { border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; }
.tb-card-head { display: flex; align-items: flex-start; gap: 8px; }
.tb-chip { flex: 0 0 auto; display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 999px; font-size: 11px; border: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); }
.tb-chip[data-status="completed"] { color: var(--dsw-alias-state-success-primary); border-color: var(--dsw-alias-state-success-primary); }
.tb-chip[data-status="in_progress"] { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.tb-chip[data-status="failed"] { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.tb-chip[data-status="pending"] { color: var(--dsw-alias-state-idle-primary); }
.tb-chip[data-status="ignored"] { color: var(--dsw-alias-state-idle-primary); }
.tb-content { flex: 1 1 auto; min-width: 0; margin: 0; font-size: 13px; line-height: 1.5; word-break: break-word; white-space: pre-wrap; }
.tb-card-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.tb-tags { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tb-level { display: inline-flex; align-items: center; height: 18px; padding: 0 7px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tb-level[data-level="gap"] { color: var(--dsw-alias-state-error-primary); border-color: var(--dsw-alias-state-error-primary); }
.tb-level[data-level="inconsistent"] { color: var(--dsw-alias-state-warn-primary); border-color: var(--dsw-alias-state-warn-primary); }
.tb-level[data-level="todo"] { color: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
.tb-level[data-level="stated"] { color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.tb-item-label { font-size: 11px; color: var(--dsw-alias-label-primary); }
.tb-section { display: flex; flex-direction: column; gap: 8px; }
.tb-section + .tb-section { margin-top: 16px; }
.tb-section-head { display: flex; align-items: center; gap: 8px; }
.tb-content[data-done="true"] { color: var(--dsw-alias-label-secondary); text-decoration: line-through; }
.tb-meta { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.tb-row-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.tb-status-group { display: inline-flex; gap: 4px; margin-left: auto; }
.tb-confirm { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 10px; border-radius: 10px; border: 1px dashed var(--dsw-alias-state-warn-primary); color: var(--dsw-alias-label-primary); font-size: 12px; }
.tb-notice { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; font-size: 12px; background: var(--dsw-alias-bg-layer-2); }
.tb-notice[data-tone="error"] { color: var(--dsw-alias-state-error-primary); }
.tb-overlay { position: fixed; right: 16px; bottom: 16px; z-index: 60; width: min(360px, calc(100vw - 32px)); border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18); padding: 12px; display: flex; flex-direction: column; gap: 10px; font-size: 13px; overflow-wrap: anywhere; pointer-events: auto; }
@media (max-width: 560px) {
  .tb-body { flex-direction: column; }
  .tb-side { width: 100%; border-right: 0; border-bottom: 1px solid var(--dsw-alias-border-l1); }
}
`

    function PanelIcon({ size }) {
      const extent = typeof size === 'number' ? size : 18
      return h('svg', {
        width: extent, height: extent, viewBox: '0 0 36 36', 'aria-hidden': true,
        style: { display: 'block' },
      },
      h('path', {
        d: 'M6 18.4 10.4 22.6 16.6 13.6', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round',
      }),
      h('rect', { x: 20, y: 10.5, width: 12, height: 4.2, rx: 2.1, fill: 'currentColor', opacity: 0.75 }),
      h('rect', { x: 20, y: 16, width: 12, height: 4.2, rx: 2.1, fill: 'currentColor', opacity: 0.55 }),
      h('rect', { x: 20, y: 21.5, width: 12, height: 4.2, rx: 2.1, fill: 'currentColor', opacity: 0.35 }))
    }

    /** Row glyph for emptying a board's task list. */
    function ClearIcon() {
      return h('svg', {
        width: 14, height: 14, viewBox: '0 0 16 16', 'aria-hidden': true,
        style: { display: 'block' },
      },
      h('path', { d: 'M3 4.6h10', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
      h('path', { d: 'M6.2 4.6V3.3h3.6v1.3', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
      h('path', { d: 'M4.8 4.6l.55 8.1h5.9l.55-8.1', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function StatusChip({ t, status }) {
      return h('span', { className: 'tb-chip', 'data-status': status }, t('task.' + status))
    }

    /**
     * The candidate step a reply-sourced import goes through: parsing prose is a
     * guess, so nothing becomes a card until the user picks it.
     */
    function CandidateReview({ t, actions, pending }) {
      const candidates = pending.sources.report === null ? [] : pending.sources.report.items
      const [selected, setSelected] = React.useState(() => candidates.map((item) => item.key))
      const sections = []
      for (const item of candidates) if (sections.indexOf(item.section) < 0) sections.push(item.section)
      const toggle = (key, on) => {
        setSelected((current) => (on ? current.concat([key]) : current.filter((item) => item !== key)))
      }
      return h('div', { className: 'tb-form' },
        h('span', { className: 'tb-candidate-heading' },
          t('review.heading', { count: candidates.length })),
        h('div', { className: 'tb-candidates' },
          sections.map((section) => h('div', { key: section, className: 'tb-candidate-group' },
            h('span', { className: 'tb-candidate-section' }, section),
            candidates.filter((item) => item.section === section).map((item) => h('label', {
              key: item.key, className: 'tb-candidate',
            },
            h('input', {
              type: 'checkbox',
              checked: selected.indexOf(item.key) >= 0,
              onChange: (event) => { toggle(item.key, event.target.checked) },
            }),
            h('span', { className: 'tb-candidate-body' },
              item.label === '' && item.level === '' ? null : h('span', { className: 'tb-candidate-label' },
                [item.label, item.level].filter((part) => part !== '').join(' · ')),
              h('span', null, item.content),
              item.detail === '' ? null : h('span', { className: 'tb-candidate-detail' }, item.detail))))))),
        h('div', { className: 'tb-row-actions' },
          h('button', {
            type: 'button', className: 'tb-btn',
            onClick: () => { setSelected(candidates.map((item) => item.key)) },
          }, t('review.all')),
          h('button', {
            type: 'button', className: 'tb-btn',
            onClick: () => { setSelected([]) },
          }, t('review.none')),
          h('button', {
            type: 'button', className: 'tb-btn tb-btn-primary',
            disabled: selected.length === 0,
            onClick: () => { actions.createBoard({ selected }) },
          }, t('review.create', { count: selected.length })),
          h('button', {
            type: 'button', className: 'tb-btn',
            onClick: () => { actions.cancelImport() },
          }, t('review.back'))))
    }

    function NewBoardForm({ t, actions, workspaces, sessions, scopeWorkspaceId }) {
      const [open, setOpen] = React.useState(false)
      const [sessionId, setSessionId] = React.useState('')
      const [name, setName] = React.useState('')
      const [workspaceId, setWorkspaceId] = React.useState('')
      const [taskSource, setTaskSource] = React.useState('plan')
      const [busy, setBusy] = React.useState(false)
      const recent = React.useMemo(() => {
        const rows = []
        for (const id of Object.keys(sessions)) rows.push(sessions[id])
        rows.sort((left, right) => (right.updatedAt || 0) - (left.updatedAt || 0))
        return rows.slice(0, 8)
      }, [sessions])
      if (!open) {
        return h('button', {
          type: 'button', className: 'tb-btn tb-btn-primary',
          onClick: () => { setOpen(true); setWorkspaceId(scopeWorkspaceId === null ? '' : scopeWorkspaceId) },
        }, t('boards.new'))
      }
      const submit = () => {
        if (sessionId.trim() === '' || busy) return
        setBusy(true)
        Promise.resolve(actions.importBoard({
          sessionId: sessionId.trim(),
          name,
          workspaceId: workspaceId === '' ? null : workspaceId,
          source: taskSource,
        })).then((started) => {
          setBusy(false)
          // A reply-sourced import continues in the main area's candidate
          // review, so its form stays put until the board is committed.
          if (started === true && taskSource === 'plan') {
            setOpen(false)
            setSessionId('')
            setName('')
          }
        }, () => { setBusy(false) })
      }
      return h('div', { className: 'tb-form' },
        h('label', { className: 'tb-field' },
          h('span', null, t('board.source')),
          h('input', {
            className: 'tb-input', type: 'text', value: sessionId,
            placeholder: t('board.sourcePlaceholder'),
            onChange: (event) => { setSessionId(event.target.value) },
            onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); submit() } },
          })),
        h('label', { className: 'tb-field' },
          h('span', null, t('board.sourceKind')),
          h('select', {
            className: 'tb-select', value: taskSource,
            onChange: (event) => { setTaskSource(event.target.value) },
          },
          h('option', { value: 'plan' }, t('src.plan')),
          h('option', { value: 'report' }, t('src.report')),
          h('option', { value: 'both' }, t('src.both'))),
          h('span', { className: 'tb-candidate-detail' },
            taskSource === 'plan' ? t('src.planHint') : taskSource === 'report' ? t('src.reportHint') : t('src.bothHint'))),
        h('label', { className: 'tb-field' },
          h('span', null, t('board.name')),
          h('input', {
            className: 'tb-input', type: 'text', value: name,
            placeholder: t('board.namePlaceholder'),
            onChange: (event) => { setName(event.target.value) },
          })),
        h('label', { className: 'tb-field' },
          h('span', null, t('board.workspace')),
          h('select', {
            className: 'tb-select', value: workspaceId,
            onChange: (event) => { setWorkspaceId(event.target.value) },
          },
          h('option', { value: '' }, t('board.workspaceAuto')),
          workspaces.map((workspace) => h('option', {
            key: workspace.workspaceId, value: workspace.workspaceId,
          }, workspace.title + ' — ' + workspace.path)))),
        recent.length === 0 ? null : h('div', { className: 'tb-field' },
          h('span', null, t('board.recent')),
          h('div', { className: 'tb-recent' }, recent.map((row) => h('button', {
            key: row.id, type: 'button', className: 'tb-recent-item',
            title: row.id,
            onClick: () => { setSessionId(row.id); if (name === '') setName(row.displayTitle) },
          }, row.displayTitle + ' · ' + shortId(row.id))))),
        h('div', { className: 'tb-row-actions' },
          h('button', {
            type: 'button', className: 'tb-btn tb-btn-primary', disabled: busy || sessionId.trim() === '',
            onClick: submit,
          }, busy ? t('board.preview') : t('board.import')),
          h('button', {
            type: 'button', className: 'tb-btn',
            onClick: () => { setOpen(false); setBusy(false) },
          }, t('board.cancel'))))
    }

    function TaskCard({ t, board, task, actions }) {
      const dispatch = board.dispatch !== undefined && board.dispatch !== null ? board.dispatch[task.key] : undefined
      const done = task.status === 'completed' || task.status === 'ignored'
      const phase = dispatch === undefined ? null : dispatch.phase
      const statuses = ['pending', 'in_progress', 'completed', 'failed']
      // Provenance: the level the reply filed this under, its own label (A1, ①),
      // and the original heading, so a card never loses where it came from.
      // A stated level column wins over the inferred one, so the chip shows the
      // agent's own word whenever the reply supplied one.
      const stated = task.level !== ''
      const level = stated ? task.level : (task.section === '' ? '' : t('level.' + levelOf(task.section)))
      const tags = level === '' && task.label === '' && task.section === ''
        ? null
        : h('div', { className: 'tb-tags' },
          level === '' ? null : h('span', {
            className: 'tb-level',
            'data-level': stated ? 'stated' : levelOf(task.section),
            title: stated ? t('level.statedHint') : t('level.hint'),
          }, level),
          task.label === '' ? null : h('span', { className: 'tb-item-label' }, task.label),
          task.section === '' ? null : h('span', null, task.section))
      return h('div', { className: 'tb-card' },
        tags,
        h('div', { className: 'tb-card-head' },
          h(StatusChip, { t, status: task.status }),
          h('div', { className: 'tb-card-text' },
            h('p', { className: 'tb-content', 'data-done': done ? 'true' : undefined }, task.content),
            task.detail === '' ? null : h('span', { className: 'tb-candidate-detail' }, task.detail))),
        dispatch === undefined || dispatch === null ? null : h('div', { className: 'tb-meta' },
          (phase === 'adopting' ? t('task.dispatch.adopting')
            : phase === 'draft' ? t('task.dispatch.draft')
              : phase === 'running' ? t('task.dispatch.running')
                : phase === 'unlinked' ? t('task.dispatch.unlinked')
                  : t('task.dispatch.done'))
          + (dispatch.sessionId === null ? '' : ' · ' + shortId(dispatch.sessionId))),
        phase === 'done' && dispatch.confirmed !== true
          ? h('div', { className: 'tb-confirm' },
            h('span', null, t('task.confirm.heading')),
            h('button', {
              type: 'button', className: 'tb-btn tb-btn-primary',
              onClick: () => { actions.resolveDispatch(board.id, task.key, 'completed') },
            }, t('task.confirm.completed')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(board.id, task.key, 'in_progress') },
            }, t('task.confirm.inProgress')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(board.id, task.key, 'failed') },
            }, t('task.confirm.failed')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(board.id, task.key, 'ignored') },
            }, t('task.confirm.ignore')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(board.id, task.key, null) },
            }, t('task.confirm.later')))
          : null,
        h('div', { className: 'tb-row-actions' },
          h('button', {
            type: 'button', className: 'tb-btn tb-btn-primary',
            title: t('task.startHint'),
            onClick: () => { actions.startTask(board.id, task.key) },
          }, t('task.start')),
          dispatch === undefined || dispatch === null || dispatch.sessionId === null
            ? null
            : h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.openSession(dispatch.sessionId) },
            }, t('task.openDispatched')),
          dispatch === undefined || dispatch === null
            ? null
            : h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.clearDispatch(board.id, task.key) },
            }, t('task.dispatch.clear')),
          h('div', { className: 'tb-status-group' },
            h('span', { className: 'tb-meta' }, t('task.statusLabel')),
            statuses.map((status) => h('button', {
              key: status,
              type: 'button',
              'aria-pressed': task.status === status,
              className: task.status === status ? 'tb-btn tb-btn-primary' : 'tb-btn',
              onClick: () => { actions.setStatus(board.id, task.key, status) },
            }, t('task.' + status))))))
    }

    function TaskBoardPage(props) {
      const t = props.t
      const actions = props.actions
      const store = props.store
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot)
      const workspaces = props.useWorkspaces((value) => value.items || NO_WORKSPACES)
      const sessions = props.useSessions((value) => value.byId || NO_SESSIONS)

      const scoped = state.scopeWorkspaceId === null
        ? state.boards
        : state.boards.filter((board) => board.workspaceId === state.scopeWorkspaceId)
      const active = state.activeBoardId === null ? null : boardOf(state.boards, state.activeBoardId)
      const board = active !== null && scoped.some((row) => row.id === active.id) ? active : (scoped.length > 0 ? scoped[0] : null)
      const tasks = board === null ? [] : tasksOf(board)
      const cached = board === null ? undefined : state.tasks[board.id]
      const [levelFilter, setLevelFilter] = React.useState('')

      React.useEffect(() => {
        if (board !== null && cached === undefined) actions.reloadBoard(board.id)
      }, [board === null ? null : board.id, cached === undefined])

      const completed = tasks.filter((task) => task.status === 'completed').length
      const sections = []
      for (const task of tasks) if (task.section !== '' && sections.indexOf(task.section) < 0) sections.push(task.section)
      const shown = levelFilter === '' ? tasks : tasks.filter((task) => task.section === levelFilter)

      return h('div', { className: 'tb-page' },
        h('style', null, CSS),
        h('header', { className: 'tb-header' },
          h('div', { className: 'tb-header-text' },
            h('h1', { className: 'tb-title' }, t('page.title')),
            h('p', { className: 'tb-sub' }, t('page.subtitle'))),
          h('div', { className: 'tb-row-actions' },
            h('select', {
              className: 'tb-select',
              value: state.scopeWorkspaceId === null ? '' : state.scopeWorkspaceId,
              onChange: (event) => {
                actions.setScope(event.target.value === '' ? null : event.target.value)
              },
            },
            h('option', { value: '' }, t('scope.all')),
            workspaces.map((workspace) => h('option', {
              key: workspace.workspaceId, value: workspace.workspaceId,
            }, workspace.title))),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { if (board !== null) actions.reloadBoard(board.id) },
            }, t('page.refresh')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.close() },
            }, t('page.back')))),

        state.notice === null ? null : h('div', {
          className: 'tb-notice', 'data-tone': state.notice.tone === 'error' ? 'error' : undefined,
          style: { margin: '12px 20px 0' },
        },
        h('span', null, state.notice.text),
        state.notice.undoBoardId === undefined ? null : h('button', {
          type: 'button', className: 'tb-btn', style: { marginLeft: 'auto' },
          onClick: () => { actions.undoClear(state.notice.undoBoardId) },
        }, t('notice.undo')),
        h('button', {
          type: 'button', className: 'tb-btn',
          style: { marginLeft: state.notice.undoBoardId === undefined ? 'auto' : '6px' },
          'aria-label': t('notice.dismiss'),
          onClick: () => { actions.dismissNotice() },
        }, '×')),

        h('div', { className: 'tb-body' },
          h('div', { className: 'tb-side' },
            h('div', { className: 'tb-scope' }, t('boards.heading')),
            scoped.length === 0
              ? h('div', { className: 'tb-empty' },
                h('div', null, t('boards.empty')),
                h('div', { className: 'tb-meta' }, t('boards.emptyHint')))
              : scoped.map((row) => h('div', {
                key: row.id,
                className: 'tb-board-row',
                'data-active': row.id === (board === null ? '' : board.id) ? 'true' : undefined,
              },
              h('button', {
                type: 'button', className: 'tb-board-select',
                onClick: () => { actions.selectBoard(row.id) },
              },
              h('span', { className: 'tb-board-name' }, row.name),
              h('span', { className: 'tb-board-meta' }, shortId(row.sourceSessionId))),
              h('button', {
                type: 'button',
                className: 'tb-board-clear',
                'aria-label': t('board.clear'),
                title: t('board.clearHint'),
                disabled: (state.tasks[row.id] || {}).phase === 'cleared',
                onClick: () => { actions.clearBoardTasks(row.id) },
              }, h(ClearIcon)))),
            h(NewBoardForm, {
              t, actions, workspaces, sessions,
              scopeWorkspaceId: state.scopeWorkspaceId,
            }),
            h('span', { className: 'tb-board-meta' }, t('boards.footnote'))),

          h('main', { className: 'tb-main' },
            state.pendingImport === null
              ? (board === null
              ? h('div', { className: 'tb-empty' }, t('board.select'))
              : h(React.Fragment, null,
                h('div', { className: 'tb-board-head' },
                  h('h2', { className: 'tb-board-title' }, board.name),
                  h('span', { className: 'tb-meta' }, t('board.counts', { completed, total: tasks.length })),
                  h('div', { className: 'tb-row-actions', style: { marginLeft: 'auto' } },
                    sections.length > 1 ? h('select', {
                      className: 'tb-select', value: levelFilter,
                      onChange: (event) => { setLevelFilter(event.target.value) },
                    },
                    h('option', { value: '' }, t('board.filterAll')),
                    sections.map((section) => h('option', {
                      key: section, value: section,
                    }, t('level.' + levelOf(section)) + ' · ' + section))) : null,
                    h('button', {
                      type: 'button', className: 'tb-btn',
                      onClick: () => { actions.openSession(board.sourceSessionId) },
                    }, t('board.openSource')),
                    h('button', {
                      type: 'button', className: 'tb-btn',
                      onClick: () => { actions.reloadBoard(board.id) },
                    }, t('board.reload')),
                    h('button', {
                      type: 'button', className: 'tb-btn tb-btn-danger',
                      onClick: () => { actions.deleteBoard(board.id) },
                    }, t('board.delete')))),

                h('p', { className: 'tb-board-source' },
                  shortId(board.sourceSessionId) + ' · ' + t('src.' + board.source) + ' · ' +
                  (cached !== undefined && cached.phase === 'ready' && (cached.writtenAt || 0) > 0
                    ? t('board.sourceMeta', { time: new Date(cached.writtenAt || 0).toLocaleString() })
                    : cached !== undefined && cached.phase === 'loading' ? '…' : '')),

                cached === undefined || cached.phase === 'loading'
                  ? h('div', { className: 'tb-empty' }, '…')
                  : cached.phase === 'error'
                    ? h('div', { className: 'tb-empty' }, cached.error)
                    : shown.length === 0
                      ? h('div', { className: 'tb-empty' },
                        cached.phase === 'cleared'
                          ? h(React.Fragment, null,
                            h('div', null, t('board.cleared')),
                            h('div', { className: 'tb-board-meta' }, t('board.clearedHint')),
                            h('button', {
                              type: 'button', className: 'tb-btn', style: { marginTop: '10px' },
                              onClick: () => { actions.reloadBoard(board.id) },
                            }, t('board.reload')))
                          : t('board.filterEmpty'))
                      : h(React.Fragment, null, groupTasks(shown).map((group) => h('div', {
                        key: group.section === '' ? '__ungrouped' : group.section,
                        className: 'tb-section',
                      },
                      group.section === '' ? null : h('div', { className: 'tb-section-head' },
                        h('span', {
                          className: 'tb-level',
                          'data-level': levelOf(group.section),
                          title: t('level.hint'),
                        }, t('level.' + levelOf(group.section))),
                        h('span', { className: 'tb-candidate-section' }, group.section)),
                      h('div', { className: 'tb-cards' },
                        group.tasks.map((task) => h(TaskCard, {
                          key: task.key, t, board, task, actions,
                        }))))))))
              : h(CandidateReview, { t, actions, pending: state.pendingImport })))
      )
    }

    function CompletionPrompt(props) {
      const t = props.t
      const actions = props.actions
      const store = props.store
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot)
      const pending = pendingConfirmations()
      if (pending.length === 0) return null
      const first = pending[0]
      const heading = t('prompt.overlay', { task: first.content === '' ? first.boardName : first.content })
      return h(React.Fragment, null,
        h('style', null, CSS),
        // The card is not modal, so it carries no dialog role; the sentence is
        // the live region and the buttons stay ordinary buttons.
        h('div', { className: 'tb-overlay', role: 'group', 'aria-label': heading },
          h('div', { role: 'status' }, heading),
          pending.length > 1 ? h('div', { className: 'tb-meta' }, t('prompt.more', { count: pending.length - 1 })) : null,
          h('div', { className: 'tb-row-actions' },
            h('button', {
              type: 'button', className: 'tb-btn tb-btn-primary',
              onClick: () => { actions.resolveDispatch(first.boardId, first.taskKey, 'completed') },
            }, t('task.confirm.completed')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(first.boardId, first.taskKey, 'in_progress') },
            }, t('task.confirm.inProgress')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => { actions.resolveDispatch(first.boardId, first.taskKey, 'ignored') },
            }, t('task.confirm.ignore')),
            h('button', {
              type: 'button', className: 'tb-btn',
              onClick: () => {
                actions.setScope(null)
                actions.selectBoard(first.boardId)
                actions.openBoard(first.boardId)
              },
            }, t('prompt.openBoard')),
            h('button', {
              type: 'button', className: 'tb-btn',
              style: { marginLeft: 'auto' },
              onClick: () => { actions.resolveDispatch(first.boardId, first.taskKey, null) },
            }, t('prompt.dismiss'))))
      )
    }

    // ------------------------------------------------------------- the plugin
    /**
     * Register the board page, its panel-list row, the workspace menu entry and
     * the completion prompt, and keep the dispatched sessions' status settled.
     * @param ctx - the browser plugin context.
     */
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'task-board: dictionaries')
      const t = ctx.locale.bind(NS)
      const timers = new Set()
      const controllers = new Set()
      // One-click clearing must stay recoverable, so the notice can undo it.
      let clearedBackup = {}

      function later(fn, ms) {
        const handle = window.setTimeout(() => { timers.delete(handle); fn() }, ms)
        timers.add(handle)
        return handle
      }

      function sessionSummary(sessionId) {
        const list = ctx.sessions.list.getSnapshot()
        return list.byId !== undefined ? list.byId[sessionId] : undefined
      }
      function workspaceItems() {
        const snapshotValue = ctx.workspaces.list.getSnapshot()
        return Array.isArray(snapshotValue.items) ? snapshotValue.items : []
      }
      function mainSessionId() {
        const list = ctx.sessions.list.getSnapshot()
        const byId = list.byId !== undefined ? list.byId : {}
        for (const id of Object.keys(byId)) {
          const summary = byId[id]
          if (summary !== undefined && summary.retainedBy !== undefined && (summary.retainedBy.mainView || 0) > 0) return id
        }
        return null
      }
      function resolveSessionWorkspace(sessionId) {
        const items = workspaceItems()
        for (const workspace of items) {
          if (Array.isArray(workspace.sessionIds) && workspace.sessionIds.indexOf(sessionId) >= 0) return workspace
        }
        const summary = sessionSummary(sessionId)
        const cwd = summary !== undefined && typeof summary.cwd === 'string' ? summary.cwd : undefined
        if (cwd !== undefined) {
          const normalized = normalizePath(cwd)
          for (const workspace of items) {
            if (normalizePath(workspace.path) === normalized) return workspace
          }
        }
        return undefined
      }
      function sessionTitle(sessionId) {
        const summary = sessionSummary(sessionId)
        if (summary !== undefined && typeof summary.displayTitle === 'string' && summary.displayTitle !== '') return summary.displayTitle
        return shortId(sessionId)
      }

      /**
       * Page one Session's log backwards over the existing session Remote until
       * `pick` accepts an event, or the bounded scan runs out. `exhausted`
       * separates "this log has nothing like that" from "the scan ran out of
       * pages", which are different answers for the user.
       */
      async function scanBackwards(sessionId, pick, signal) {
        let beforeSeq
        for (let page = 0; page < MAX_PAGES; page += 1) {
          const request = { address: { kind: 'session', sessionId }, maxMessages: PAGE_MESSAGES }
          if (beforeSeq !== undefined) request.beforeSeq = beforeSeq
          const result = await ctx.remote.session.events(request, signal)
          if (result === null || result === undefined || result.ok !== true) {
            throw result !== null && result !== undefined && result.error !== undefined
              ? result.error
              : new Error('session read failed')
          }
          const value = result.value
          const records = Array.isArray(value.records) ? value.records : []
          let lowest
          let found = null
          for (const record of records) {
            const event = record !== null && typeof record === 'object' ? record.event : undefined
            if (event === null || typeof event !== 'object') continue
            if (typeof event.seq === 'number') lowest = lowest === undefined ? event.seq : Math.min(lowest, event.seq)
            if (pick(event)) found = event
          }
          if (found !== null) return { event: found, exhausted: false }
          if (value.hasMore !== true || lowest === undefined || lowest <= 0) {
            return { event: null, exhausted: false }
          }
          beforeSeq = lowest
        }
        return { event: null, exhausted: true }
      }

      function readNewestTodoWrite(sessionId, signal) {
        return scanBackwards(sessionId, (event) => event.type === 'todo/write', signal)
      }

      function readNewestFinalReply(sessionId, signal) {
        return scanBackwards(
          sessionId,
          (event) => event.type === 'assistant/message' && assistantTextOf(event).trim() !== '',
          signal,
        )
      }

      /**
       * Read the newest task list(s) the requested source asks for: the agent's
       * own `todo_write` plan, the to-dos stated in its final reply, or both.
       */
      async function readSources(sessionId, source, signal) {
        const out = { plan: null, report: null, planExhausted: false, reportExhausted: false }
        if (source !== 'report') {
          const found = await readNewestTodoWrite(sessionId, signal)
          out.planExhausted = found.exhausted
          if (found.event !== null) {
            out.plan = { items: itemsOf(found.event), seq: found.event.seq, time: found.event.time }
          }
        }
        if (source !== 'plan') {
          const found = await readNewestFinalReply(sessionId, signal)
          out.reportExhausted = found.exhausted
          if (found.event !== null) {
            const text = assistantTextOf(found.event)
            out.report = { items: parseReportTasks(text), seq: found.event.seq, time: found.event.time }
          }
        }
        return out
      }

      /** Every item either source yielded; the board's selection decides display. */
      function itemsFrom(sources) {
        const plan = sources.plan === null ? [] : sources.plan.items
        const report = sources.report === null ? [] : sources.report.items
        const planKeys = new Set(plan.map((item) => item.key))
        return plan.concat(report.filter((item) => !planKeys.has(item.key)))
      }

      function newestTimeOf(sources) {
        return Math.max(
          sources.plan === null ? 0 : sources.plan.time || 0,
          sources.report === null ? 0 : sources.report.time || 0,
        )
      }

      function setBoard(boardId, mutate) {
        const boards = snapshot.boards.map((board) => (board.id === boardId ? mutate(board) : board))
        commitBoards(boards)
      }
      function setTaskCache(boardId, value) {
        patch({ tasks: Object.assign({}, snapshot.tasks, { [boardId]: value }) })
      }

      /**
       * Persist the board a reviewed import produced. A board only shows inside
       * its own scope, so an import landing in another workspace widens the scope
       * instead of hiding its own result.
       */
      function commitBoard(input, sources, selected) {
        const sessionId = input.sessionId
        const workspace = input.workspaceId === null || input.workspaceId === undefined
          ? resolveSessionWorkspace(sessionId)
          : workspaceItems().find((row) => row.workspaceId === input.workspaceId)
        const name = String(input.name || '').trim()
        const board = {
          id: 'board-' + randomId(),
          name: name !== '' ? name : sessionTitle(sessionId),
          workspaceId: workspace === undefined ? null : workspace.workspaceId,
          workspacePath: workspace === undefined ? null : workspace.path,
          sourceSessionId: sessionId,
          source: input.source,
          selected: Array.isArray(selected) ? selected : [],
          createdAt: Date.now(),
          status: {},
          dispatch: {},
        }
        const boards = snapshot.boards.concat([board])
        persistBoards(boards)
        const scoped = snapshot.scopeWorkspaceId
        const visible = scoped === null || board.workspaceId === scoped
        patch({
          boards,
          activeBoardId: board.id,
          pendingImport: null,
          notice: null,
          scopeWorkspaceId: visible ? scoped : board.workspaceId,
          tasks: Object.assign({}, snapshot.tasks, {
            [board.id]: {
              phase: 'ready', items: itemsFrom(sources), writtenAt: newestTimeOf(sources), error: null,
            },
          }),
        })
        return true
      }

      async function importBoard(input) {
        const sessionId = String(input.sessionId || '').trim()
        if (sessionId === '') return false
        const source = input.source === 'report' || input.source === 'both' ? input.source : 'plan'
        const controller = new AbortController()
        controllers.add(controller)
        patch({ notice: null, pendingImport: null })
        try {
          const sources = await readSources(sessionId, source, controller.signal)
          const planItems = sources.plan === null ? [] : sources.plan.items
          const reportItems = sources.report === null ? [] : sources.report.items
          if (source === 'plan' && sources.plan === null) {
            patch({
              notice: { text: t(sources.planExhausted ? 'notice.scanLimit' : 'notice.noTasks'), tone: 'error' },
            })
            return false
          }
          if (source !== 'plan' && sources.report === null) {
            patch({
              notice: {
                text: t(sources.reportExhausted ? 'notice.scanLimit' : 'notice.noReport'),
                tone: 'error',
              },
            })
            return false
          }
          if (planItems.length === 0 && reportItems.length === 0) {
            patch({ notice: { text: t('notice.noCandidates'), tone: 'error' } })
            return false
          }
          if (reportItems.length === 0) {
            // Nothing to review: the plan alone already answers the request.
            return commitBoard(Object.assign({}, input, { sessionId, source }), sources, [])
          }
          // A final reply is prose, so its candidates are a guess: the user
          // picks which of them become cards before any card exists.
          patch({
            pendingImport: {
              sessionId,
              name: String(input.name || '').trim(),
              workspaceId: input.workspaceId === null || input.workspaceId === undefined
                ? null
                : input.workspaceId,
              source,
              sources,
            },
          })
          return true
        } catch (error) {
          const key = failureKeyOf(error)
          patch({
            notice: {
              text: key === null ? t('notice.importFailed', { message: messageOf(error) }) : t(key),
              tone: 'error',
            },
          })
          return false
        } finally {
          controllers.delete(controller)
        }
      }

      /** Commit the candidates the user picked in the review step. */
      function createBoard(input) {
        const pending = snapshot.pendingImport
        if (pending === null) return false
        const selected = Array.isArray(input.selected) ? input.selected : []
        if (selected.length === 0) {
          patch({ notice: { text: t('review.noneSelected'), tone: 'error' } })
          return false
        }
        return commitBoard(
          {
            sessionId: pending.sessionId,
            name: pending.name,
            workspaceId: pending.workspaceId,
            source: pending.source,
          },
          pending.sources,
          selected,
        )
      }

      function cancelImport() {
        patch({ pendingImport: null, notice: null })
      }

      async function reloadBoard(boardId) {
        const board = boardOf(snapshot.boards, boardId)
        if (board === null) return
        const controller = new AbortController()
        controllers.add(controller)
        setTaskCache(boardId, Object.assign({}, snapshot.tasks[boardId], { phase: 'loading' }))
        try {
          const sources = await readSources(board.sourceSessionId, board.source, controller.signal)
          const items = itemsFrom(sources)
          if (items.length === 0) {
            setTaskCache(boardId, {
              phase: 'error',
              error: t(board.source === 'plan' ? 'board.noSourceTasks' : 'notice.noCandidates'),
              items: [],
            })
            return
          }
          setTaskCache(boardId, {
            phase: 'ready', items, writtenAt: newestTimeOf(sources), error: null,
          })
        } catch (error) {
          const key = failureKeyOf(error)
          setTaskCache(boardId, {
            phase: 'error',
            error: key === null ? t('notice.readFailed', { message: messageOf(error) }) : t(key),
            items: [],
          })
        } finally {
          controllers.delete(controller)
        }
      }

      function setDispatch(boardId, taskKey, entry) {
        setBoard(boardId, (board) => {
          const dispatch = Object.assign({}, board.dispatch)
          if (entry === null) delete dispatch[taskKey]
          else dispatch[taskKey] = entry
          return Object.assign({}, board, { dispatch })
        })
      }

      /**
       * Claim the Session `uiWorkspace.startSession` opened, which it does not
       * return. A different main-view holder is unambiguous; the same holder
       * counts only when it was a reusable blank — the one startSession may
       * legitimately reuse. Anything else stays unlinked rather than pointing a
       * task at the session the user was already reading.
       */
      function adoptMainSession(boardId, taskKey, beforeMain, beforeBlank, attempt) {
        const current = mainSessionId()
        const acceptable = current !== null
          && (beforeMain === null || current !== beforeMain || beforeBlank === true)
        if (acceptable) {
          setDispatch(boardId, taskKey, { sessionId: current, phase: 'draft', startedAt: Date.now() })
          return
        }
        if (attempt >= ADOPT_ATTEMPTS) {
          setDispatch(boardId, taskKey, { sessionId: null, phase: 'unlinked', startedAt: Date.now() })
          patch({ notice: { text: t('task.dispatch.unlinked'), tone: 'error' } })
          return
        }
        later(
          () => { adoptMainSession(boardId, taskKey, beforeMain, beforeBlank, attempt + 1) },
          ADOPT_INTERVAL_MS,
        )
      }

      function startTask(boardId, taskKey) {
        const board = boardOf(snapshot.boards, boardId)
        if (board === null) return
        const task = tasksOf(board).find((item) => item.key === taskKey)
        if (task === undefined) return
        const beforeMain = mainSessionId()
        const beforeSummary = beforeMain === null ? undefined : sessionSummary(beforeMain)
        const beforeBlank = beforeSummary === undefined ? undefined : beforeSummary.blank === true
        const prompt = t('dispatch.prompt', { task: task.content, session: board.sourceSessionId })
        try {
          ctx.uiWorkspace.startSession(
            board.workspaceId === null ? undefined : board.workspaceId,
            { prompt, whenDraftExists: 'append' },
          )
        } catch (error) {
          patch({ notice: { text: t('notice.dispatchFailed', { message: messageOf(error) }), tone: 'error' } })
          return
        }
        setDispatch(boardId, taskKey, { sessionId: null, phase: 'adopting', startedAt: Date.now() })
        adoptMainSession(boardId, taskKey, beforeMain, beforeBlank, 0)
      }

      function setStatus(boardId, taskKey, status) {
        setBoard(boardId, (board) => {
          const next = Object.assign({}, board.status)
          next[taskKey] = status
          return Object.assign({}, board, { status: next })
        })
      }

      function resolveDispatch(boardId, taskKey, outcome) {
        setBoard(boardId, (board) => {
          const dispatch = Object.assign({}, board.dispatch)
          const current = dispatch[taskKey]
          if (current === undefined) return board
          dispatch[taskKey] = Object.assign({}, current, { confirmed: true })
          const status = Object.assign({}, board.status)
          if (outcome !== null) status[taskKey] = outcome
          return Object.assign({}, board, { dispatch, status })
        })
      }

      function clearDispatch(boardId, taskKey) { setDispatch(boardId, taskKey, null) }

      /**
       * Empty one board's task list. The tasks themselves live in the source
       * session's log, so what is cleared here is this board's own side: the
       * list it holds, the status marks and the dispatch links. The board, its
       * source and the candidates the user picked all stay, so `Read again`
       * brings the same list back.
       */
      function clearBoardTasks(boardId) {
        const board = boardOf(snapshot.boards, boardId)
        if (board === null) return
        const cached = snapshot.tasks[boardId]
        if (cached !== undefined && cached.phase === 'cleared') return
        clearedBackup = Object.assign({}, clearedBackup, {
          [boardId]: { cache: cached, status: board.status, dispatch: board.dispatch, notice: snapshot.notice },
        })
        const boards = snapshot.boards.map((row) => (row.id === boardId
          ? Object.assign({}, row, { status: {}, dispatch: {} })
          : row))
        commitBoards(boards)
        patch({
          tasks: Object.assign({}, snapshot.tasks, {
            [boardId]: { phase: 'cleared', items: [], writtenAt: 0, error: null },
          }),
          notice: {
            text: t('notice.cleared', { name: board.name }),
            tone: 'info',
            undoBoardId: boardId,
          },
        })
      }

      function undoClear(boardId) {
        const backup = clearedBackup[boardId]
        if (backup === undefined) return
        const next = Object.assign({}, clearedBackup)
        delete next[boardId]
        clearedBackup = next
        const boards = snapshot.boards.map((row) => (row.id === boardId
          ? Object.assign({}, row, { status: backup.status, dispatch: backup.dispatch })
          : row))
        commitBoards(boards)
        const tasks = Object.assign({}, snapshot.tasks)
        if (backup.cache === undefined) delete tasks[boardId]
        else tasks[boardId] = backup.cache
        patch({ tasks, notice: backup.notice })
      }

      function deleteBoard(boardId) {
        const boards = snapshot.boards.filter((board) => board.id !== boardId)
        const tasks = Object.assign({}, snapshot.tasks)
        delete tasks[boardId]
        persistBoards(boards)
        patch({
          boards,
          tasks,
          activeBoardId: snapshot.activeBoardId === boardId ? (boards.length > 0 ? boards[0].id : null) : snapshot.activeBoardId,
        })
      }

      const actions = {
        close: () => { ctx.layout.selectPanel(null) },
        openSession: (sessionId) => { ctx.uiWorkspace.openSession(sessionId) },
        selectBoard: (boardId) => { patch({ activeBoardId: boardId }) },
        setScope: (workspaceId) => { patch({ scopeWorkspaceId: workspaceId }) },
        dismissNotice: () => { patch({ notice: null }) },
        importBoard,
        createBoard,
        cancelImport,
        reloadBoard,
        clearBoardTasks,
        undoClear,
        deleteBoard,
        startTask,
        setStatus,
        resolveDispatch,
        clearDispatch,
        openBoard: () => { ctx.layout.selectPanel(PANEL_ID) },
      }

      // The dispatched Session's running edge settles its task: draft -> running
      // when the user sends, running -> done when that turn ends. A send and a
      // short turn can both fold into one snapshot, so a draft that is no longer
      // blank and no longer running is finished too.
      ctx.effect(() => {
        const check = () => {
          const list = ctx.sessions.list.getSnapshot()
          const byId = list.byId !== undefined ? list.byId : {}
          let changed = false
          const settled = []
          const boards = snapshot.boards.map((board) => {
            const dispatch = board.dispatch !== undefined && board.dispatch !== null ? board.dispatch : {}
            let next = null
            for (const key of Object.keys(dispatch)) {
              const entry = dispatch[key]
              if (entry === null || typeof entry !== 'object' || entry.sessionId === null) continue
              const summary = byId[entry.sessionId]
              if (summary === undefined) continue
              if (entry.phase === 'draft' && summary.running === true) {
                next = next === null ? Object.assign({}, dispatch) : next
                next[key] = Object.assign({}, entry, { phase: 'running', ranAt: Date.now() })
              } else if (entry.phase === 'running' && summary.running === false) {
                next = next === null ? Object.assign({}, dispatch) : next
                next[key] = Object.assign({}, entry, { phase: 'done', endedAt: Date.now() })
                settled.push(board.id)
              } else if (entry.phase === 'draft' && summary.running === false && summary.blank === false) {
                next = next === null ? Object.assign({}, dispatch) : next
                next[key] = Object.assign({}, entry, { phase: 'done', endedAt: Date.now() })
                settled.push(board.id)
              }
            }
            if (next === null) return board
            changed = true
            return Object.assign({}, board, { dispatch: next })
          })
          if (changed) {
            commitBoards(boards)
            // The prompt must name the task even when the board page was never
            // opened, so settle each freshly finished board's list once here.
            for (const boardId of settled) {
              if (snapshot.tasks[boardId] === undefined) reloadBoard(boardId)
            }
          }
        }
        const unsubscribe = ctx.sessions.list.subscribe(check)
        check()
        return () => { unsubscribe() }
      }, 'task-board: dispatch watcher')

      ctx.effect(() => {
        return () => {
          for (const handle of Array.from(timers)) window.clearTimeout(handle)
          timers.clear()
          for (const controller of Array.from(controllers)) controller.abort()
          controllers.clear()
        }
      }, 'task-board: pending work')

      ctx.effect(() => ctx.contextMenus.register({
        id: 'task-board.workspace',
        target: 'workspace',
        order: 30,
        resolve: (target) => [{
          id: 'open-task-board',
          label: t('menu.open'),
          run: () => {
            patch({ scopeWorkspaceId: target === null || target === undefined ? null : target.workspaceId })
            ctx.layout.selectPanel(PANEL_ID)
          },
        }],
      }), 'task-board: workspace menu')

      // The command is optional: a profile without the shortcuts service keeps
      // the board usable from its menu and panel row.
      ctx.inject(['shortcuts'], (scope) => {
        scope.effect(() => {
          try {
            const dispose = scope.shortcuts.register({
              id: 'task-board.open',
              label: () => t('shortcut.open'),
              aliases: ['task board', 'tasks', 'todo board', '任务看板', '看板'],
              // Mod+Alt+T on Desktop and Mod+Shift+T on Web follow the shipped
              // convention, and neither combination is claimed by a built-in
              // command. Web on Linux accepts editable bindings only on the
              // three combinations its platform allows, so it stays unbound.
              defaults: {
                'desktop:macos': { code: 'KeyT', modifiers: ['primary', 'alt'] },
                'desktop:windows': { code: 'KeyT', modifiers: ['primary', 'alt'] },
                'desktop:linux': { code: 'KeyT', modifiers: ['primary', 'alt'] },
                'web:macos': { code: 'KeyT', modifiers: ['primary', 'shift'] },
                'web:windows': { code: 'KeyT', modifiers: ['primary', 'shift'] },
              },
              regions: ['page', 'editable', 'terminal'],
              modals: [],
              resolve: () => ({
                status: 'handled',
                run: () => { ctx.layout.selectPanel(PANEL_ID) },
              }),
            })
            // An unbound default is invisible in the UI, so leave a trail.
            const entry = scope.shortcuts.catalog.getSnapshot()
              .find((row) => row.id === 'task-board.open')
            if (entry === undefined || entry.binding === null) {
              if (scope.logger !== undefined) {
                scope.logger.info('task-board: shortcut registered without an effective binding')
              }
            }
            return dispose
          } catch (error) {
            // A refused default combination must not take the whole plugin down.
            if (scope.logger !== undefined) scope.logger.warn('task-board: shortcut registration was refused', error)
            return () => {}
          }
        }, 'task-board: shortcut')
      })

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
        inject: () => ({ actions, store: { subscribe: subscribeToStore, getSnapshot } }),
      }, TaskBoardPage))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'task-board.prompt',
        order: 90,
        locale: NS,
        inject: () => ({ actions, store: { subscribe: subscribeToStore, getSnapshot } }),
      }, CompletionPrompt))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 20,
        locale: NS,
        label: () => t('panel.label'),
      }, PanelIcon))
    }

    return {
      inject: [
        'slots', 'locale', 'contextMenus', 'layout', 'uiWorkspace',
        'sessions', 'workspaces', 'remote', 'remote.session',
      ],
      apply,
    }
  },
})
