window.__ModuleLoader__.load({
  id: 'dsh-plugin-pm-question-share',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'pmQuestionShare'

    const zh = {
      'dock.label': '分享给产品经理',
      'dock.aria': '把当前问题分享给产品经理',
      'dock.import': '导入回答',
      'dialog.title': '分享给产品经理',
      'dialog.description': '把当前这 {count} 个问题整理成一份可离线打开的选择问卷，发给产品经理。',
      'dialog.returnHint': '产品经理选好后会把回答发给你。收到后，点问题卡片里的「导入回答」预览并确认提交。',
      'dialog.note.label': '附言（可选）',
      'dialog.note.placeholder': '例如：这几个点需要你确认，选好后把回答发给我。',
      'dialog.preview.label': '产品经理将看到的问题',
      'dialog.preview.optionCount': '{count} 个选项',
      'dialog.preview.freeText': '自由填写',
      'dialog.privacy': '文件只保存在本机，不会上传；只包含当前问题及说明、选项与描述，以及你的附言；不包含对话历史或工作区文件。',
      'dialog.timerHeld': '本题的倒计时已暂停，提交答案前可以安心等产品经理回复。',
      'dialog.timerOffer': '这道题带倒计时。你可以先暂停倒计时，再慢慢等待或审核。',
      'dialog.holdTimer': '暂停倒计时',
      'dialog.download': '下载问卷 HTML',
      'dialog.cancel': '取消',
      'dialog.close': '关闭',
      'dialog.downloadComplete': '下载完成。可以用下面的按钮打开文件夹。',
      'dialog.downloadRequested': '已开始下载。如果已完成，请在浏览器的下载列表里查看文件。',
      'dialog.downloading': '正在下载…',
      'dialog.downloadCancelled': '已取消下载。',
      'dialog.savedTo': '已保存到：',
      'dialog.openFolder': '打开文件夹',
      'dialog.openFolderFailed': '无法打开文件夹：{message}',
      'dialog.failed': '下载失败，请再试一次。',
      'dialog.fileName': '需求确认问题',
      'dialog.type.single': '单选',
      'dialog.type.multi': '多选',
      'import.title': '导入产品经理的回答',
      'import.description': '把产品经理发回的整段回复粘贴到下面。我们会先展示答案；你确认后才会提交给 agent。',
      'import.pasteLabel': '产品经理的回复（包含导入码）',
      'import.placeholder': '粘贴产品经理发回的整段回复…',
      'import.parse': '解析并预览',
      'import.reviewTitle': '审核并修改答案',
      'import.reviewHint': '以下答案来自产品经理。你可以直接修改，确认无误后再提交给 agent。',
      'import.back': '重新粘贴',
      'import.submit': '确认并提交',
      'import.submitting': '正在提交…',
      'import.error.missing': '没有找到导入码。请粘贴产品经理发回的完整回复。',
      'import.error.invalid': '导入码无法解析，请确认回复没有被截断。',
      'import.error.mismatch': '这不是当前这组问题的回答，或问题已经发生变化。请重新分享当前问题。',
      'import.error.multiple': '发现多条不同的有效导入码。请只保留产品经理最新的一条回复，再粘贴到这里。',
      'import.error.answer': '请为每个问题选择答案或勾选“跳过此题”。',
      'import.error.submit': '提交失败：{message}',
      'import.error.retry': '刚才的提交没有送达，但问题仍可回答。请再次确认提交。',
      'import.unavailable': '当前问题暂时不能提交答案，请稍后再试。',
      'import.confirmNotice': '提交后，等待中的 agent 会立即继续执行；提交后无法在这里撤回。',
      'import.confirmNoticeContinued': '提交后，回答会作为新的用户消息发给 agent；提交后无法在这里撤回。',
      'import.sent': '已发送，等待确认…',
      'page.title': '请帮我确认几个问题',
      'page.eyebrow': '需求确认 · 来自 DeepSeek Harness',
      'page.heading': '请帮我确认几个问题',
      'page.intro': '同事从 DeepSeek Harness 对话里整理了这份问题清单。请选择你的答案，再把结果发回给 TA。',
      'page.scriptWarning': '当前预览可能禁止运行问卷脚本，点击「生成回复」可能没有反应。请点右上角菜单选择「用浏览器打开」，或下载后用 Chrome / Edge 打开本文件。',
      'page.noteLabel': '同事的留言',
      'page.question': '问题 {n}',
      'page.single': '单选',
      'page.multi': '多选',
      'page.recommended': '推荐',
      'page.otherSingle': '其他（填写后将替代上面的选项）',
      'page.otherMulti': '其他或补充说明',
      'page.otherFree': '你的回答',
      'page.customPlaceholder': '可以在这里输入选项之外的答案',
      'page.skip': '跳过此题',
      'page.submit': '生成回复',
      'page.required': '请选择答案或跳过此题',
      'page.resultEyebrow': '回复已生成',
      'page.resultTitle': '把这段回答发回给同事',
      'page.resultIntro': '已经按你的选择整理好。复制下面的全部内容发给同事即可。',
      'page.copy': '复制回答',
      'page.copied': '已复制',
      'page.copyFailed': '复制失败，请手动选中文本后复制',
      'page.back': '返回修改',
      'page.download': '下载回答',
      'page.footer': '答案只保存在当前页面，不会上传。',
      'page.answer': '回答：',
      'page.skipped': '已跳过',
      'page.customPrefix': '补充：',
      'page.join': '、',
      'page.supplement': '；',
      'page.summaryIntro': '以下是我的选择：',
      'page.importHeading': '给 DeepSeek Harness 的导入码（请连同上面的回答一起发回）：',
      'page.answerFilename': '我的回答',
      'page.noOptions': '请直接填写你的回答',
    }

    const en = {
      'dock.label': 'Share with PM',
      'dock.aria': 'Share with PM: share the current questions with your product manager',
      'dock.import': 'Import reply',
      'dialog.title': 'Share with your product manager',
      'dialog.description': 'Turn the current {count} question(s) into an offline choice sheet for your product manager.',
      'dialog.returnHint': 'When your product manager sends their answers back, choose Import reply in the question card to review and submit them.',
      'dialog.note.label': 'Note (optional)',
      'dialog.note.placeholder': 'For example: Please confirm these points and send your choices back to me.',
      'dialog.preview.label': 'Questions your product manager will see',
      'dialog.preview.optionCount': '{count} option(s)',
      'dialog.preview.freeText': 'Free text',
      'dialog.privacy': 'The file stays on this computer and is not uploaded. It contains only the current questions and their details, option text and descriptions, plus your note — no chat history or workspace files.',
      'dialog.timerHeld': 'The countdown for this question has been paused; you can wait for your product manager’s reply before submitting.',
      'dialog.timerOffer': 'This question has a countdown. You can pause it while you wait or review.',
      'dialog.holdTimer': 'Pause countdown',
      'dialog.download': 'Download HTML',
      'dialog.cancel': 'Cancel',
      'dialog.close': 'Close',
      'dialog.downloadComplete': 'Download complete. Use the button below to show the file in its folder.',
      'dialog.downloadRequested': 'Download started. If it has finished, open it from your browser\'s downloads list.',
      'dialog.downloading': 'Downloading…',
      'dialog.downloadCancelled': 'Download cancelled.',
      'dialog.savedTo': 'Saved to: ',
      'dialog.openFolder': 'Open folder',
      'dialog.openFolderFailed': 'Could not open the folder: {message}',
      'dialog.failed': 'Download failed. Please try again.',
      'dialog.fileName': 'pm-questions',
      'dialog.type.single': 'Single choice',
      'dialog.type.multi': 'Multiple choice',
      'import.title': 'Import your product manager’s reply',
      'import.description': 'Paste the full reply from your product manager below. We’ll show the answers for review, and only submit them to the agent after you confirm.',
      'import.pasteLabel': 'Product manager’s reply (including the import code)',
      'import.placeholder': 'Paste the full reply from your product manager…',
      'import.parse': 'Review answers',
      'import.reviewTitle': 'Review and edit the answers',
      'import.reviewHint': 'These answers came from your product manager. You can edit them before submitting them to the agent.',
      'import.back': 'Paste again',
      'import.submit': 'Confirm and submit',
      'import.submitting': 'Submitting…',
      'import.error.missing': 'No import code found. Paste the full reply from your product manager.',
      'import.error.invalid': 'The import code could not be read. Check that the reply was not cut off.',
      'import.error.mismatch': 'This reply is not for the current questions, or the questions changed. Share the current questions again.',
      'import.error.multiple': 'Several different valid import codes were found. Paste only your product manager’s latest reply and try again.',
      'import.error.answer': 'Choose an answer or select “Skip this question” for every question.',
      'import.error.submit': 'Submit failed: {message}',
      'import.error.retry': 'The previous submission wasn’t delivered, but the question is still answerable. Please confirm and submit again.',
      'import.unavailable': 'This question cannot accept an answer right now. Try again shortly.',
      'import.confirmNotice': 'Once submitted, the waiting agent will continue immediately; you cannot undo it here.',
      'import.confirmNoticeContinued': 'Once submitted, the answer is sent to the agent as a new user message; you cannot undo it here.',
      'import.sent': 'Sent, waiting for confirmation…',
      'page.title': 'A few questions to confirm',
      'page.eyebrow': 'REQUIREMENTS CHECK · SHARED FROM DEEPSEEK HARNESS',
      'page.heading': 'Could you help me confirm a few questions?',
      'page.intro': 'A colleague prepared these questions from a DeepSeek Harness conversation. Choose your answers, then send the result back to them.',
      'page.scriptWarning': 'This preview may block the question sheet’s script, so “Build my reply” may not respond. Choose “Open in browser” from the menu, or download the file and open it in Chrome / Edge.',
      'page.noteLabel': 'Note from your colleague',
      'page.question': 'Question {n}',
      'page.single': 'Single choice',
      'page.multi': 'Multiple choice',
      'page.recommended': 'Recommended',
      'page.otherSingle': 'Other (replaces the option above)',
      'page.otherMulti': 'Other or additional notes',
      'page.otherFree': 'Your answer',
      'page.customPlaceholder': 'Type an answer that is not listed above',
      'page.skip': 'Skip this question',
      'page.submit': 'Build my reply',
      'page.required': 'Choose an answer or skip this question',
      'page.resultEyebrow': 'YOUR REPLY IS READY',
      'page.resultTitle': 'Send this reply back to your colleague',
      'page.resultIntro': 'Your choices have been put together below. Copy the whole reply and send it to your colleague.',
      'page.copy': 'Copy reply',
      'page.copied': 'Copied',
      'page.copyFailed': 'Copy failed — please select the text and copy it manually',
      'page.back': 'Edit answers',
      'page.download': 'Download reply',
      'page.footer': 'Your answers stay on this page and are never uploaded.',
      'page.answer': 'Answer: ',
      'page.skipped': 'Skipped',
      'page.customPrefix': 'Additional: ',
      'page.join': ', ',
      'page.supplement': '; ',
      'page.summaryIntro': 'Here are my choices:',
      'page.importHeading': 'Import code for DeepSeek Harness (send it with the answers above):',
      'page.answerFilename': 'my-reply',
      'page.noOptions': 'Please type your answer below',
    }

    const HOST_CSS = `
      .pmq-floating {
        position: fixed;
        right: 18px;
        bottom: 18px;
        max-width: calc(100vw - 36px);
        z-index: 70;
        display: flex;
        justify-content: flex-end;
        pointer-events: none;
        font-family: inherit;
      }
      .pmq-trigger {
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        height: 34px;
        padding: 0 12px 0 10px;
        border: 1px solid var(--dsw-alias-state-warn-primary);
        border-radius: 999px;
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, var(--dsw-alias-bg-layer-1));
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        cursor: pointer;
      }
      .pmq-trigger:hover {
        background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 26%, var(--dsw-alias-bg-layer-1));
      }
      .pmq-trigger:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .pmq-trigger svg { flex: none; }
      .pmq-floating-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
      .pmq-floating[data-pmq-placement="header"] .pmq-trigger {
        height: 28px;
        padding: 0 9px 0 8px;
        gap: 5px;
        font-size: 12px;
      }
      .pmq-floating[data-pmq-placement="header"] .pmq-trigger svg { width: 14px; height: 14px; }
      .pmq-floating[data-pmq-placement="header"] .pmq-floating-actions { gap: 6px; }
      .pmq-dialog {
        width: min(560px, calc(100vw - 32px));
        max-height: min(760px, calc(100vh - 48px));
        margin: auto;
        padding: 0;
        overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 16px;
        background: var(--dsw-alias-bg-overlay);
        color: var(--dsw-alias-label-primary);
        font-family: inherit;
      }
      .pmq-dialog::backdrop {
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 65%, transparent);
      }
      .pmq-dialog-inner { display: flex; flex-direction: column; max-height: inherit; }
      .pmq-dialog-head {
        display: flex;
        align-items: flex-start;
        gap: 16px;
        padding: 20px 20px 12px 22px;
      }
      .pmq-dialog-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 600; }
      .pmq-dialog-desc {
        margin: 6px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        line-height: 20px;
      }
      .pmq-close {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        margin: -3px -4px 0 auto;
        padding: 0;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--dsw-alias-label-secondary);
        cursor: pointer;
      }
      .pmq-close:not(:disabled):hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .pmq-close:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .pmq-close:disabled { opacity: 0.5; cursor: default; }
      .pmq-dialog-body { padding: 4px 22px 0; overflow-y: auto; }
      .pmq-hint {
        margin: 0 0 14px;
        padding: 9px 11px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-hint.pmq-import-confirm {
        border-color: var(--dsw-alias-state-warn-primary);
        color: var(--dsw-alias-label-primary);
      }
      .pmq-timer-offer {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0 0 14px;
        padding: 8px 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-timer-offer > span { flex: 1; }
      .pmq-timer-btn { flex: none; min-height: 28px; padding: 0 10px; }
      .pmq-note-label { display: block; margin: 0 0 6px; font-size: 13px; line-height: 20px; font-weight: 500; }
      .pmq-note {
        display: block;
        width: 100%;
        min-height: 64px;
        resize: vertical;
        padding: 8px 10px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 13px;
        line-height: 20px;
      }
      .pmq-note::placeholder { color: var(--dsw-alias-label-secondary); }
      .pmq-note:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: -1px; }
      .pmq-preview {
        margin-top: 14px;
        overflow: hidden;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .pmq-preview-head {
        padding: 8px 12px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-preview-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 190px;
        overflow-y: auto;
        margin: 0;
        padding: 10px 12px 12px 30px;
        font-size: 13px;
        line-height: 19px;
      }
      .pmq-preview-item { padding-left: 2px; }
      .pmq-preview-header { display: block; margin-bottom: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; font-weight: 600; }
      .pmq-preview-q { display: block; color: var(--dsw-alias-label-primary); overflow-wrap: anywhere; }
      .pmq-preview-meta { display: block; margin-top: 2px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
      .pmq-preview-detail { display: block; margin-top: 4px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; white-space: pre-wrap; overflow-wrap: anywhere; }
      .pmq-preview-options { margin: 4px 0 0; padding-left: 16px; color: var(--dsw-alias-label-secondary); font-size: 12px; line-height: 18px; }
      .pmq-preview-option { margin-top: 2px; }
      .pmq-preview-rec { color: var(--dsw-alias-brand-primary); }
      .pmq-privacy {
        margin: 12px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-notice {
        margin: 10px 0 0;
        color: var(--dsw-alias-state-success-primary);
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-notice-error { color: var(--dsw-alias-state-error-primary); }
      .pmq-saved-path {
        margin: 8px 0 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        overflow-wrap: anywhere;
      }
      .pmq-import-reply { min-height: 132px; }
      .pmq-import-review { display: flex; flex-direction: column; gap: 10px; margin-top: 12px; }
      .pmq-import-question {
        box-sizing: border-box;
        padding: 12px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .pmq-import-question[data-invalid="true"] { border-color: var(--dsw-alias-state-error-primary); }
      .pmq-import-q { margin: 0 0 6px; font-size: 13px; line-height: 20px; font-weight: 600; }
      .pmq-import-detail {
        margin: 0 0 8px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        line-height: 18px;
        white-space: pre-wrap;
      }
      .pmq-import-controls { min-width: 0; margin: 0; padding: 0; border: 0; }
      .pmq-import-controls:disabled { opacity: 0.55; }
      .pmq-import-option {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        margin-top: 5px;
        padding: 6px 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        cursor: pointer;
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-import-option:first-of-type { margin-top: 0; }
      .pmq-import-option:has(input:checked) {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-bg-layer-2);
      }
      .pmq-import-option input {
        flex: none;
        width: 15px;
        height: 15px;
        margin: 1px 0 0;
        accent-color: var(--dsw-alias-brand-primary);
      }
      .pmq-import-option-body { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
      .pmq-import-option-label { font-weight: 500; }
      .pmq-import-option-desc {
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        line-height: 16px;
        white-space: pre-wrap;
      }
      .pmq-import-rec { margin-left: 4px; color: var(--dsw-alias-brand-primary); font-size: 11px; }
      .pmq-import-other { margin-top: 8px; }
      .pmq-import-other label {
        display: block;
        margin-bottom: 4px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        font-weight: 500;
      }
      .pmq-import-other textarea {
        display: block;
        width: 100%;
        min-height: 42px;
        resize: vertical;
        padding: 6px 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
        line-height: 18px;
      }
      .pmq-import-other textarea:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: -1px;
      }
      .pmq-import-skip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
        cursor: pointer;
      }
      .pmq-import-skip input { width: 15px; height: 15px; margin: 0; accent-color: var(--dsw-alias-label-secondary); }
      .pmq-import-error { margin: 10px 0 0; color: var(--dsw-alias-state-error-primary); font-size: 12px; line-height: 18px; }
      .pmq-dialog-foot {
        display: flex;
        justify-content: flex-end;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 16px;
        padding: 14px 22px 20px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .pmq-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 34px;
        padding: 0 14px;
        border: 1px solid transparent;
        border-radius: 10px;
        font: inherit;
        font-size: 13px;
        line-height: 20px;
        font-weight: 500;
        cursor: pointer;
      }
      .pmq-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .pmq-btn-secondary {
        border-color: var(--dsw-alias-border-l2);
        background: transparent;
        color: var(--dsw-alias-label-primary);
      }
      .pmq-btn:disabled { opacity: 0.5; cursor: default; }
      .pmq-btn-secondary:not(:disabled):hover { background: var(--dsw-alias-bg-layer-2); }
      .pmq-btn-primary {
        border-color: var(--dsw-alias-brand-primary);
        background: var(--dsw-alias-brand-primary);
        color: var(--dsw-alias-bg-base);
      }
      .pmq-btn-primary:not(:disabled):hover { filter: brightness(1.06); }
      @media (max-width: 560px) {
        .pmq-floating { right: 10px; bottom: 18px; max-width: calc(100vw - 20px); }
        .pmq-trigger { padding: 0 10px; }
      }
    `

    const PAGE_CSS = `
      :root {
        color-scheme: light dark;
        --pmq-bg: #f3f5fa;
        --pmq-surface: #ffffff;
        --pmq-text: #172033;
        --pmq-muted: #58657b;
        --pmq-line: #d8e0ed;
        --pmq-accent: #2f5fd7;
        --pmq-accent-strong: #244fc0;
        --pmq-accent-soft: #eaf0ff;
        --pmq-on-accent: #ffffff;
        --pmq-danger: #b42318;
        --pmq-shadow: rgba(24, 40, 71, 0.06);
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --pmq-bg: #0d121b;
          --pmq-surface: #151d2b;
          --pmq-text: #e7ecf5;
          --pmq-muted: #a2aec2;
          --pmq-line: #2a374d;
          --pmq-accent: #8aabff;
          --pmq-accent-strong: #a6beff;
          --pmq-accent-soft: #1b2b50;
          --pmq-on-accent: #0d1627;
          --pmq-danger: #ff8a7d;
          --pmq-shadow: rgba(0, 0, 0, 0.25);
        }
      }
      * { box-sizing: border-box; }
      html { -webkit-text-size-adjust: 100%; }
      body {
        margin: 0;
        background: var(--pmq-bg);
        color: var(--pmq-text);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
        font-size: 16px;
        line-height: 1.6;
        overflow-wrap: break-word;
      }
      [hidden] { display: none !important; }
      .pmq-page { width: 100%; max-width: 760px; margin: 0 auto; padding: 40px 20px 56px; }
      .pmq-hero { margin-bottom: 24px; }
      .pmq-eyebrow { margin: 0 0 10px; color: var(--pmq-accent); font-size: 12px; font-weight: 700; letter-spacing: 0.08em; }
      .pmq-hero h1 { margin: 0; font-size: 34px; line-height: 1.25; letter-spacing: -0.02em; }
      .pmq-intro { max-width: 64ch; margin: 12px 0 0; color: var(--pmq-muted); font-size: 15px; }
      .pmq-warning {
        margin: 0 0 20px;
        padding: 11px 14px;
        border: 1px solid var(--pmq-accent);
        border-radius: 12px;
        background: var(--pmq-accent-soft);
        color: var(--pmq-text);
        font-size: 14px;
        line-height: 1.6;
      }
      .pmq-note {
        margin: 0 0 20px;
        padding: 14px 16px;
        border-left: 3px solid var(--pmq-accent);
        border-radius: 0 12px 12px 0;
        background: var(--pmq-accent-soft);
      }
      .pmq-note-label { display: block; margin-bottom: 4px; color: var(--pmq-accent); font-size: 12px; font-weight: 700; letter-spacing: 0.04em; }
      .pmq-note-text { margin: 0; white-space: pre-wrap; font-size: 14px; }
      .pmq-question {
        margin: 0 0 16px;
        padding: 20px 22px;
        border: 1px solid var(--pmq-line);
        border-radius: 16px;
        background: var(--pmq-surface);
        box-shadow: 0 1px 2px var(--pmq-shadow);
      }
      .pmq-question[data-invalid="true"] { border-color: var(--pmq-danger); }
      .pmq-q-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 0 8px; color: var(--pmq-muted); font-size: 12px; font-weight: 650; }
      .pmq-q-number { color: var(--pmq-accent); }
      .pmq-q-type { padding: 2px 8px; border-radius: 999px; background: var(--pmq-accent-soft); color: var(--pmq-accent); font-weight: 600; }
      .pmq-q-header { margin: 0 0 6px; color: var(--pmq-muted); font-size: 13px; font-weight: 600; }
      .pmq-q-text { margin: 0; font-size: 19px; line-height: 1.5; font-weight: 650; letter-spacing: -0.005em; }
      .pmq-detail { margin: 12px 0 0; color: var(--pmq-muted); font-size: 14px; line-height: 1.65; white-space: pre-wrap; }
      .pmq-controls { min-width: 0; margin: 16px 0 0; padding: 0; border: 0; }
      .pmq-controls:disabled { opacity: 0.5; }
      .pmq-option {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        margin-top: 8px;
        padding: 10px 12px;
        border: 1px solid var(--pmq-line);
        border-radius: 11px;
        background: var(--pmq-surface);
        cursor: pointer;
        transition: border-color 0.12s ease, background 0.12s ease;
      }
      .pmq-option:first-of-type { margin-top: 0; }
      .pmq-option:hover { border-color: var(--pmq-accent); }
      .pmq-option:has(input:checked) { border-color: var(--pmq-accent); background: var(--pmq-accent-soft); }
      .pmq-option input { flex: none; width: 18px; height: 18px; margin: 2px 0 0; accent-color: var(--pmq-accent); cursor: pointer; }
      .pmq-option-body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .pmq-option-label { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; font-size: 15px; line-height: 1.55; font-weight: 550; }
      .pmq-badge { display: inline-block; padding: 1px 7px; border-radius: 999px; background: var(--pmq-accent); color: var(--pmq-on-accent); font-size: 11px; line-height: 1.7; font-weight: 700; letter-spacing: 0.02em; }
      .pmq-option-desc { color: var(--pmq-muted); font-size: 13px; line-height: 1.55; white-space: pre-wrap; }
      .pmq-other { margin: 12px 0 0; }
      .pmq-other label { display: block; margin-bottom: 5px; color: var(--pmq-muted); font-size: 13px; font-weight: 600; }
      .pmq-other textarea {
        display: block;
        width: 100%;
        min-height: 56px;
        resize: vertical;
        padding: 9px 10px;
        border: 1px solid var(--pmq-line);
        border-radius: 10px;
        background: var(--pmq-bg);
        color: var(--pmq-text);
        font: inherit;
        font-size: 14px;
        line-height: 1.5;
      }
      .pmq-other textarea::placeholder { color: var(--pmq-muted); opacity: 0.8; }
      .pmq-other textarea:focus-visible { outline: 2px solid var(--pmq-accent); outline-offset: -1px; }
      .pmq-option input:focus-visible { outline: 2px solid var(--pmq-accent); outline-offset: 2px; }
      .pmq-no-options { margin: 0; color: var(--pmq-muted); font-size: 13px; }
      .pmq-skip { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; color: var(--pmq-muted); font-size: 13px; cursor: pointer; user-select: none; }
      .pmq-skip input { width: 15px; height: 15px; margin: 0; accent-color: var(--pmq-muted); }
      .pmq-error { margin: 9px 0 0; color: var(--pmq-danger); font-size: 13px; line-height: 1.5; font-weight: 550; }
      .pmq-actions { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin: 22px 0 32px; }
      .pmq-form-help { flex: 1; min-width: 200px; min-height: 20px; margin: 0; color: var(--pmq-danger); font-size: 13px; line-height: 1.5; }
      .pmq-submit {
        margin-left: auto;
        padding: 12px 22px;
        border: 0;
        border-radius: 12px;
        background: var(--pmq-accent);
        color: var(--pmq-on-accent);
        font: inherit;
        font-size: 15px;
        font-weight: 650;
        line-height: 1.2;
        cursor: pointer;
        box-shadow: 0 6px 16px var(--pmq-shadow);
      }
      .pmq-submit:hover { background: var(--pmq-accent-strong); }
      .pmq-submit:focus-visible, .pmq-btn:focus-visible { outline: 2px solid var(--pmq-accent); outline-offset: 3px; }
      .pmq-result {
        margin-bottom: 28px;
        padding: 24px 22px;
        border: 1px solid var(--pmq-line);
        border-radius: 16px;
        background: var(--pmq-surface);
        box-shadow: 0 1px 2px var(--pmq-shadow);
      }
      .pmq-result h2 { margin: 0; font-size: 24px; line-height: 1.3; }
      .pmq-result-intro { margin: 8px 0 14px; color: var(--pmq-muted); font-size: 14px; }
      .pmq-result textarea {
        display: block;
        width: 100%;
        min-height: 260px;
        resize: vertical;
        padding: 14px 16px;
        border: 1px solid var(--pmq-line);
        border-radius: 12px;
        background: var(--pmq-bg);
        color: var(--pmq-text);
        font: inherit;
        font-size: 14px;
        line-height: 1.7;
      }
      .pmq-result textarea:focus-visible { outline: 2px solid var(--pmq-accent); outline-offset: -1px; }
      .pmq-result-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
      .pmq-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        padding: 0 16px;
        border: 1px solid var(--pmq-line);
        border-radius: 10px;
        background: var(--pmq-surface);
        color: var(--pmq-text);
        font: inherit;
        font-size: 14px;
        font-weight: 550;
        cursor: pointer;
      }
      .pmq-btn:hover { border-color: var(--pmq-accent); }
      .pmq-btn-primary { border-color: var(--pmq-accent); background: var(--pmq-accent); color: var(--pmq-on-accent); }
      .pmq-btn-primary:hover { background: var(--pmq-accent-strong); }
      .pmq-btn-ghost { border-color: transparent; background: transparent; color: var(--pmq-muted); }
      .pmq-status { min-height: 20px; margin: 10px 0 0; color: var(--pmq-accent); font-size: 13px; }
      .pmq-status[data-error="true"] { color: var(--pmq-danger); }
      .pmq-footer { margin: 24px 0 0; color: var(--pmq-muted); font-size: 12px; text-align: center; }
      .pmq-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
      @media (max-width: 560px) {
        .pmq-page { padding: 24px 14px 40px; }
        .pmq-hero h1 { font-size: 28px; }
        .pmq-question { padding: 16px; }
        .pmq-q-text { font-size: 18px; }
        .pmq-result { padding: 18px 16px; }
        .pmq-actions { align-items: stretch; flex-direction: column; }
        .pmq-form-help { min-width: 0; }
        .pmq-submit { width: 100%; margin-left: 0; }
      }
      @media print {
        body { background: #fff; }
        .pmq-actions, .pmq-result-actions, .pmq-status, .pmq-footer { display: none !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        .pmq-option { transition: none; }
      }
    `

    const EXPORT_SCRIPT = `
(function () {
  "use strict";
  var data = JSON.parse(document.getElementById("pmq-data").textContent);
  var questions = data.questions;
  var form = document.getElementById("pmq-form");
  var result = document.getElementById("pmq-result");
  var answerText = document.getElementById("pmq-answer-text");
  var status = document.getElementById("pmq-status");
  var formHelp = document.getElementById("pmq-form-help");
  var statusTimer = 0;

  function controlsOf(index) {
    return document.querySelector('[data-controls="' + index + '"]');
  }
  function otherOf(index) {
    return document.querySelector('[data-other="' + index + '"]');
  }
  function skipOf(index) {
    return document.querySelector('[data-skip="' + index + '"]');
  }
  function pickedOf(index) {
    return Array.prototype.slice.call(document.querySelectorAll('[data-question="' + index + '"]:checked'));
  }

  function setQuestionError(index, visible) {
    var error = document.querySelector('[data-error="' + index + '"]');
    var card = document.querySelector('[data-question-card="' + index + '"]');
    var controls = controlsOf(index);
    if (!error || !card || !controls) return;
    error.hidden = !visible;
    if (visible) card.setAttribute("data-invalid", "true");
    else card.removeAttribute("data-invalid");
    if (visible) controls.setAttribute("aria-invalid", "true");
    else controls.removeAttribute("aria-invalid");
  }

  function answerOf(index) {
    var q = questions[index];
    if (skipOf(index).checked) {
      return { text: data.strings.skipped, skipped: true, selected: [], custom: "" };
    }
    var other = otherOf(index).value.trim();
    var inputs = pickedOf(index);
    var picked = [];
    for (var k = 0; k < inputs.length; k++) {
      var pickedOption = q.options[Number(inputs[k].value)];
      picked.push(pickedOption.value || pickedOption.label);
    }
    if (q.multi) {
      var parts = [];
      if (picked.length > 0) parts.push(picked.join(data.strings.join));
      if (other !== "") parts.push(data.strings.customPrefix + other);
      if (parts.length === 0) return null;
      return { text: parts.join(data.strings.supplement), skipped: false, selected: picked, custom: other };
    }
    if (other !== "") {
      return { text: data.strings.customPrefix + other, skipped: false, selected: [], custom: other };
    }
    if (picked.length > 0) {
      return { text: picked[0], skipped: false, selected: [picked[0]], custom: "" };
    }
    return null;
  }

  function encodeBase64Url(text) {
    var encoded = encodeURIComponent(text);
    var binary = "";
    for (var i = 0; i < encoded.length; i++) {
      if (encoded.charAt(i) === "%") {
        binary += String.fromCharCode(parseInt(encoded.substr(i + 1, 2), 16));
        i += 2;
      } else {
        binary += encoded.charAt(i);
      }
    }
    return btoa(binary).split("+").join("-").split("/").join("_").replace(/=+$/, "");
  }

  function answersCode() {
    var answers = [];
    for (var i = 0; i < questions.length; i++) {
      var a = answerOf(i);
      if (a === null) return "";
      var item = { id: questions[i].id || "", selected: a.selected.slice() };
      if (a.custom !== "") item.custom = a.custom;
      answers.push(item);
    }
    var payload = { v: 1, f: data.fingerprint, answers: answers };
    return "PMQ1." + encodeBase64Url(JSON.stringify(payload));
  }

  function summaryText() {
    var lines = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var a = answerOf(i);
      var title = (i + 1) + ". " + (q.header ? q.header + " · " : "") + q.question;
      lines.push(title + "\\n" + data.strings.answer + (a ? a.text : ""));
    }
    return data.strings.summaryIntro + "\\n\\n" + lines.join("\\n\\n")
      + "\\n\\n" + data.strings.importHeading + "\\n" + answersCode();
  }

  for (var i = 0; i < questions.length; i++) {
    (function (index) {
      var q = questions[index];
      var controls = controlsOf(index);
      var other = otherOf(index);
      var skip = skipOf(index);
      skip.addEventListener("change", function () {
        controls.disabled = skip.checked;
        if (skip.checked) setQuestionError(index, false);
      });
      other.addEventListener("input", function () {
        setQuestionError(index, false);
        if (!q.multi && other.value.trim() !== "") {
          var choices = document.querySelectorAll('[data-question="' + index + '"]');
          for (var n = 0; n < choices.length; n++) choices[n].checked = false;
        }
      });
      var inputs = document.querySelectorAll('[data-question="' + index + '"]');
      for (var n = 0; n < inputs.length; n++) {
        inputs[n].addEventListener("change", function (event) {
          if (!q.multi && event.target.checked) other.value = "";
          setQuestionError(index, false);
        });
      }
    })(i);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var first = -1;
    for (var i = 0; i < questions.length; i++) {
      var missing = answerOf(i) === null;
      setQuestionError(i, missing);
      if (missing && first < 0) first = i;
    }
    if (first >= 0) {
      formHelp.textContent = data.strings.required;
      var card = document.querySelector('[data-question-card="' + first + '"]');
      if (card) card.scrollIntoView({ block: "center" });
      var target = controlsOf(first).querySelector("input, textarea");
      if (target) target.focus({ preventScroll: true });
      return;
    }
    formHelp.textContent = "";
    answerText.value = summaryText();
    form.hidden = true;
    result.hidden = false;
    answerText.focus();
    answerText.select();
    result.scrollIntoView({ block: "start" });
  });

  form.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      document.getElementById("pmq-generate").click();
    }
  });

  document.getElementById("pmq-back").addEventListener("click", function () {
    result.hidden = true;
    form.hidden = false;
    status.textContent = "";
    status.removeAttribute("data-error");
    var firstInput = form.querySelector("input:not(:disabled), textarea:not(:disabled)");
    if (firstInput) firstInput.focus();
  });

  function flash(message, isError) {
    status.textContent = message;
    if (isError) status.setAttribute("data-error", "true");
    else status.removeAttribute("data-error");
    clearTimeout(statusTimer);
    if (!isError) statusTimer = setTimeout(function () { status.textContent = ""; }, 3000);
  }

  document.getElementById("pmq-copy").addEventListener("click", function () {
    var text = answerText.value;
    function fallback() {
      var ok = false;
      try {
        answerText.focus();
        answerText.select();
        ok = document.execCommand("copy");
      } catch (error) {
        ok = false;
      }
      flash(ok ? data.strings.copied : data.strings.copyFailed, !ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        flash(data.strings.copied, false);
      }, fallback);
    } else {
      fallback();
    }
  });

  document.getElementById("pmq-download").addEventListener("click", function () {
    var blob = new Blob([answerText.value], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = data.strings.answerFilename + ".txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  var scriptWarning = document.getElementById("pmq-script-warning");
  if (scriptWarning) scriptWarning.hidden = true;
})();
    `

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[character]))
    }

    function jsonForHtml(value) {
      return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => ({
        '<': '\\u003c',
        '>': '\\u003e',
        '&': '\\u0026',
        '\u2028': '\\u2028',
        '\u2029': '\\u2029',
      }[character]))
    }

    function fill(template, values) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) => (
        Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : match
      ))
    }

    function pad2(value) {
      return String(value).padStart(2, '0')
    }

    function timestampForFile(date) {
      return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}-${pad2(date.getHours())}${pad2(date.getMinutes())}`
    }

    const RECOMMENDED_SUFFIX = /\s*(?:\((?:recommended|推荐)\)|（(?:recommended|推荐)）)\s*$/i

    function normalizeQuestions(questions) {
      const list = Array.isArray(questions) ? questions : []
      return list.map((item) => {
        const options = Array.isArray(item.options) ? item.options : []
        const optionRows = options.map((option) => {
          const raw = typeof option.label === 'string' ? option.label : ''
          const recommended = RECOMMENDED_SUFFIX.test(raw)
          return {
            raw,
            label: recommended ? raw.replace(RECOMMENDED_SUFFIX, '') : raw,
            description: typeof option.description === 'string' ? option.description : '',
            recommended,
          }
        })
        return {
          id: typeof item.id === 'string' ? item.id : '',
          header: typeof item.header === 'string' ? item.header : '',
          question: typeof item.question === 'string' ? item.question : '',
          detail: typeof item.detail === 'string' ? item.detail : '',
          multi: item.multiSelect === true,
          options: optionRows.map((option) => {
            return {
              label: option.label,
              value: optionRows.some((other) => other !== option && other.raw === option.label)
                ? option.raw
                : option.label,
              description: option.description,
              recommended: option.recommended,
            }
          }),
        }
      })
    }

    function questionFingerprint(questions) {
      const text = JSON.stringify(questions)
      let hash = 2166136261
      for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index)
        hash = Math.imul(hash, 16777619)
      }
      return (hash >>> 0).toString(36)
    }

    function isShareableQuestion(value) {
      if (value === null || typeof value !== 'object') return false
      if (value.kind !== 'question' || value.review !== undefined) return false
      if (!Array.isArray(value.questions) || value.questions.length === 0) return false
      return value.questions.every((question) => (
        question !== null
        && typeof question === 'object'
        && typeof question.question === 'string'
        && question.question.trim() !== ''
        && question.intent === undefined
      ))
    }

    function holdQuestionTimer(pending) {
      try {
        const snapshot = typeof pending.snapshot === 'function' ? pending.snapshot() : undefined
        if (snapshot?.countdown !== undefined && typeof pending.takeTime === 'function') {
          pending.takeTime()
          return true
        }
        if (snapshot?.autoReject !== undefined && typeof snapshot.autoReject.hold === 'function') {
          snapshot.autoReject.hold()
          return true
        }
      } catch (error) {
        console.warn('pm-question-share: could not pause the question timer', error)
      }
      return false
    }

    function pageLanguage(tag) {
      return String(tag ?? '').toLowerCase().startsWith('zh') ? 'zh-CN' : 'en'
    }

    const NO_QUESTION_SUBSCRIPTION = () => () => {}
    const NO_QUESTION_SNAPSHOT = () => undefined

    function findQuestionCard(pendingKey, document) {
      if (typeof document === 'undefined') return null
      for (const node of document.querySelectorAll('[data-question-key]')) {
        if (node.getAttribute('data-question-key') !== pendingKey) continue
        const rect = node.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) return node
      }
      return null
    }

    function measureCardPlacement(pendingKey, document, window) {
      if (!document || !window) return null
      const frame = findQuestionCard(pendingKey, document)
      if (frame === null) return null
      // `data-question-key` sits on the full-width, centered frame. The card
      // itself is its largest visible child; geometry must use that child.
      let target = frame
      let rect = frame.getBoundingClientRect()
      let bestArea = -1
      for (const child of frame.children) {
        const childRect = child.getBoundingClientRect()
        if (childRect.width <= 0 || childRect.height <= 0) continue
        const area = childRect.width * childRect.height
        if (area > bestArea) {
          bestArea = area
          target = child
          rect = childRect
        }
      }
      const viewWidth = document.documentElement.clientWidth || window.innerWidth
      const viewHeight = document.documentElement.clientHeight || window.innerHeight
      const gap = 8

      // Prefer the question card's own header row, immediately left of its
      // chevron button. Fall through when that row is crowded (for example by
      // a timer/status control) or the card is too narrow to fit the buttons.
      for (const button of target.querySelectorAll('button[aria-expanded]')) {
        const buttonRect = button.getBoundingClientRect()
        if (buttonRect.width <= 0 || buttonRect.height <= 0) continue
        const actions = button.parentElement
        let crowded = false
        if (actions !== null) {
          const siblings = [...actions.children]
          for (const sibling of siblings.slice(0, siblings.indexOf(button))) {
            const siblingRect = sibling.getBoundingClientRect()
            if (siblingRect.width <= 0 || siblingRect.height <= 0) continue
            if (sibling.textContent.trim() !== ''
              || sibling.matches('button, input, select, textarea')) {
              crowded = true
              break
            }
          }
        }
        let occupiedUntil = rect.left
        let titleTop = Infinity
        let titleBottom = -Infinity
        const header = actions?.parentElement ?? null
        if (header !== null && typeof document.createRange === 'function') {
          for (const child of header.children) {
            if (child === actions) break
            const walker = document.createTreeWalker(child, 4)
            let node = walker.nextNode()
            while (node !== null) {
              if (node.textContent.trim() !== '') {
                const range = document.createRange()
                range.selectNodeContents(node)
                const contentRect = range.getBoundingClientRect()
                if (contentRect.width > 0 && contentRect.right > occupiedUntil) {
                  occupiedUntil = contentRect.right
                }
                if (contentRect.height > 0) {
                  titleTop = Math.min(titleTop, contentRect.top)
                  titleBottom = Math.max(titleBottom, contentRect.bottom)
                }
              }
              node = walker.nextNode()
            }
          }
        }
        const available = buttonRect.left - occupiedUntil
        if (!crowded && available >= 250) {
          const centerY = titleTop === Infinity
            ? buttonRect.top + buttonRect.height / 2
            : (titleTop + titleBottom) / 2
          return {
            kind: 'header',
            right: Math.max(8, viewWidth - buttonRect.left + 6),
            top: centerY,
            maxWidth: Math.max(180, available - 12),
          }
        }
        break
      }

      // If the card starts too high there is no room above it; use the
      // bottom-right fallback instead of overlapping it or the window chrome.
      if (rect.top - gap < 44) return null
      const right = Math.max(8, viewWidth - rect.right)
      const bottom = viewHeight - rect.top + gap
      return {
        kind: 'above',
        right,
        bottom,
        maxWidth: Math.min(rect.width, Math.max(120, viewWidth - right - gap)),
      }
    }

    function useQuestionCardPlacement(pendingKey, anchorRef) {
      const [placement, setPlacement] = React.useState(null)
      React.useLayoutEffect(() => {
        const anchor = anchorRef.current
        const document = anchor?.ownerDocument
        const window = document?.defaultView
        if (pendingKey === undefined || !document || !window) {
          setPlacement(null)
          return undefined
        }
        let active = true
        let observed = null
        let resizeObserver = null
        const measure = () => {
          if (!active) return
          const target = findQuestionCard(pendingKey, document)
          if (target !== observed) {
            resizeObserver?.disconnect()
            observed = target
            resizeObserver = target !== null && typeof window.ResizeObserver === 'function'
              ? new window.ResizeObserver(measure)
              : null
            resizeObserver?.observe(target)
          }
          const next = measureCardPlacement(pendingKey, document, window)
          setPlacement((previous) => {
            if (previous === null && next === null) return previous
            if (previous !== null && next !== null
              && previous.kind === next.kind
              && previous.right === next.right
              && previous.bottom === next.bottom
              && previous.top === next.top
              && previous.maxWidth === next.maxWidth) return previous
            return next
          })
        }
        measure()
        const observer = typeof window.MutationObserver === 'function'
          ? new window.MutationObserver(measure)
          : null
        observer?.observe(document.documentElement, { childList: true, subtree: true })
        window.addEventListener('resize', measure)
        window.addEventListener('scroll', measure, true)
        return () => {
          active = false
          resizeObserver?.disconnect()
          observer?.disconnect()
          window.removeEventListener('resize', measure)
          window.removeEventListener('scroll', measure, true)
        }
      }, [pendingKey])
      return placement
    }

    function shareableQuestionFor(pendingMap, sessionId) {
      if (sessionId === undefined) return undefined
      const candidate = pendingMap.get(sessionId)
      return isShareableQuestion(candidate) ? candidate : undefined
    }

    function makePageStrings(t) {
      return {
        title: t('page.title'),
        eyebrow: t('page.eyebrow'),
        heading: t('page.heading'),
        intro: t('page.intro'),
        scriptWarning: t('page.scriptWarning'),
        noteLabel: t('page.noteLabel'),
        question: t('page.question'),
        single: t('page.single'),
        multi: t('page.multi'),
        recommended: t('page.recommended'),
        otherSingle: t('page.otherSingle'),
        otherMulti: t('page.otherMulti'),
        otherFree: t('page.otherFree'),
        customPlaceholder: t('page.customPlaceholder'),
        skip: t('page.skip'),
        submit: t('page.submit'),
        required: t('page.required'),
        resultEyebrow: t('page.resultEyebrow'),
        resultTitle: t('page.resultTitle'),
        resultIntro: t('page.resultIntro'),
        copy: t('page.copy'),
        copied: t('page.copied'),
        copyFailed: t('page.copyFailed'),
        back: t('page.back'),
        download: t('page.download'),
        footer: t('page.footer'),
        answer: t('page.answer'),
        skipped: t('page.skipped'),
        customPrefix: t('page.customPrefix'),
        join: t('page.join'),
        supplement: t('page.supplement'),
        summaryIntro: t('page.summaryIntro'),
        importHeading: t('page.importHeading'),
        answerFilename: t('page.answerFilename'),
        noOptions: t('page.noOptions'),
      }
    }

    function questionHtml(question, index, strings) {
      const number = fill(strings.question, { n: index + 1 })
      const typeLabel = question.multi ? strings.multi : strings.single
      const placeholder = escapeHtml(strings.customPlaceholder)
      const optionHtml = question.options.map((option, optionIndex) => {
        const type = question.multi ? 'checkbox' : 'radio'
        const badge = option.recommended
          ? `<span class="pmq-badge">${escapeHtml(strings.recommended)}</span>`
          : ''
        const description = option.description === ''
          ? ''
          : `<span class="pmq-option-desc">${escapeHtml(option.description)}</span>`
        return `<label class="pmq-option"><input type="${type}" name="pmq-q-${index}" value="${optionIndex}" data-question="${index}" autocomplete="off"><span class="pmq-option-body"><span class="pmq-option-label"><span>${escapeHtml(option.label)}</span>${badge}</span>${description}</span></label>`
      }).join('\n')
      const noOptions = question.options.length === 0
        ? `<p class="pmq-no-options">${escapeHtml(strings.noOptions)}</p>`
        : ''
      const customLabel = question.options.length === 0
        ? strings.otherFree
        : question.multi
          ? strings.otherMulti
          : strings.otherSingle
      const header = question.header === ''
        ? ''
        : `<p class="pmq-q-header">${escapeHtml(question.header)}</p>`
      const detail = question.detail === ''
        ? ''
        : `<div class="pmq-detail">${escapeHtml(question.detail)}</div>`
      return `
        <article class="pmq-question" data-question-card="${index}" aria-labelledby="pmq-q-${index}-text">
          <p class="pmq-q-meta"><span class="pmq-q-number">${escapeHtml(number)}</span><span class="pmq-q-type">${escapeHtml(typeLabel)}</span></p>
          ${header}
          <h2 class="pmq-q-text" id="pmq-q-${index}-text">${escapeHtml(question.question)}</h2>
          ${detail}
          <fieldset class="pmq-controls" data-controls="${index}" aria-describedby="pmq-error-${index}">
            <legend class="pmq-sr-only">${escapeHtml(question.question)}</legend>
            ${optionHtml}
            ${noOptions}
            <div class="pmq-other">
              <label for="pmq-other-${index}">${escapeHtml(customLabel)}</label>
              <textarea id="pmq-other-${index}" data-other="${index}" rows="2" placeholder="${placeholder}"></textarea>
            </div>
          </fieldset>
          <label class="pmq-skip"><input type="checkbox" data-skip="${index}"><span>${escapeHtml(strings.skip)}</span></label>
          <p class="pmq-error" id="pmq-error-${index}" data-error="${index}" hidden>${escapeHtml(strings.required)}</p>
        </article>`
    }

    function buildShareHtml(questions, strings, note, lang) {
      const items = normalizeQuestions(questions)
      const noteText = typeof note === 'string' ? note.trim() : ''
      const noteHtml = noteText === ''
        ? ''
        : `<aside class="pmq-note"><span class="pmq-note-label">${escapeHtml(strings.noteLabel)}</span><p class="pmq-note-text">${escapeHtml(noteText)}</p></aside>`
      const payload = { fingerprint: questionFingerprint(items), questions: items, strings }
      return `<!doctype html>
<html lang="${escapeHtml(lang || 'zh-CN')}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
  <title>${escapeHtml(strings.title)}</title>
  <style>${PAGE_CSS}</style>
</head>
<body>
  <main class="pmq-page">
    <header class="pmq-hero">
      <p class="pmq-eyebrow">${escapeHtml(strings.eyebrow)}</p>
      <h1>${escapeHtml(strings.heading)}</h1>
      <p class="pmq-intro">${escapeHtml(strings.intro)}</p>
    </header>
    <div id="pmq-script-warning" class="pmq-warning" role="note">${escapeHtml(strings.scriptWarning)}</div>
    ${noteHtml}
    <form id="pmq-form" novalidate>
      <div id="pmq-questions">${items.map((question, index) => questionHtml(question, index, strings)).join('')}
      </div>
      <div class="pmq-actions">
        <p id="pmq-form-help" class="pmq-form-help" role="status" aria-live="polite"></p>
        <button id="pmq-generate" class="pmq-submit" type="submit">${escapeHtml(strings.submit)}</button>
      </div>
    </form>
    <section id="pmq-result" class="pmq-result" aria-labelledby="pmq-result-title" hidden>
      <p class="pmq-eyebrow">${escapeHtml(strings.resultEyebrow)}</p>
      <h2 id="pmq-result-title">${escapeHtml(strings.resultTitle)}</h2>
      <p class="pmq-result-intro">${escapeHtml(strings.resultIntro)}</p>
      <label class="pmq-sr-only" for="pmq-answer-text">${escapeHtml(strings.resultTitle)}</label>
      <textarea id="pmq-answer-text" readonly rows="12"></textarea>
      <div class="pmq-result-actions">
        <button id="pmq-copy" class="pmq-btn pmq-btn-primary" type="button">${escapeHtml(strings.copy)}</button>
        <button id="pmq-download" class="pmq-btn" type="button">${escapeHtml(strings.download)}</button>
        <button id="pmq-back" class="pmq-btn pmq-btn-ghost" type="button">${escapeHtml(strings.back)}</button>
      </div>
      <p id="pmq-status" class="pmq-status" role="status" aria-live="polite"></p>
    </section>
    <p class="pmq-footer">${escapeHtml(strings.footer)}</p>
  </main>
  <script id="pmq-data" type="application/json">${jsonForHtml(payload)}</script>
  <script>${EXPORT_SCRIPT}</script>
</body>
</html>`
    }

    const IMPORT_CODE_PATTERN = /PMQ1\.([A-Za-z0-9_-]+)/g

    function decodeBase64Url(encoded) {
      const padded = encoded.replace(/-/g, '+').replace(/_/g, '/')
        + '='.repeat((4 - (encoded.length % 4)) % 4)
      const binary = atob(padded)
      const bytes = new Uint8Array(binary.length)
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
      return new TextDecoder().decode(bytes)
    }

    function answersOfImportedPayload(payload, normalized) {
      const answers = []
      for (let index = 0; index < normalized.length; index += 1) {
        const question = normalized[index]
        const item = payload.answers[index]
        if (item === null || typeof item !== 'object' || item.id !== question.id) return null
        const selected = item.selected
        if (!Array.isArray(selected) || selected.some((value) => typeof value !== 'string')) return null
        if (new Set(selected).size !== selected.length) return null
        const optionValues = new Set(question.options.map((option) => option.value))
        if (selected.some((value) => !optionValues.has(value))) return null
        if (item.custom !== undefined && typeof item.custom !== 'string') return null
        const custom = typeof item.custom === 'string' ? item.custom.trim() : ''
        if (!question.multi && (selected.length > 1 || (selected.length > 0 && custom !== ''))) return null
        answers.push({
          selected: selected.slice(),
          custom,
          skipped: selected.length === 0 && custom === '',
        })
      }
      return answers
    }

    function readImportedReply(raw, questions) {
      const normalized = normalizeQuestions(questions)
      const text = typeof raw === 'string' ? raw : ''
      const matches = [...text.matchAll(IMPORT_CODE_PATTERN)]
      if (matches.length === 0) return { ok: false, reason: 'missing' }

      const payloads = new Map()
      let sawMismatch = false
      for (const match of matches) {
        try {
          const payload = JSON.parse(decodeBase64Url(match[1]))
          if (payload === null || typeof payload !== 'object' || payload.v !== 1
            || !Array.isArray(payload.answers)) continue
          if (payload.f !== questionFingerprint(normalized)
            || payload.answers.length !== normalized.length) {
            sawMismatch = true
            continue
          }
          payloads.set(JSON.stringify(payload), payload)
        } catch (error) {
          // Ignore malformed codes; one usable code is enough unless several
          // distinct valid codes are present for the same question set.
        }
      }
      if (payloads.size === 0) {
        return { ok: false, reason: sawMismatch ? 'mismatch' : 'invalid' }
      }

      const valid = []
      for (const payload of payloads.values()) {
        const answers = answersOfImportedPayload(payload, normalized)
        if (answers !== null) valid.push(answers)
      }
      if (valid.length === 0) return { ok: false, reason: 'invalid' }
      if (valid.length > 1) return { ok: false, reason: 'multiple' }
      return { ok: true, answers: valid[0] }
    }

    function answersFromDraft(draft, questions) {
      if (!Array.isArray(draft) || draft.length !== questions.length) return null
      const answers = []
      for (let index = 0; index < questions.length; index += 1) {
        const question = questions[index]
        const item = draft[index]
        if (item === null || typeof item !== 'object') return null
        if (item.skipped) {
          answers.push({ id: question.id, selected: [] })
          continue
        }
        const custom = typeof item.custom === 'string' ? item.custom.trim() : ''
        const selected = Array.isArray(item.selected) ? item.selected : []
        if (question.multi) {
          if (selected.length === 0 && custom === '') return null
          const answer = { id: question.id, selected: selected.slice() }
          if (custom !== '') answer.custom = custom
          answers.push(answer)
        } else if (custom !== '') {
          answers.push({ id: question.id, selected: [], custom })
        } else if (selected.length > 0) {
          answers.push({ id: question.id, selected: [selected[0]] })
        } else {
          return null
        }
      }
      return answers
    }

    function draftQuestionComplete(question, item) {
      if (item === null || typeof item !== 'object') return false
      if (item.skipped) return true
      const custom = typeof item.custom === 'string' ? item.custom.trim() : ''
      const selected = Array.isArray(item.selected) ? item.selected : []
      return selected.length > 0 || custom !== ''
    }

    function firstIncompleteQuestion(draft, questions) {
      if (!Array.isArray(draft)) return 0
      for (let index = 0; index < questions.length; index += 1) {
        if (!draftQuestionComplete(questions[index], draft[index])) return index
      }
      return -1
    }

    function ShareIcon() {
      return h('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      },
      h('circle', { cx: 18, cy: 5, r: 2.3 }),
      h('circle', { cx: 6, cy: 12, r: 2.3 }),
      h('circle', { cx: 18, cy: 19, r: 2.3 }),
      h('path', { d: 'm8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5' }))
    }

    function CloseIcon() {
      return h('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 16 16',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.6,
        strokeLinecap: 'round',
        'aria-hidden': true,
      }, h('path', { d: 'm3.5 3.5 9 9m0-9-9 9' }))
    }

    function ImportIcon() {
      return h('svg', {
        width: 16,
        height: 16,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
      }, h('path', { d: 'M12 4v10m0 0-4-4m4 4 4-4M5 19h14' }))
    }

    function TimerHint({ t, timerHeld, timerAvailable, onHoldTimer }) {
      if (timerHeld) return h('p', { className: 'pmq-hint' }, t('dialog.timerHeld'))
      if (!timerAvailable) return null
      return h('div', { className: 'pmq-timer-offer' },
        h('span', null, t('dialog.timerOffer')),
        h('button', {
          type: 'button',
          className: 'pmq-btn pmq-btn-secondary pmq-timer-btn',
          onClick: onHoldTimer,
        }, t('dialog.holdTimer')))
    }

    function ShareDialog({
      question, t, localeTag, timerHeld, timerAvailable, onHoldTimer,
      getFileActions, revealFile, onClose,
    }) {
      const [note, setNote] = React.useState('')
      const [notice, setNotice] = React.useState(null)
      const [savedPath, setSavedPath] = React.useState('')
      const [downloading, setDownloading] = React.useState(false)
      const [revealing, setRevealing] = React.useState(false)
      const dialogRef = React.useRef(null)
      const downloadInFlight = React.useRef(false)
      const items = normalizeQuestions(question.questions)

      React.useEffect(() => {
        const dialog = dialogRef.current
        if (dialog === null) return undefined
        if (!dialog.open && typeof dialog.showModal === 'function') {
          try {
            dialog.showModal()
          } catch (error) {
            dialog.setAttribute('open', '')
          }
        } else if (!dialog.open) {
          dialog.setAttribute('open', '')
        }
        const heading = dialog.querySelector('#pmq-share-title')
        if (heading !== null && typeof heading.focus === 'function') heading.focus()
        return () => {
          if (dialog.open && typeof dialog.close === 'function') dialog.close()
        }
      }, [])

      const download = async () => {
        if (downloadInFlight.current) return
        downloadInFlight.current = true
        setDownloading(true)
        setNotice(null)
        setSavedPath('')
        try {
          const html = buildShareHtml(question.questions, makePageStrings(t), note, pageLanguage(localeTag))
          const dialog = dialogRef.current
          const doc = dialog?.ownerDocument
          const view = doc?.defaultView
          if (!doc || !view) throw new Error('share dialog is not mounted')
          const blob = new view.Blob([html], { type: 'text/html;charset=utf-8' })
          const fileName = `${t('dialog.fileName')}-${timestampForFile(new Date())}.html`
          const fileActions = typeof getFileActions === 'function' ? getFileActions() : undefined

          if (fileActions !== undefined && typeof fileActions.save === 'function') {
            const result = await fileActions.save({
              name: fileName,
              mediaType: 'text/html',
              read: async () => blob,
            }, 'download')
            if (result?.status === 'saved' && typeof result.path === 'string') {
              setSavedPath(result.path)
              setNotice({ text: t('dialog.downloadComplete'), error: false })
            } else if (result?.status === 'cancelled') {
              setNotice({ text: t('dialog.downloadCancelled'), error: false })
            } else {
              // Browser downloads report only that the request was accepted.
              setNotice({ text: t('dialog.downloadRequested'), error: false })
            }
          } else {
            const url = view.URL.createObjectURL(blob)
            const anchor = doc.createElement('a')
            anchor.href = url
            anchor.download = fileName
            anchor.style.display = 'none'
            doc.body.appendChild(anchor)
            anchor.click()
            anchor.remove()
            view.setTimeout(() => view.URL.revokeObjectURL(url), 1500)
            setNotice({ text: t('dialog.downloadRequested'), error: false })
          }
        } catch (error) {
          console.error('pm-question-share: download failed', error)
          setNotice({ text: t('dialog.failed'), error: true })
        } finally {
          downloadInFlight.current = false
          setDownloading(false)
        }
      }

      const openFolder = async () => {
        if (savedPath === '' || revealing) return
        setRevealing(true)
        try {
          if (typeof revealFile !== 'function') throw new Error('File location unavailable')
          await revealFile(savedPath)
        } catch (error) {
          setNotice({
            text: t('dialog.openFolderFailed', {
              message: error instanceof Error ? error.message : String(error),
            }),
            error: true,
          })
        } finally {
          setRevealing(false)
        }
      }

      const onDialogClick = (event) => {
        if (event.target === event.currentTarget) onClose()
      }

      return h('dialog', {
        ref: dialogRef,
        className: 'pmq-dialog',
        'aria-labelledby': 'pmq-share-title',
        'aria-describedby': 'pmq-share-desc',
        onCancel: (event) => { event.preventDefault(); onClose() },
        onClick: onDialogClick,
      }, h('div', { className: 'pmq-dialog-inner' },
        h('header', { className: 'pmq-dialog-head' },
          h('div', null,
            h('h2', { id: 'pmq-share-title', className: 'pmq-dialog-title', tabIndex: -1 }, t('dialog.title')),
            h('p', { id: 'pmq-share-desc', className: 'pmq-dialog-desc' }, t('dialog.description', { count: items.length }))),
          h('button', {
            type: 'button',
            className: 'pmq-close',
            'aria-label': t('dialog.close'),
            title: t('dialog.close'),
            onClick: onClose,
          }, h(CloseIcon))),
        h('div', { className: 'pmq-dialog-body' },
          h('p', { className: 'pmq-hint' }, t('dialog.returnHint')),
          h(TimerHint, { t, timerHeld, timerAvailable, onHoldTimer }),
          h('label', { className: 'pmq-note-label', htmlFor: 'pmq-note' }, t('dialog.note.label')),
          h('textarea', {
            id: 'pmq-note',
            className: 'pmq-note',
            rows: 3,
            maxLength: 500,
            value: note,
            placeholder: t('dialog.note.placeholder'),
            onChange: (event) => { setNote(event.target.value) },
          }),
          h('div', { className: 'pmq-preview' },
            h('div', { className: 'pmq-preview-head' }, t('dialog.preview.label')),
            h('ol', { className: 'pmq-preview-list' },
              items.map((item, index) => h('li', { key: index, className: 'pmq-preview-item' },
                item.header === '' ? null : h('span', { className: 'pmq-preview-header' }, item.header),
                h('span', { className: 'pmq-preview-q' }, item.question),
                item.detail === '' ? null : h('span', { className: 'pmq-preview-detail' }, item.detail),
                item.options.length === 0 ? null : h('ul', { className: 'pmq-preview-options' },
                  item.options.map((option, optionIndex) => h('li', { key: optionIndex, className: 'pmq-preview-option' },
                    option.label,
                    option.recommended
                      ? h('span', { className: 'pmq-preview-rec' }, ` · ${t('page.recommended')}`)
                      : null,
                    option.description === ''
                      ? null
                      : h('span', { className: 'pmq-preview-opt-desc' }, ` — ${option.description}`)))),
                h('span', { className: 'pmq-preview-meta' },
                  `${t(item.multi ? 'dialog.type.multi' : 'dialog.type.single')} · ${item.options.length === 0
                    ? t('dialog.preview.freeText')
                    : t('dialog.preview.optionCount', { count: item.options.length })}`))))),
          h('p', { className: 'pmq-privacy' }, t('dialog.privacy')),
          notice === null
            ? null
            : h('p', { className: notice.error ? 'pmq-notice pmq-notice-error' : 'pmq-notice', role: 'status' }, notice.text)),
          savedPath === ''
            ? null
            : h('p', { className: 'pmq-saved-path' }, `${t('dialog.savedTo')}${savedPath}`),
        h('footer', { className: 'pmq-dialog-foot' },
          h('button', { type: 'button', className: 'pmq-btn pmq-btn-secondary', onClick: onClose }, t('dialog.cancel')),
          savedPath === ''
            ? null
            : h('button', {
                type: 'button',
                className: 'pmq-btn pmq-btn-primary',
                disabled: revealing,
                onClick: () => { void openFolder() },
              }, t('dialog.openFolder')),
          h('button', {
            type: 'button',
            className: savedPath === '' ? 'pmq-btn pmq-btn-primary' : 'pmq-btn pmq-btn-secondary',
            disabled: downloading,
            onClick: () => { void download() },
          }, t(downloading ? 'dialog.downloading' : 'dialog.download')))))
    }

    function ImportDialog({ question, t, timerHeld, timerAvailable, onHoldTimer, onClose, onSubmitted }) {
      const items = normalizeQuestions(question.questions)
      const pageStrings = makePageStrings(t)
      const [mode, setMode] = React.useState('paste')
      const [raw, setRaw] = React.useState('')
      const [draft, setDraft] = React.useState(null)
      const [error, setError] = React.useState('')
      const [submitting, setSubmitting] = React.useState(false)
      const [sent, setSent] = React.useState(false)
      const [invalidIndex, setInvalidIndex] = React.useState(null)
      const dialogRef = React.useRef(null)
      const headingRef = React.useRef(null)
      const card = React.useSyncExternalStore(
        typeof question.subscribe === 'function' ? question.subscribe : NO_QUESTION_SUBSCRIPTION,
        typeof question.snapshot === 'function' ? question.snapshot : NO_QUESTION_SNAPSHOT,
      )
      const busy = submitting || sent

      React.useEffect(() => {
        const dialog = dialogRef.current
        if (dialog === null) return undefined
        if (!dialog.open && typeof dialog.showModal === 'function') {
          try {
            dialog.showModal()
          } catch (error) {
            dialog.setAttribute('open', '')
          }
        } else if (!dialog.open) {
          dialog.setAttribute('open', '')
        }
        return () => {
          if (dialog.open && typeof dialog.close === 'function') dialog.close()
        }
      }, [])

      React.useEffect(() => {
        if (headingRef.current !== null && typeof headingRef.current.focus === 'function') {
          headingRef.current.focus()
        }
      }, [mode])

      React.useEffect(() => {
        if (sent && card?.state === 'continued') {
          setSent(false)
          setError(t('import.error.retry'))
        }
      }, [sent, card?.state, t])

      const close = () => {
        if (!busy) onClose()
      }

      const parseReply = () => {
        const parsed = readImportedReply(raw, question.questions)
        if (!parsed.ok) {
          setError(t(`import.error.${parsed.reason}`))
          return
        }
        setDraft(parsed.answers.map((answer) => ({
          selected: answer.selected.slice(),
          custom: answer.custom,
          skipped: answer.skipped,
        })))
        setError('')
        setInvalidIndex(null)
        setMode('review')
        const body = dialogRef.current?.querySelector('.pmq-dialog-body')
        if (body) body.scrollTop = 0
      }

      const setDraftAt = (index, patch) => {
        setDraft((current) => {
          if (current === null) return current
          return current.map((item, itemIndex) => (
            itemIndex === index ? { ...item, ...patch } : item
          ))
        })
        setInvalidIndex(null)
        setError('')
      }

      const submit = async () => {
        const incomplete = firstIncompleteQuestion(draft, items)
        if (incomplete >= 0) {
          setInvalidIndex(incomplete)
          setError(t('import.error.answer'))
          const targetQuestion = dialogRef.current?.querySelector(`[data-import-question="${incomplete}"]`)
          if (targetQuestion) {
            if (typeof targetQuestion.scrollIntoView === 'function') {
              targetQuestion.scrollIntoView({ block: 'center' })
            }
            const target = targetQuestion.querySelector('input:not(:disabled), textarea:not(:disabled)')
            if (target && typeof target.focus === 'function') target.focus()
          }
          return
        }
        const answers = answersFromDraft(draft, items)
        if (answers === null) {
          setError(t('import.error.answer'))
          return
        }
        if (typeof question.answer !== 'function') {
          setError(t('import.unavailable'))
          return
        }
        const channel = card?.channel
        if (channel === undefined || channel === 'none') {
          setError(t('import.unavailable'))
          return
        }
        setSubmitting(true)
        setError('')
        setInvalidIndex(null)
        try {
          await question.answer({ answers })
          if (channel === 'rpc') {
            setSubmitting(false)
            setSent(false)
            if (typeof question.dismiss === 'function') {
              try {
                await question.dismiss()
              } catch (dismissError) {
                // The RPC answer was accepted; hiding the card is presentation only.
              }
            }
            onSubmitted()
          } else {
            setSubmitting(false)
            setSent(true)
          }
        } catch (cause) {
          setSubmitting(false)
          setError(t('import.error.submit', {
            message: cause instanceof Error ? cause.message : String(cause),
          }))
        }
      }

      const isReview = mode === 'review' && draft !== null
      const title = isReview ? t('import.reviewTitle') : t('import.title')
      const description = isReview ? t('import.reviewHint') : t('import.description')
      const errorMessage = error === ''
        ? null
        : h('p', { id: 'pmq-import-error', className: 'pmq-import-error', role: 'alert' }, error)

      let content
      if (!isReview) {
        content = h(React.Fragment, null,
          h('label', { className: 'pmq-note-label', htmlFor: 'pmq-import-reply' }, t('import.pasteLabel')),
          h('textarea', {
            id: 'pmq-import-reply',
            className: 'pmq-note pmq-import-reply',
            rows: 6,
            value: raw,
            placeholder: t('import.placeholder'),
            onChange: (event) => { setRaw(event.target.value) },
          }),
          errorMessage)
      } else {
        content = h(React.Fragment, null,
          h('p', { className: 'pmq-hint pmq-import-confirm' },
            t(card?.state === 'continued' || card?.channel === 'rpc'
              ? 'import.confirmNoticeContinued'
              : 'import.confirmNotice')),
          h('div', { className: 'pmq-import-review' },
            items.map((item, index) => {
              const answer = draft[index]
              const otherLabel = item.options.length === 0
                ? pageStrings.otherFree
                : item.multi
                  ? pageStrings.otherMulti
                  : pageStrings.otherSingle
              const choose = (option, checked) => {
                if (item.multi) {
                  const selected = checked
                    ? [...answer.selected, option.value]
                    : answer.selected.filter((value) => value !== option.value)
                  setDraftAt(index, { selected, skipped: false })
                } else if (checked) {
                  setDraftAt(index, { selected: [option.value], custom: '', skipped: false })
                }
              }
              return h('div', {
                key: index,
                className: 'pmq-import-question',
                'data-import-question': index,
                'data-invalid': invalidIndex === index ? 'true' : undefined,
              },
                item.header === '' ? null : h('div', { className: 'pmq-preview-header' }, item.header),
                h('div', { className: 'pmq-import-q' }, `${index + 1}. ${item.question}`),
                item.detail === '' ? null : h('div', { className: 'pmq-import-detail' }, item.detail),
                h('fieldset', {
                  className: 'pmq-import-controls',
                  disabled: answer.skipped,
                  'aria-invalid': invalidIndex === index ? 'true' : undefined,
                  'aria-describedby': invalidIndex === index ? 'pmq-import-error' : undefined,
                },
                  h('legend', { className: 'pmq-sr-only' }, item.question),
                  item.options.map((option, optionIndex) => h('label', {
                    key: optionIndex,
                    className: 'pmq-import-option',
                  },
                  h('input', {
                    type: item.multi ? 'checkbox' : 'radio',
                    name: `pmq-import-${index}`,
                    value: option.value,
                    checked: answer.selected.includes(option.value),
                    onChange: (event) => { choose(option, event.target.checked) },
                  }),
                  h('span', { className: 'pmq-import-option-body' },
                    h('span', { className: 'pmq-import-option-label' },
                      option.label,
                      option.recommended
                        ? h('span', { className: 'pmq-import-rec' }, ` · ${pageStrings.recommended}`)
                        : null),
                    option.description === ''
                      ? null
                      : h('span', { className: 'pmq-import-option-desc' }, option.description)))),
                  h('div', { className: 'pmq-import-other' },
                    h('label', { htmlFor: `pmq-import-other-${index}` }, otherLabel),
                    h('textarea', {
                      id: `pmq-import-other-${index}`,
                      rows: 2,
                      value: answer.custom,
                      placeholder: pageStrings.customPlaceholder,
                      onChange: (event) => {
                        const custom = event.target.value
                        setDraftAt(index, {
                          custom,
                          ...(item.multi ? {} : { selected: custom.trim() === '' ? answer.selected : [] }),
                        })
                      },
                    }))),
                h('label', { className: 'pmq-import-skip' },
                  h('input', {
                    type: 'checkbox',
                    checked: answer.skipped,
                    onChange: (event) => { setDraftAt(index, { skipped: event.target.checked }) },
                  }),
                  h('span', null, pageStrings.skip)),
                answer.skipped
                  ? h('p', { className: 'pmq-preview-meta' }, pageStrings.skipped)
                  : null)
            })),
          sent ? h('p', { className: 'pmq-notice', role: 'status' }, t('import.sent')) : null,
          errorMessage)
      }

      return h('dialog', {
        ref: dialogRef,
        className: 'pmq-dialog',
        'aria-labelledby': 'pmq-import-title',
        'aria-describedby': 'pmq-import-desc',
        onCancel: (event) => {
          event.preventDefault()
          close()
        },
        onClick: (event) => {
          if (event.target === event.currentTarget) close()
        },
      }, h('div', { className: 'pmq-dialog-inner' },
        h('header', { className: 'pmq-dialog-head' },
          h('div', null,
            h('h2', {
              id: 'pmq-import-title',
              ref: headingRef,
              className: 'pmq-dialog-title',
              tabIndex: -1,
            }, title),
            h('p', { id: 'pmq-import-desc', className: 'pmq-dialog-desc' }, description)),
          h('button', {
            type: 'button',
            className: 'pmq-close',
            'aria-label': t('dialog.close'),
            title: t('dialog.close'),
            disabled: busy,
            onClick: close,
          }, h(CloseIcon))),
        h('div', { className: 'pmq-dialog-body' },
          h(TimerHint, { t, timerHeld, timerAvailable, onHoldTimer }),
          content),
        h('footer', { className: 'pmq-dialog-foot' },
          isReview
            ? h('button', {
                type: 'button',
                className: 'pmq-btn pmq-btn-secondary',
                disabled: busy,
                onClick: () => { setMode('paste'); setError(''); setInvalidIndex(null) },
              }, t('import.back'))
            : null,
          h('button', {
            type: 'button',
            className: 'pmq-btn pmq-btn-secondary',
            disabled: busy,
            onClick: close,
          }, t('dialog.cancel')),
          isReview
            ? h('button', {
                type: 'button',
                className: 'pmq-btn pmq-btn-primary',
                disabled: busy,
                'aria-busy': busy || undefined,
                onClick: () => { void submit() },
              }, t(sent ? 'import.sent' : submitting ? 'import.submitting' : 'import.submit'))
            : h('button', {
                type: 'button',
                className: 'pmq-btn pmq-btn-primary',
                disabled: raw.trim() === '' || busy,
                onClick: parseReply,
              }, t('import.parse')))))
    }

    function selectMainSessionId(snapshot) {
      for (const summary of Object.values(snapshot.byId)) {
        if ((summary.retainedBy?.mainView ?? 0) > 0) return summary.id
      }
      return undefined
    }

    function PmShareOverlay({
      useSessions, t, pendingInteractions, localeTag, getFileActions, revealFile,
    }) {
      const activeSessionId = useSessions(selectMainSessionId)
      const pending = React.useSyncExternalStore(
        (listener) => pendingInteractions.subscribe(listener),
        () => shareableQuestionFor(pendingInteractions.getSnapshot(), activeSessionId),
      )
      const card = React.useSyncExternalStore(
        pending !== undefined && typeof pending.subscribe === 'function'
          ? pending.subscribe
          : NO_QUESTION_SUBSCRIPTION,
        pending !== undefined && typeof pending.snapshot === 'function'
          ? pending.snapshot
          : NO_QUESTION_SNAPSHOT,
      )
      const [mode, setMode] = React.useState('closed')
      const [timerHeld, setTimerHeld] = React.useState(false)
      const questionKey = pending === undefined ? undefined : pending.key
      const timerAvailable = card?.countdown !== undefined || card?.autoReject !== undefined
      const anchorRef = React.useRef(null)
      const placement = useQuestionCardPlacement(questionKey, anchorRef)

      React.useEffect(() => {
        setMode('closed')
        setTimerHeld(false)
      }, [questionKey])

      if (pending === undefined) return null
      const openDialog = (nextMode) => {
        setMode(nextMode)
      }
      const holdCurrentTimer = () => {
        if (holdQuestionTimer(pending)) setTimerHeld(true)
      }
      const actionButtons = h('div', { className: 'pmq-floating-actions' },
        h('button', {
          type: 'button',
          className: 'pmq-trigger',
          'aria-label': t('dock.aria'),
          title: t('dock.label'),
          'aria-haspopup': 'dialog',
          onClick: () => { openDialog('share') },
        }, h(ShareIcon), h('span', null, t('dock.label'))),
        h('button', {
          type: 'button',
          className: 'pmq-trigger',
          title: t('import.title'),
          'aria-haspopup': 'dialog',
          onClick: () => { openDialog('import') },
        }, h(ImportIcon), h('span', null, t('dock.import'))))
      const actions = h('div', {
        ref: anchorRef,
        className: 'pmq-floating',
        'data-pmq-placement': placement === null ? 'corner' : placement.kind,
        style: placement === null
          ? undefined
          : placement.kind === 'header'
            ? {
                right: `${placement.right}px`,
                top: `${placement.top}px`,
                bottom: 'auto',
                maxWidth: `${placement.maxWidth}px`,
                transform: 'translateY(-50%)',
              }
            : {
                right: `${placement.right}px`,
                bottom: `${placement.bottom}px`,
                maxWidth: `${placement.maxWidth}px`,
              },
      }, actionButtons)
      const modal = mode === 'share'
        ? h(ShareDialog, {
            question: pending,
            t,
            localeTag: localeTag(),
            timerHeld,
            timerAvailable,
            onHoldTimer: holdCurrentTimer,
            getFileActions,
            revealFile,
            onClose: () => { setMode('closed') },
          })
        : mode === 'import'
          ? h(ImportDialog, {
              question: pending,
              t,
              timerHeld,
              timerAvailable,
              onHoldTimer: holdCurrentTimer,
              onClose: () => { setMode('closed') },
              onSubmitted: () => { setMode('closed') },
            })
          : null
      return h(React.Fragment, null,
        h('style', null, HOST_CSS),
        actions,
        modal)
    }

    const plugin = {
      inject: ['slots', 'uiSession', 'locale'],
      apply(ctx) {
        const pendingInteractions = ctx.uiSession.pendingInteractions
        const getFileActions = () => ctx.get('fileActions')
        let revealImplementation = null
        const revealFile = async (path) => {
          if (revealImplementation === null) throw new Error('Desktop file location is unavailable')
          await revealImplementation(path)
        }
        ctx.inject(['remote', 'remote.desktopFiles'], (scope) => {
          revealImplementation = async (path) => {
            const opened = await scope.remote.desktopFiles.open({
              path,
              action: 'reveal',
            }, new AbortController().signal)
            if (!opened || opened.ok === false) throw new Error('File location unavailable')
          }
        })
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'pm-question-share: dictionaries')
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'pm-question-share',
          order: 80,
          locale: NS,
        }, (props) => h(PmShareOverlay, {
          ...props,
          pendingInteractions,
          localeTag: () => ctx.locale.getSnapshot().active,
          getFileActions,
          revealFile,
        })))
      },
    }
    return plugin
  },
})
