# dsh-plugin-workspace-jump

A workspace jump rail for the [DeepSeek Harness](https://github.com/deepseek-ai) sidebar.

Every registered workspace becomes one segment of a single narrow ribbon docked at the
left edge of the sidebar's session list. **Rest the pointer on a segment and the sidebar
jumps to that workspace's group** — no click, no scrolling up and down a long list.

[跳转到中文说明](#中文说明)

## Install

**From the plugin index** (recommended): turn on the experimental **Custom plugin
indexes** bundle in DSH, then open **Plugins → Discover → Add index source** and add:

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-workspace-jump@main/index.json
```

Then find **Workspace jump rail** in the list and install it.

**As a bundle**: this package declares `dsh.bundle.patch` and `dsh.client`, so it can
also be installed directly.

- **Through DSH**: install the bundle named `dsh-plugin-workspace-jump` with the plugin
  manager (`install_bundle` with this package name), or point it at a local checkout of
  this directory. Changes apply to every session in the profile and survive a restart.
- **Requirements**: DeepSeek Harness `0.3.0-rc.4` or a compatible later release (see
  `engines.dsh`). The client half target is `web`, which covers the Desktop renderer and
  the browser client.

## What it does

- **One ribbon, not a list.** The rail is a single rounded outline whose inner segments
  touch each other, so it reads as one object. Segment length follows the workspace's
  session count (capped at five sessions) and the lengths are scaled to always fill the
  rail exactly; a workspace with no sessions keeps a small faint segment.
- **Hover jumps.** Resting the pointer on a segment for 160 ms jumps to that workspace's
  group. A pointer merely crossing the rail does not jump, and leaving the segment
  cancels the pending jump. Clicking a segment, or pressing Enter/Space on a focused one,
  jumps immediately. Tab focus only highlights a segment.
- **The jump lands on the group.** Collapsed ancestors are expanded first (Workspace Tree
  grouping), the target group is expanded, its header row is scrolled to the top of
  whichever list scroller is active, and a 1.2 s highlight marks the row. A jump that
  cannot land (flat "one list" grouping, an active sidebar search, an archived-only
  filter, or more than eight nested ancestors) is marked on the segment with a warning
  outline and announced to assistive technology, and any ancestor it expanded is folded
  back.
- **It knows where you are.** The segment of the workspace that holds the current session
  is drawn at full strength; the rest sit at 55%, and the hovered segment comes up to full
  strength.
- **Its own gutter.** The workspace toolbar and the session list are padded 28 px to the
  right of the rail, so no segment sits under a folder icon, a title or a row action.
- **Ancient-colour palette.** Segments cycle through 胭脂, 赭石, 秋香, 竹青, 黛青, 群青, 绛紫
  and 青碧, with lighter tones in the dark colour scheme. This literal palette is the
  plugin's intended look; borders, text, focus rings and state colours stay on DSH theme
  tokens, and nothing depends on the palette for meaning.
- **Localized.** English and Chinese strings ship in the client half; other locales fall
  back to English.

## Limits

- It is a jump affordance, not a filter: it never hides, sorts or reorders sessions.
- No keyboard shortcut is registered; segments are reachable with Tab.
- The rail and its position come from the shipped session list's published markers
  (`[data-sidebar-list-area]`, `[data-sidebar-workspace-header]`, `[data-sidebar-scrollport]`)
  and the workspace group row key. A future DSH release that renames those markers
  disables the rail's jump (and its gutter) without affecting the rest of the sidebar.
- The rail is hidden while the sidebar is the collapsed 56 px rail, and while the window
  is narrow enough that DSH turns the sidebar into the drawer overlay (the drawer mask
  sits above the frame overlay layer).
- Jumping expands groups, and DSH persists that expansion exactly as a manual click would.
- Only English and Chinese strings are shipped.

## Development

- `client.js` is the browser half, loaded through `window.__ModuleLoader__.load`. It
  registers one `shell.overlay` entry and renders it through the frame's document portal.
- The rail calibrates its own placement after every layout commit: it compares where it
  landed with the list area it aims at and folds the difference back in, so a host change
  that moves the fixed layer cannot push it off the list. Corrections are reported to the
  browser console only; nothing is drawn over the sidebar.
- `index.js` is the host half and registers nothing.
- `cordis.patch.yml` inserts the single plugin row.

## License

MIT. See [LICENSE](./LICENSE).

---

## 中文说明

给 DeepSeek Harness 侧栏加一条**工作区跳转条**：每个已注册的工作区是这条窄色带里的一段，
鼠标**停在**某一段上，侧栏就立刻跳到对应的工作区分组 —— 不用点击，也不用在长列表里上下翻找。

**安装**：这是个 DSH bundle（`package.json` 里声明了 `dsh.bundle.patch` 和 `dsh.client`）。

**从插件索引安装（推荐）**：在 DSH 插件页开启实验功能 **Custom plugin indexes**，打开
**Discover → Add index source**，粘贴：

```text
https://cdn.jsdelivr.net/gh/xingyingg/dsh-plugin-workspace-jump@main/index.json
```

然后在列表里找到 **工作区跳转条** 安装即可。

**作为 bundle 直接安装**：用插件管理器以包名 `dsh-plugin-workspace-jump` 安装
（`install_bundle`），或者把它指向本目录的本地检出；改动对所有会话生效并跨重启保留。
要求 DSH `0.3.0-rc.4` 或兼容的更高版本。

**它做什么**

- **一整条而不是一堆块**：外圈只有一个圆角框，内部各段紧贴，看起来是一整条色带。段长按该工作区
  的会话数分配（封顶 5 个会话），并且总和精确填满轨道；没有会话的工作区保留一小段淡色。
- **悬停即跳**：鼠标在某一段上停留 160ms 就跳到该工作区分组；只是扫过轨道不会跳，移开则取消待跳。
  点击该段、或聚焦后按 Enter/空格，也会立刻跳。Tab 聚焦只做高亮、不自动跳。
- **跳转落点**：先展开被折叠的上层分组（「Workspace Tree」嵌套分组时），再展开目标分组，把它的
  分组行滚到当前生效的列表滚动区顶部，并用 1.2 秒高亮标出。跳不过去时（「单列表」分组、侧栏搜索
  未清空、仅显示已归档、或嵌套超过八层祖先），会在该段上描一圈橙色警示边并给读屏播报，同时把它
  在失败前展开过的祖先分组折回去。
- **知道你在哪**：当前会话所在工作区的那一段是满色，其余是 55% 浓度，鼠标悬停的那一段也变满色。
- **自带让位间距**：工作区工具条和会话列表整体右移 28px，所以色块不会压住文件夹图标、标题或行内按钮。
- **古风配色**：各段依次使用 胭脂、赭石、秋香、竹青、黛青、群青、绛紫、青碧，深色主题下换成同色系的浅色档；
  描边、文字、焦点环和状态色仍使用主题 token，配色不承担语义。
- **本地化**：客户端内置中英文文案，其他语言回退英文。

**已知限制**

- 它是跳转入口，不是筛选器：不会隐藏、排序或重排会话。
- 未注册快捷键；色段可用 Tab 到达。
- 轨道位置与跳转依赖宿主会话列表公开的 DOM 标记（`[data-sidebar-list-area]`、`[data-sidebar-workspace-header]`、
  `[data-sidebar-scrollport]`）以及工作区分组行键；将来若这些标记被改名，跳转与让位间距会失效，但不会影响侧栏其他部分。
- 侧栏收起为 56px 窄栏时、以及窗口窄到 DSH 把侧栏变成抽屉浮层时（抽屉遮罩的层级高于浮层），轨道会整体隐藏。
- 跳转会展开分组，DSH 会像手动点击一样持久化这个展开状态。
- 只内置中英文文案。

**许可证**：MIT，见 [LICENSE](./LICENSE)。
