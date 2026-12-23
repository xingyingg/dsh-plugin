# DeepSeek 悬浮即开会话

把鼠标停在 DSH 侧栏「工作区」列表的会话行上约 **150 毫秒**，这个会话就会打开 —— 切换对话不必再按第二次鼠标。

> 这是**悬停即切换**，不是点击，也没有撤销：指针停住就会改变主区域。这一等待短于宿主自己的悬停卡片（约 800 毫秒），所以停在非当前行上会先切换，该行的悬浮预览（标题、目录、相对时间、状态、定时任务）不再出现。

## 安装

在 DSH 的插件页开启实验功能 **Custom plugin indexes**，打开 **Discover → Add index source**，添加下面的索引地址，然后找到 **DeepSeek 悬浮即开会话** 并安装：

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-deepseek-hover-open-session@main/index.json
```

`@main` 会跟随仓库更新；需要固定版本时改用带标签的地址：

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-deepseek-hover-open-session@v0.1.0/index.json
```

当前版本要求 DSH `^0.3.0-rc.4`。源码仓库：[xingyingg/dsh-plugin-deepseek-hover-open-session](https://github.com/xingyingg/dsh-plugin-deepseek-hover-open-session)。

## 用法

1. 在侧栏工作区区域（分组视图或「在一个列表中」）里，把指针**移动到**某个会话行上。
2. 在该行停住约 150 毫秒，它就经自己的点击处理器打开，主区域切到那个会话。
3. 指针在倒计时结束前离开该行，等待立即取消；一路扫过列表不会连续切换。

## 行为与边界

- **必须是指针自己移动到行上。** 计时只在行上的 `mousemove` 之后开始。列表因打开会话而重排、新行滑到静止指针下、用滚轮或滚动条滚动列表，都不会开始计时；列表重排后停在同一行上的指针需要再动一下才会重新计时。
- **只对能打开的会话行生效。** 当前已选中的那一行、已归档的行（点击本来会被拒绝并提示）、以及行菜单已打开的行都会跳过。
- **行尾控件优先。** 指针停在「…」菜单、置顶/归档等悬停按钮上时不会打开该行，这些按钮和菜单照常可用；指针离开这些控件回到行身时会重新计时。
- **会取消的情况：** 指针离开该行、按下任意鼠标键、开始拖拽、滚动列表或滚轮、窗口失去焦点、页面被隐藏，或计时结束时该行已不在指针下。
- **走的是宿主的打开路径。** 插件调用该行自己的点击处理器，与鼠标点击共用同一个 `onOpen` 路径；它不模拟完整的按下手势，不产生 `pointerdown`/`mouseup`，也不会移动键盘焦点（真实点击会聚焦该行）。
- **搜索模式的结果列表不生效。** 侧栏搜索框有内容时列表换成搜索结果视图，那里的行由另一套渲染提供，本插件不参与。
- **不影响其他操作方式。** 触摸、键盘（Tab + Enter/空格）和快捷键的会话切换保持原样；插件不改变列表数据，不写入任何会话内容。
- **关掉插件**（Plugins 页停用即可）后，列表恢复为只能点击打开。

## 已知依赖

插件通过宿主已声明的槽位 `sidebar.workspaces.session.row.action` 为每一行挂一个不可见条目（`display: none`，不占布局），再从该条目向上找到所属会话行：优先用槽位提供的 `sessionId` 匹配 `data-row-key="session:<id>"`，匹配不到时退回 `data-row-key^="session:"` 或 `role="treeitem"`。可打开性来自行上的 `aria-selected`、`aria-description`，以及行内菜单触发按钮的 `data-context-menu-trigger` + `aria-expanded`。宿主若同时改动这些标记，插件会安静地不生效，而不会去打开无关元素。

## 开发

这是 DSH bundle：Host 入口是 [index.js](./index.js)（不注册任何东西），浏览器入口是 [client.js](./client.js)。浏览器入口只使用 `sidebar.workspaces.session.row.action` 槽位、宿主提供的 React、以及上面列出的行标记；不加载任何其他 DSH Client 包，不新增样式表，也不写 DOM。

---

# DeepSeek hover-to-open session

Rest the pointer on a session row of the sidebar's **Workspaces** list for about **150 ms** and that session opens, so switching conversations needs no second press.

> This is **hover-to-switch, not a click**, and it cannot be undone: a resting pointer changes the main area. The wait is shorter than the host's own hover card (about 800 ms), so resting on a row that is not current switches first and that row's hover preview (title, directory, relative time, status, scheduled tasks) no longer appears.

## Install

In DSH's plugin page, enable the experimental **Custom plugin indexes** feature, open **Discover → Add index source**, add the index URL below, then find **DeepSeek 悬浮即开会话** (DeepSeek hover-to-open session) and install it:

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-deepseek-hover-open-session@main/index.json
```

`@main` follows the repository; for a pinned version use the tagged URL:

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-deepseek-hover-open-session@v0.1.0/index.json
```

This version requires DSH `^0.3.0-rc.4`. Source repository: [xingyingg/dsh-plugin-deepseek-hover-open-session](https://github.com/xingyingg/dsh-plugin-deepseek-hover-open-session).

## Usage

1. In the sidebar's Workspaces area (grouped view or "In one list"), **move** the pointer onto a session row.
2. Rest there for about 150 ms; the row opens through its own click handler and the main area switches to that session.
3. Moving the pointer off the row before the wait ends cancels it, so sweeping across the list does not switch repeatedly.

## Behaviour and limits

- **The pointer must move onto the row.** The wait starts only after a `mousemove` on that row. A list reflow (opening a session can move rows, including one sliding under a still pointer), a scrollbar drag, or wheel scrolling never starts the wait; after a reflow, a pointer already resting on a row must move again to start over.
- **Only openable rows are triggered.** The current row, archived rows (whose click is refused with a notice) and rows whose own menu is open are skipped.
- **The row's own controls win.** Resting on the "…" menu or on a pin/archive hover button does not open the row; those stay usable, and returning to the row body restarts the wait.
- **Cancelled by:** moving off the row, pressing any mouse button, starting a drag, scrolling the list or the wheel, the window losing focus, the page being hidden, or the row no longer being under the pointer when the wait ends.
- **It uses the host's open path.** The plugin calls that row's own click handler, sharing the same `onOpen` path as a mouse click; it does not reproduce a full press gesture, emits no `pointerdown`/`mouseup`, and does not move keyboard focus (a real click focuses the row).
- **Search mode is not affected.** While the sidebar search box has a query, the list becomes the search-results view, whose rows come from another renderer and are not handled by this plugin.
- **Other input is unchanged.** Touch, keyboard (Tab + Enter/Space) and shortcut navigation behave as before; the plugin changes no list data and writes nothing into any session.
- **Turning the plugin off** (disable it in the Plugins page) restores click-only opening.

## Known dependencies

The plugin contributes one invisible entry per row through the host-declared `sidebar.workspaces.session.row.action` slot (`display: none`, so it adds no layout) and walks up from that entry to its session row: it prefers the slot's own `sessionId` matched against `data-row-key="session:<id>"`, and falls back to `data-row-key^="session:"` or `role="treeitem"`. Openability comes from the row's `aria-selected` and `aria-description`, plus the in-row menu trigger's `data-context-menu-trigger` and `aria-expanded`. If the host changes all of those markers, the plugin stops working quietly instead of opening an unrelated element.

## Development

This is a DSH bundle: the Host entry is [index.js](./index.js) (registers nothing) and the browser entry is [client.js](./client.js). The browser entry uses only the `sidebar.workspaces.session.row.action` slot, the host's React, and the row markers listed above; it loads no other DSH Client package, adds no stylesheet, and writes no DOM.
