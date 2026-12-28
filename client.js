window.__ModuleLoader__.load({
  id: 'dsh-reply-completion-notify',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'replyCompletionNotify'
    const SETTINGS_NAMESPACE = 'reply-completion-notify'
    const DEFAULT_DURATION_SEC = 5
    const MAX_SOUND_BYTES = 2 * 1024 * 1024
    const SOUND_ACCEPT = '.mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/x-wav,audio/mp4,audio/x-m4a,audio/m4a'
    const SOUND_DB_NAME = 'dsh-reply-completion-notify'
    const SOUND_STORE_NAME = 'sounds'
    const SOUND_KEY = 'custom'
    const DEFAULTS = Object.freeze({
      enabled: true,
      notifyOnCovered: true,
      notifyOnMinimized: true,
      notifyOnTray: true,
      notifyOnFailure: true,
      // Legacy mute switch, kept so pre-1.2 preferences can be migrated.
      silent: true,
      soundMode: 'silent',
      showSessionName: true,
      showSummary: true,
      minDurationSec: 0,
      titlePrefix: '',
      durationMode: 'seconds',
      durationSec: DEFAULT_DURATION_SEC,
    })
    const SETTINGS_FIELDS = Object.keys(DEFAULTS)

    const DICTS = {
      en: {
        title: 'Reply complete',
        failedTitle: 'Reply failed',
        'settings.nav': 'Reply alerts',
        'settings.title': 'Reply completion alerts',
        'settings.description': 'Shows a Windows notification when a reply completes while the DeepSeek Harness desktop window is not in the foreground.',
        'settings.general': 'General',
        'settings.enabled': 'Enable reply alerts',
        'settings.enabledHint': 'Turn off to stop all completion notifications. The test button still works.',
        'settings.triggers': 'When to notify',
        'settings.covered': 'Obscured or unfocused',
        'settings.coveredHint': 'The window is visible but covered by another window or unfocused.',
        'settings.minimized': 'Minimized to the taskbar',
        'settings.minimizedHint': 'The window is minimized to the Windows taskbar.',
        'settings.tray': 'Hidden in the system tray',
        'settings.trayHint': 'The window is hidden to the system tray.',
        'settings.delivery': 'Notification style',
        'settings.failure': 'Notify on failure',
        'settings.failureHint': 'Use the “Reply failed” title when the turn failed.',
        'settings.sound': 'Notification sound',
        'settings.soundHint': 'Sound played when a notification appears. Custom audio stays on this computer and supports MP3, WAV, or M4A up to 2 MB.',
        'settings.soundSilent': 'Silent',
        'settings.soundSystem': 'System sound',
        'settings.soundCustom': 'Custom audio',
        'settings.soundNone': 'No custom audio imported.',
        'settings.soundImport': 'Import audio',
        'settings.soundReplace': 'Replace audio',
        'settings.soundPreview': 'Preview',
        'settings.soundDelete': 'Delete',
        'settings.soundImported': 'Custom notification sound imported.',
        'settings.soundDeleted': 'Custom notification sound deleted.',
        'settings.soundUnsupported': 'Choose an MP3, WAV, or M4A audio file.',
        'settings.soundTooLarge': 'The audio file must be 2 MB or smaller.',
        'settings.soundUnplayable': 'This audio file cannot be played. Choose another file.',
        'settings.soundStorageFailed': 'Could not save or remove the audio on this computer. Please try again.',
        'settings.soundPlayFailed': 'Could not play the audio.',
        'settings.content': 'Content and title',
        'settings.showSessionName': 'Show session name',
        'settings.showSessionNameHint': 'Include the session name in the notification body.',
        'settings.showSummary': 'Show reply summary',
        'settings.showSummaryHint': 'Show the first 30 characters of the reply; add “......” when it is longer.',
        'settings.titlePrefix': 'Notification title prefix',
        'settings.titlePrefixHint': 'Placed before “Reply complete” or “Reply failed”. Leave empty for no prefix.',
        'settings.titlePrefixPlaceholder': 'e.g. DSH · ',
        'settings.minDuration': 'Minimum task duration (seconds)',
        'settings.minDurationHint': 'Only notify for replies that take longer than this many seconds. 0 means no limit.',
        'settings.minDurationInvalid': 'Enter a number of seconds greater than or equal to 0.',
        'settings.duration': 'Notification duration',
        'settings.durationHint': 'How long each notification stays visible. The test notification uses the same setting.',
        'settings.durationSeconds': 'Custom duration (seconds)',
        'settings.durationSecondsHint': 'Close the notification automatically after the specified number of seconds.',
        'settings.durationForever': 'Keep until clicked',
        'settings.durationForeverHint': 'Do not close the notification automatically. It stays until you click it; Windows may still dismiss it.',
        'settings.durationSecInvalid': 'Enter a whole number of seconds greater than or equal to 1.',
        'settings.secondsUnit': 'seconds',
        'settings.testing': 'Test',
        'settings.testButton': 'Send test notification',
        'settings.testHint': 'Sends a test notification now, regardless of the trigger settings above.',
        'settings.testSent': 'Test notification sent.',
        'settings.testFailed': 'Could not send the test notification. Check Windows notification permissions.',
        'settings.reset': 'Restore defaults',
        'settings.saved': 'Saved.',
        'settings.saving': 'Saving…',
        'settings.saveFailed': 'Could not save. Please try again.',
        'settings.resetDone': 'Defaults restored.',
        'settings.resetFailed': 'Could not restore defaults. Please try again.',
        'settings.loading': 'Loading settings…',
        'settings.unavailable': 'These settings are unavailable in this environment.',
        'settings.readOnly': 'Settings are read-only right now.',
        'settings.testTitle': 'Reply complete (test)',
        'settings.testBody': 'This is a test notification from the settings page.',
      },
      zh: {
        title: '回复完成',
        failedTitle: '回复失败',
        'settings.nav': '回复提醒',
        'settings.title': '回复完成提醒',
        'settings.description': '当 DeepSeek Harness 桌面窗口不在前台且一轮回复结束时，显示 Windows 系统通知。',
        'settings.general': '通用',
        'settings.enabled': '启用回复提醒',
        'settings.enabledHint': '关闭后不再发送回复完成通知；测试按钮仍可使用。',
        'settings.triggers': '触发场景',
        'settings.covered': '被遮挡或失焦',
        'settings.coveredHint': '窗口仍可见，但被其他窗口遮挡或失去焦点。',
        'settings.minimized': '最小化到任务栏',
        'settings.minimizedHint': '窗口最小化到 Windows 任务栏时提醒。',
        'settings.tray': '隐藏到系统托盘',
        'settings.trayHint': '窗口隐藏到系统托盘时提醒。',
        'settings.delivery': '提醒方式',
        'settings.failure': '回复失败时提醒',
        'settings.failureHint': '失败时标题显示“回复失败”。',
        'settings.sound': '提示音',
        'settings.soundHint': '通知出现时播放的声音。自定义音频只保存在本机，支持 MP3、WAV 或 M4A，最大 2 MB。',
        'settings.soundSilent': '静音',
        'settings.soundSystem': '系统提示音',
        'settings.soundCustom': '自定义音频',
        'settings.soundNone': '尚未导入自定义音频。',
        'settings.soundImport': '导入音频',
        'settings.soundReplace': '替换音频',
        'settings.soundPreview': '试听',
        'settings.soundDelete': '删除',
        'settings.soundImported': '已导入自定义提示音。',
        'settings.soundDeleted': '已删除自定义提示音。',
        'settings.soundUnsupported': '请选择 MP3、WAV 或 M4A 音频文件。',
        'settings.soundTooLarge': '音频文件不能超过 2 MB。',
        'settings.soundUnplayable': '无法播放这个音频文件，请换一个。',
        'settings.soundStorageFailed': '无法在本机保存或删除音频，请重试。',
        'settings.soundPlayFailed': '无法播放音频。',
        'settings.content': '内容与标题',
        'settings.showSessionName': '显示会话名',
        'settings.showSessionNameHint': '在通知正文中显示会话名称。',
        'settings.showSummary': '显示回复摘要',
        'settings.showSummaryHint': '显示回复的前 30 个字符，超出时以“......”结尾。',
        'settings.titlePrefix': '通知标题前缀',
        'settings.titlePrefixHint': '显示在“回复完成 / 回复失败”前，可留空。',
        'settings.titlePrefixPlaceholder': '例如：DSH · ',
        'settings.minDuration': '最短任务时长（秒）',
        'settings.minDurationHint': '只提醒耗时超过该秒数的回复；0 表示不限。',
        'settings.minDurationInvalid': '请输入不小于 0 的秒数。',
        'settings.duration': '显示时长',
        'settings.durationHint': '通知在屏幕上停留的时间；测试通知也使用此设置。',
        'settings.durationSeconds': '自定义时长（秒）',
        'settings.durationSecondsHint': '通知在指定的秒数后自动关闭。',
        'settings.durationForever': '永久显示',
        'settings.durationForeverHint': '通知不会自动关闭，直到你点击它；Windows 仍可能将其收起。',
        'settings.durationSecInvalid': '请输入不小于 1 的整数秒数。',
        'settings.secondsUnit': '秒',
        'settings.testing': '测试',
        'settings.testButton': '发送测试通知',
        'settings.testHint': '立即发送一条测试通知，不受上面的触发场景影响。',
        'settings.testSent': '测试通知已发送。',
        'settings.testFailed': '无法发送测试通知，请检查 Windows 通知权限。',
        'settings.reset': '恢复默认',
        'settings.saved': '已保存。',
        'settings.saving': '保存中…',
        'settings.saveFailed': '保存失败，请重试。',
        'settings.resetDone': '已恢复默认设置。',
        'settings.resetFailed': '恢复默认失败，请重试。',
        'settings.loading': '正在加载设置…',
        'settings.unavailable': '当前环境没有提供此设置。',
        'settings.readOnly': '当前设置为只读，暂时无法修改。',
        'settings.testTitle': '回复完成（测试）',
        'settings.testBody': '这是一条来自设置页的测试通知。',
      },
    }

    const SETTINGS_CSS = `
      .rcn-page { display: flex; flex-direction: column; gap: 24px; width: 100%; min-width: 0; padding: 8px 0; color: var(--dsw-alias-label-primary); }
      .rcn-heading { display: flex; flex-direction: column; gap: 4px; }
      .rcn-title { margin: 0; font-size: 18px; line-height: 28px; font-weight: 500; }
      .rcn-description { margin: 0; font-size: 13px; line-height: 22px; color: var(--dsw-alias-label-secondary); }
      .rcn-group { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
      .rcn-group-title { margin: 0; font-size: 13px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); }
      .rcn-card { min-width: 0; padding: 0 16px; border: 0.5px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); }
      .rcn-row { display: flex; align-items: center; gap: 16px; padding: 14px 0; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
      .rcn-row:last-child { border-bottom: none; }
      .rcn-row-text { flex: 1; min-width: 0; }
      .rcn-row-label { font-size: 13px; line-height: 20px; font-weight: 500; }
      .rcn-row-hint { margin-top: 2px; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .rcn-switch { position: relative; flex: 0 0 auto; width: 38px; height: 22px; margin: 0; padding: 0; border: 0; border-radius: 999px; background: var(--dsw-alias-border-l2); cursor: pointer; }
      .rcn-switch[aria-checked="true"] { background: var(--dsw-alias-brand-primary); }
      .rcn-thumb { display: block; width: 18px; height: 18px; margin-left: 2px; border-radius: 50%; background: var(--dsw-alias-bg-layer-1); transition: transform 120ms ease; }
      .rcn-switch[aria-checked="true"] .rcn-thumb { transform: translateX(16px); }
      .rcn-switch:focus-visible, .rcn-button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .rcn-switch:disabled, .rcn-button:disabled { opacity: 0.45; cursor: default; }
      .rcn-input { flex: 0 0 auto; width: 200px; height: 32px; box-sizing: border-box; margin: 0; padding: 0 10px; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 13px; }
      .rcn-input::placeholder { color: var(--dsw-alias-label-secondary); }
      .rcn-number { width: 88px; text-align: right; }
      .rcn-input:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .rcn-input:disabled { opacity: 0.45; cursor: default; }
      .rcn-duration-row { align-items: stretch; }
      .rcn-duration-group { display: flex; flex: 1; flex-direction: column; gap: 12px; min-width: 0; }
      .rcn-duration-head { display: flex; flex-direction: column; }
      .rcn-choice { display: flex; align-items: flex-start; gap: 8px; min-width: 0; cursor: pointer; }
      .rcn-radio { flex: 0 0 auto; width: 16px; height: 16px; margin: 2px 0 0; accent-color: var(--dsw-alias-brand-primary); cursor: pointer; }
      .rcn-radio:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .rcn-radio:disabled { opacity: 0.45; cursor: default; }
      .rcn-choice-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .rcn-choice-label { font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); }
      .rcn-choice-hint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .rcn-duration-input { display: flex; align-items: center; gap: 8px; margin: -4px 0 0 24px; }
      .rcn-duration-number { width: 100px; }
      .rcn-duration-unit { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .rcn-sound-row { align-items: stretch; }
      .rcn-sound-group { display: flex; flex: 1; flex-direction: column; gap: 12px; min-width: 0; }
      .rcn-sound-options { display: flex; flex-wrap: wrap; gap: 8px 18px; }
      .rcn-sound-option { display: flex; align-items: center; gap: 6px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-primary); cursor: pointer; }
      .rcn-sound-option .rcn-radio { margin: 0; }
      .rcn-sound-custom { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
      .rcn-sound-file { min-width: 0; font-size: 13px; line-height: 20px; overflow-wrap: anywhere; }
      .rcn-sound-file-empty { color: var(--dsw-alias-label-secondary); }
      .rcn-sound-actions { gap: 8px; }
      .rcn-test-row { align-items: flex-start; }
      .rcn-test-copy { flex: 1; min-width: 0; }
      .rcn-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
      .rcn-button { appearance: none; border: 0.5px solid var(--dsw-alias-border-l2); border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary); padding: 6px 12px; font: inherit; font-size: 13px; line-height: 20px; cursor: pointer; }
      .rcn-button:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
      .rcn-actions .rcn-button { flex: 0 0 auto; }
      .rcn-message { min-height: 18px; margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
      .rcn-message[data-kind="success"] { color: var(--dsw-alias-state-success-primary); }
      .rcn-message[data-kind="error"] { color: var(--dsw-alias-state-error-primary); }
      .rcn-empty { margin: 0; font-size: 13px; line-height: 22px; color: var(--dsw-alias-label-secondary); }
      @media (max-width: 480px) { .rcn-row { align-items: flex-start; } }
    `

    function isDesktopWindow() {
      try {
        return window.dshDesktop?.protocolVersion === 1
          && location.protocol === 'dsh-app:'
          && /Windows/i.test(navigator.userAgent)
      } catch (_error) {
        return false
      }
    }

    function canNotify() {
      return isDesktopWindow()
        && typeof Notification !== 'undefined'
        && typeof Notification === 'function'
    }

    function getAwayKind() {
      if (!canNotify()) return null
      if (document.visibilityState === 'visible') {
        return document.hasFocus() ? null : 'covered'
      }
      // Taskbar-minimized Chromium windows report off-screen coordinates
      // (about -32000, scaled by DPI); a window hidden with BrowserWindow.hide()
      // keeps its normal bounds while document.visibilityState becomes hidden.
      const offScreen = window.screenX <= -10000 || window.screenY <= -10000
        || window.outerWidth <= 1 || window.outerHeight <= 1
      return offScreen ? 'minimized' : 'tray'
    }

    function requestPermission() {
      if (!canNotify() || Notification.permission !== 'default') return
      try {
        const pending = Notification.requestPermission()
        if (pending && typeof pending.catch === 'function') pending.catch(() => {})
      } catch (_error) {
        // Permission failure is not actionable here; the next completion stays silent.
      }
    }

    const SUMMARY_LENGTH = 30
    const SUMMARY_SUFFIX = '......'
    const REPLY_WAIT_MS = 1500
    const MAX_TIMEOUT_MS = 2147483647

    function normalizeDurationSec(value) {
      const parsed = Number(value)
      return Number.isFinite(parsed) && parsed >= 1 && Number.isFinite(parsed * 1000)
        ? Math.round(parsed)
        : DEFAULT_DURATION_SEC
    }

    function resolveDuration(settings) {
      if (settings.durationMode === 'forever') return { mode: 'forever' }
      return { mode: 'seconds', ms: normalizeDurationSec(settings.durationSec) * 1000 }
    }

    function normalizeSoundMode(value) {
      return value === 'silent' || value === 'system' || value === 'custom' ? value : null
    }

    function effectiveSoundMode(snapshot, values) {
      const user = snapshot && snapshot.user && typeof snapshot.user === 'object' ? snapshot.user : {}
      const userMode = normalizeSoundMode(user.soundMode)
      if (userMode !== null) return userMode
      if (user.silent === false) return 'system'
      const resolvedMode = normalizeSoundMode(values && values.soundMode)
      if (resolvedMode !== null && resolvedMode !== 'silent') return resolvedMode
      const base = snapshot && snapshot.base && typeof snapshot.base === 'object' ? snapshot.base : {}
      if (base.silent === false && user.silent !== true) return 'system'
      return resolvedMode || 'silent'
    }

    function isSupportedSoundFile(file) {
      if (!file) return false
      if (!/\.(?:mp3|wav|m4a)$/i.test(String(file.name || ''))) return false
      const type = String(file.type || '').toLowerCase().split(';')[0].trim()
      if (type === '') return true
      return type === 'audio/mpeg' || type === 'audio/mp3'
        || type === 'audio/wav' || type === 'audio/x-wav' || type === 'audio/wave'
        || type === 'audio/mp4' || type === 'audio/m4a' || type === 'audio/x-m4a'
    }

    function formatBytes(bytes) {
      const value = Number(bytes)
      if (!Number.isFinite(value) || value < 0) return ''
      if (value < 1024) return `${Math.round(value)} B`
      if (value < 1024 * 1024) return `${(value / 1024).toFixed(value < 10240 ? 1 : 0)} KB`
      return `${(value / (1024 * 1024)).toFixed(1)} MB`
    }

    let soundDbPromise = null

    function openSoundDb() {
      if (soundDbPromise !== null) return soundDbPromise
      soundDbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('IndexedDB is unavailable'))
          return
        }
        let request
        try {
          request = indexedDB.open(SOUND_DB_NAME, 1)
        } catch (error) {
          reject(error)
          return
        }
        request.onupgradeneeded = () => {
          const db = request.result
          if (!db.objectStoreNames.contains(SOUND_STORE_NAME)) db.createObjectStore(SOUND_STORE_NAME)
        }
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error || new Error('Could not open the audio store'))
        request.onblocked = () => reject(new Error('The audio store is blocked'))
      }).catch((error) => {
        soundDbPromise = null
        throw error
      })
      return soundDbPromise
    }

    function readCustomSound() {
      return openSoundDb().then((db) => new Promise((resolve, reject) => {
        const tx = db.transaction(SOUND_STORE_NAME, 'readonly')
        const request = tx.objectStore(SOUND_STORE_NAME).get(SOUND_KEY)
        request.onsuccess = () => {
          const record = request.result
          resolve(record && record.blob ? record : null)
        }
        request.onerror = () => reject(request.error || new Error('Could not read the custom sound'))
        tx.onerror = () => reject(tx.error || new Error('Could not read the custom sound'))
        tx.onabort = () => reject(tx.error || new Error('Could not read the custom sound'))
      }))
    }

    function writeCustomSound(record) {
      return openSoundDb().then((db) => new Promise((resolve, reject) => {
        const tx = db.transaction(SOUND_STORE_NAME, 'readwrite')
        const request = tx.objectStore(SOUND_STORE_NAME).put(record, SOUND_KEY)
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error || request.error || new Error('Could not save the custom sound'))
        tx.onabort = () => reject(tx.error || new Error('Could not save the custom sound'))
      }))
    }

    function deleteCustomSound() {
      return openSoundDb().then((db) => new Promise((resolve, reject) => {
        const tx = db.transaction(SOUND_STORE_NAME, 'readwrite')
        tx.objectStore(SOUND_STORE_NAME).delete(SOUND_KEY)
        tx.oncomplete = () => resolve()
        tx.onerror = () => reject(tx.error || new Error('Could not delete the custom sound'))
        tx.onabort = () => reject(tx.error || new Error('Could not delete the custom sound'))
      }))
    }

    function checkPlayableSound(blob) {
      return new Promise((resolve) => {
        if (typeof Audio === 'undefined' || typeof URL === 'undefined'
          || typeof URL.createObjectURL !== 'function') {
          resolve(false)
          return
        }
        let url
        try {
          url = URL.createObjectURL(blob)
        } catch (_error) {
          resolve(false)
          return
        }
        let audio
        try {
          audio = new Audio()
        } catch (_error) {
          try { URL.revokeObjectURL(url) } catch (_ignored) {}
          resolve(false)
          return
        }
        let settled = false
        let timer = null
        const finish = (ok) => {
          if (settled) return
          settled = true
          if (timer !== null) clearTimeout(timer)
          try { audio.removeEventListener('loadedmetadata', onLoaded) } catch (_error) {}
          try { audio.removeEventListener('error', onError) } catch (_error) {}
          try { audio.pause() } catch (_error) {}
          try { URL.revokeObjectURL(url) } catch (_error) {}
          resolve(ok)
        }
        const onLoaded = () => finish(true)
        const onError = () => finish(false)
        audio.addEventListener('loadedmetadata', onLoaded, { once: true })
        audio.addEventListener('error', onError, { once: true })
        timer = setTimeout(() => finish(false), 5000)
        try {
          audio.preload = 'metadata'
          audio.src = url
          if (typeof audio.load === 'function') audio.load()
        } catch (_error) {
          finish(false)
        }
      })
    }

    let currentSoundAudio = null
    let currentSoundUrl = null
    let soundRequest = 0

    function stopCurrentSound() {
      const audio = currentSoundAudio
      currentSoundAudio = null
      if (audio !== null) {
        try { audio.pause() } catch (_error) {}
      }
      const url = currentSoundUrl
      currentSoundUrl = null
      if (url !== null) {
        try { URL.revokeObjectURL(url) } catch (_error) {}
      }
    }

    function startCustomSound(record) {
      return new Promise((resolve) => {
        if (!record || !record.blob || typeof Audio === 'undefined'
          || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') {
          resolve(false)
          return
        }
        let url
        try {
          url = URL.createObjectURL(record.blob)
        } catch (_error) {
          resolve(false)
          return
        }
        let audio
        try {
          audio = new Audio(url)
        } catch (_error) {
          try { URL.revokeObjectURL(url) } catch (_ignored) {}
          resolve(false)
          return
        }
        currentSoundAudio = audio
        currentSoundUrl = url
        let settled = false
        const settle = (ok) => {
          if (settled) return
          settled = true
          resolve(ok)
        }
        const release = () => {
          if (currentSoundAudio !== audio) return
          currentSoundAudio = null
          if (currentSoundUrl === url) {
            currentSoundUrl = null
            try { URL.revokeObjectURL(url) } catch (_ignored) {}
          }
        }
        audio.addEventListener('ended', release, { once: true })
        audio.addEventListener('error', () => {
          release()
          settle(false)
        }, { once: true })
        try {
          const pending = audio.play()
          if (pending && typeof pending.then === 'function') {
            pending.then(() => settle(true), () => {
              release()
              settle(false)
            })
          } else {
            settle(true)
          }
        } catch (_error) {
          release()
          settle(false)
        }
      })
    }

    async function playCustomSoundRecord(record) {
      soundRequest += 1
      stopCurrentSound()
      return startCustomSound(record)
    }

    async function playLatestCustomSound() {
      const request = ++soundRequest
      stopCurrentSound()
      let record
      try {
        record = await readCustomSound()
      } catch (error) {
        console.warn('[reply-completion-notify] could not read the custom sound', error)
        return false
      }
      if (request !== soundRequest) return false
      return startCustomSound(record)
    }

    function summarizeReply(text) {
      const normalized = String(text || '').replace(/\s+/gu, ' ').trim()
      const chars = Array.from(normalized)
      return chars.length > SUMMARY_LENGTH
        ? chars.slice(0, SUMMARY_LENGTH).join('') + SUMMARY_SUFFIX
        : normalized
    }

    function textFromAssistantMessage(event) {
      const content = event.data?.message?.content
      if (!Array.isArray(content)) return ''
      return content
        .filter((block) => block && block.type === 'text' && typeof block.text === 'string')
        .map((block) => block.text)
        .join(' ')
        .trim()
    }

    // Completion unread and the session event stream arrive independently. Only
    // accept a final reply from the turn whose turn/end event has reached the
    // window, so an earlier turn's text cannot be shown as this turn's summary.
    function findFinalReply(entries, since) {
      if (!Array.isArray(entries)) return { ready: false, text: '' }
      let endIndex = -1
      let endEvent = null
      for (let index = entries.length - 1; index >= 0; index--) {
        const entry = entries[index]
        if (!entry || entry.type !== 'event') continue
        const event = entry.event
        if (!event || event.type !== 'turn/end') continue
        endIndex = index
        endEvent = event
        break
      }
      if (endEvent === null) return { ready: false, text: '' }
      if (typeof since === 'number' && Number.isFinite(since) && endEvent.time < since) {
        return { ready: false, text: '' }
      }
      for (let index = endIndex - 1; index >= 0; index--) {
        const entry = entries[index]
        if (!entry || entry.type !== 'event') continue
        const event = entry.event
        if (!event) continue
        if (event.type === 'turn/end') break
        if (event.type !== 'assistant/message') continue
        const text = textFromAssistantMessage(event)
        if (text) return { ready: true, text }
      }
      return { ready: true, text: '' }
    }

    function waitForFinalReply(source, since) {
      return new Promise((resolve) => {
        let settled = false
        let timer = null
        let unsubscribe = () => {}
        const finish = (text) => {
          if (settled) return
          settled = true
          try { unsubscribe() } catch (_error) {}
          if (timer !== null) clearTimeout(timer)
          resolve(text)
        }
        const check = () => {
          const result = findFinalReply(source.getSnapshot().entries, since)
          if (result.ready) finish(result.text)
        }
        try {
          unsubscribe = source.subscribe(check)
        } catch (_error) {
          finish('')
          return
        }
        timer = setTimeout(() => finish(''), REPLY_WAIT_MS)
        check()
      })
    }

    function createNotifier(translate, openSession, getSettings, readLatestReply) {
      const alive = new Set()

      function present(title, body, sessionId, soundMode, duration) {
        if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return false
        try {
          // Custom mode suppresses the system sound and plays the local audio
          // itself; silent mode suppresses both; system mode keeps the OS sound.
          const options = { silent: soundMode !== 'system' }
          if (body) options.body = body
          // Keep the system from hiding the toast before the configured duration.
          // Custom mode closes it on its own timer; forever mode leaves dismissal
          // to the user.
          options.requireInteraction = true
          const notification = new Notification(title, options)
          alive.add(notification)
          let autoCloseTimer = null
          const clearAutoClose = () => {
            if (autoCloseTimer !== null) {
              clearTimeout(autoCloseTimer)
              autoCloseTimer = null
            }
          }
          const forget = () => {
            clearAutoClose()
            alive.delete(notification)
          }
          let handled = false
          const onClick = () => {
            if (handled) return
            handled = true
            // Start dismissal before the session switch and wake-up work so
            // Windows can begin the toast's exit animation immediately.
            try { notification.close() } catch (_error) {}
            forget()
            try { window.focus() } catch (_error) {}
            if (sessionId !== null) {
              try {
                openSession(sessionId)
              } catch (error) {
                console.warn('[reply-completion-notify] could not open session', error)
              }
              // The page cannot restore a minimized BrowserWindow by itself.
              // Navigating a hidden iframe to DSH's registered protocol asks the
              // OS to start DSH; its single-instance handler then shows and
              // focuses the primary window.
              try {
                const frame = document.createElement('iframe')
                frame.style.display = 'none'
                frame.src = 'dsh://open'
                document.body.appendChild(frame)
                setTimeout(() => frame.remove(), 1500)
              } catch (_error) {}
            }
          }
          notification.onclick = onClick
          notification.addEventListener('click', onClick)
          notification.onclose = forget
          notification.onerror = forget

          if (soundMode === 'custom') {
            void playLatestCustomSound().catch((error) => {
              console.warn('[reply-completion-notify] could not play custom sound', error)
            })
          }

          let remainingMs = duration && duration.mode === 'seconds' ? duration.ms : 0
          if (remainingMs > 0) {
            let wait = 0
            const armAutoClose = () => {
              wait = Math.min(remainingMs, MAX_TIMEOUT_MS)
              autoCloseTimer = setTimeout(() => {
                autoCloseTimer = null
                remainingMs -= wait
                if (remainingMs > 0) {
                  armAutoClose()
                  return
                }
                try { notification.close() } catch (_error) {}
                forget()
              }, wait)
            }
            armAutoClose()
          }
          return true
        } catch (error) {
          console.warn('[reply-completion-notify] could not show notification', error)
          return false
        }
      }

      function prefixTitle(settings, content) {
        return (typeof settings.titlePrefix === 'string' ? settings.titlePrefix : '') + content
      }

      async function notify(sessionId, sessionTitle, failed, startedAt) {
        try {
          const settings = getSettings()
          const minimumSec = Number(settings.minDurationSec)
          if (Number.isFinite(minimumSec) && minimumSec > 0) {
            if (startedAt === null || startedAt === undefined) return false
            if (Date.now() - startedAt <= minimumSec * 1000) return false
          }
          if (settings.enabled === false) return false
          const kind = getAwayKind()
          if (kind === null) return false
          if (kind === 'covered' && settings.notifyOnCovered === false) return false
          if (kind === 'minimized' && settings.notifyOnMinimized === false) return false
          if (kind === 'tray' && settings.notifyOnTray === false) return false
          if (failed && settings.notifyOnFailure === false) return false

          let summary = ''
          if (!failed && settings.showSummary !== false) {
            try {
              summary = summarizeReply(await readLatestReply(sessionId, startedAt))
            } catch (error) {
              console.warn('[reply-completion-notify] could not read reply summary', error)
            }
          }

          const lines = []
          if (settings.showSessionName !== false) lines.push(sessionTitle)
          if (summary) lines.push(summary)
          return present(
            prefixTitle(settings, translate(failed ? 'failedTitle' : 'title')),
            lines.join('\n'),
            sessionId,
            settings.soundMode,
            resolveDuration(settings),
          )
        } catch (error) {
          console.warn('[reply-completion-notify] could not deliver notification', error)
          return false
        }
      }

      async function test() {
        if (!canNotify()) return false
        if (Notification.permission === 'default') {
          try { await Notification.requestPermission() } catch (_error) { return false }
        }
        if (Notification.permission !== 'granted') return false
        const settings = getSettings()
        return present(
          prefixTitle(settings, translate('settings.testTitle')),
          translate('settings.testBody'),
          null,
          settings.soundMode,
          resolveDuration(settings),
        )
      }

      return { notify, test }
    }

    function makeObserver(notify) {
      return function ReplyCompletionNotifier(props) {
        const statuses = props.useSessionStatus((snapshot) => snapshot)
        const sessions = props.useSessions((state) => state.byId)
        const previous = React.useRef(null)
        const armed = React.useRef(new Set())
        const notified = React.useRef(new Set())
        const startedAt = React.useRef(new Map())

        React.useEffect(() => {
          const before = previous.current
          previous.current = statuses
          const armedNow = armed.current
          const alreadyNotified = notified.current

          if (before === null) {
            for (const [sessionId, status] of statuses) {
              if (status.running === true) {
                armedNow.add(sessionId)
                startedAt.current.set(sessionId, Date.now())
              }
              if (status.completionUnread === true) alreadyNotified.add(sessionId)
            }
            return
          }
          if (before === statuses) return

          for (const [sessionId, status] of statuses) {
            const old = before.get(sessionId)
            if (old === undefined) {
              if (status.running === true) {
                armedNow.add(sessionId)
                startedAt.current.set(sessionId, Date.now())
              }
              if (status.completionUnread === true) alreadyNotified.add(sessionId)
              continue
            }

            if (old.running !== true && status.running === true) {
              armedNow.add(sessionId)
              alreadyNotified.delete(sessionId)
              startedAt.current.set(sessionId, Date.now())
            }
            if (status.completionUnread !== true) alreadyNotified.delete(sessionId)

            const finished = old.running === true
              && status.running === false
              && status.completionUnread === true
            const newlyUnread = old.completionUnread === false
              && status.completionUnread === true
            if (!finished && !newlyUnread) continue

            const eligible = armedNow.has(sessionId) && !alreadyNotified.has(sessionId)
            armedNow.delete(sessionId)
            alreadyNotified.add(sessionId)
            const started = startedAt.current.get(sessionId) ?? null
            startedAt.current.delete(sessionId)
            if (!eligible) continue

            const title = sessions[sessionId]?.displayTitle || sessionId
            void notify(sessionId, title, status.completionFailed === true, started)
          }

          for (const sessionId of [...armedNow]) {
            if (!statuses.has(sessionId)) armedNow.delete(sessionId)
          }
          for (const sessionId of [...alreadyNotified]) {
            if (!statuses.has(sessionId)) alreadyNotified.delete(sessionId)
          }
          for (const sessionId of [...startedAt.current.keys()]) {
            if (!statuses.has(sessionId)) startedAt.current.delete(sessionId)
          }
        }, [statuses, sessions])

        return null
      }
    }

    function useFormSnapshot(form) {
      const [snapshot, setSnapshot] = React.useState(() => form.getSnapshot())
      React.useEffect(() => {
        const sync = () => setSnapshot(form.getSnapshot())
        sync()
        return form.subscribe(sync)
      }, [form])
      return snapshot
    }

    function makeSettingsPage(form, translate, testNotification) {
      return function ReplyCompletionSettings() {
        const snapshot = useFormSnapshot(form)
        const [busy, setBusy] = React.useState(null)
        const [notice, setNotice] = React.useState(null)
        const timer = React.useRef(null)

        React.useEffect(() => () => {
          if (timer.current !== null) clearTimeout(timer.current)
        }, [])

        const flash = (text, kind = 'success') => {
          setNotice({ text, kind })
          if (timer.current !== null) clearTimeout(timer.current)
          timer.current = setTimeout(() => {
            timer.current = null
            setNotice(null)
          }, 2400)
        }

        const values = { ...DEFAULTS, ...(snapshot.value || {}) }
        const soundMode = effectiveSoundMode(snapshot, values)
        const writable = snapshot.status === 'ready' && snapshot.writable === true
        const [prefixDraft, setPrefixDraft] = React.useState(() => (
          typeof values.titlePrefix === 'string' ? values.titlePrefix : ''
        ))
        const [minDurationDraft, setMinDurationDraft] = React.useState(() => (
          String(Number.isFinite(Number(values.minDurationSec)) ? Number(values.minDurationSec) : 0)
        ))
        const [durationDraft, setDurationDraft] = React.useState(() => (
          String(normalizeDurationSec(values.durationSec))
        ))
        const [customAudio, setCustomAudio] = React.useState(null)
        const [soundBusy, setSoundBusy] = React.useState(null)
        const soundFileInput = React.useRef(null)

        React.useEffect(() => {
          setPrefixDraft(typeof values.titlePrefix === 'string' ? values.titlePrefix : '')
          setMinDurationDraft(String(Number.isFinite(Number(values.minDurationSec)) ? Number(values.minDurationSec) : 0))
          setDurationDraft(String(normalizeDurationSec(values.durationSec)))
        }, [snapshot.revision])

        React.useEffect(() => {
          let cancelled = false
          readCustomSound().then((record) => {
            if (!cancelled) setCustomAudio(record)
          }).catch((error) => {
            if (!cancelled) console.warn('[reply-completion-notify] could not load custom sound', error)
          })
          return () => { cancelled = true }
        }, [])

        const change = async (field, value) => {
          if (!writable) return false
          setBusy(field)
          setNotice(null)
          try {
            const ok = await form.set(field, value)
            if (ok) flash(translate('settings.saved'))
            else flash(translate('settings.saveFailed'), 'error')
            return ok
          } catch (error) {
            console.warn('[reply-completion-notify] could not save setting', error)
            flash(translate('settings.saveFailed'), 'error')
            return false
          } finally {
            setBusy(null)
          }
        }

        const restoreDefaults = async () => {
          if (!writable) return
          setBusy('reset')
          setNotice(null)
          try {
            const ok = await form.mutate(SETTINGS_FIELDS.map((field) => ({ op: 'unset', path: [field] })))
            if (ok) flash(translate('settings.resetDone'))
            else flash(translate('settings.resetFailed'), 'error')
          } catch (error) {
            console.warn('[reply-completion-notify] could not restore settings', error)
            flash(translate('settings.resetFailed'), 'error')
          } finally {
            setBusy(null)
          }
        }

        const sendTest = async () => {
          setBusy('test')
          setNotice(null)
          try {
            const ok = await testNotification()
            flash(translate(ok ? 'settings.testSent' : 'settings.testFailed'), ok ? 'success' : 'error')
          } catch (error) {
            console.warn('[reply-completion-notify] could not send test notification', error)
            flash(translate('settings.testFailed'), 'error')
          } finally {
            setBusy(null)
          }
        }

        const savePrefix = () => {
          const saved = typeof values.titlePrefix === 'string' ? values.titlePrefix : ''
          if (prefixDraft === saved) return
          void change('titlePrefix', prefixDraft)
        }

        const saveMinDuration = () => {
          const saved = Number.isFinite(Number(values.minDurationSec)) ? Number(values.minDurationSec) : 0
          const raw = minDurationDraft.trim()
          const parsed = Number(raw)
          if (raw === '' || !Number.isFinite(parsed) || parsed < 0) {
            setMinDurationDraft(String(saved))
            flash(translate('settings.minDurationInvalid'), 'error')
            return
          }
          const next = Math.round(parsed * 10) / 10
          if (next === saved) {
            setMinDurationDraft(String(saved))
            return
          }
          void change('minDurationSec', next)
        }

        const saveDuration = () => {
          const saved = normalizeDurationSec(values.durationSec)
          const raw = durationDraft.trim()
          const parsed = Number(raw)
          if (raw === '' || !Number.isFinite(parsed) || !Number.isInteger(parsed)
            || parsed < 1 || !Number.isFinite(parsed * 1000)) {
            setDurationDraft(String(saved))
            flash(translate('settings.durationSecInvalid'), 'error')
            return
          }
          if (parsed === saved) {
            setDurationDraft(String(saved))
            return
          }
          void change('durationSec', parsed)
        }

        const importSound = async (event) => {
          const input = event.currentTarget
          const file = input.files && input.files[0]
          input.value = ''
          if (!file || !writable || soundBusy !== null) return
          setSoundBusy('import')
          setNotice(null)
          try {
            if (!isSupportedSoundFile(file)) {
              flash(translate('settings.soundUnsupported'), 'error')
              return
            }
            if (file.size > MAX_SOUND_BYTES) {
              flash(translate('settings.soundTooLarge'), 'error')
              return
            }
            if (!(await checkPlayableSound(file))) {
              flash(translate('settings.soundUnplayable'), 'error')
              return
            }
            const record = {
              blob: file,
              name: String(file.name || 'audio'),
              type: String(file.type || ''),
              size: file.size,
              updatedAt: Date.now(),
            }
            await writeCustomSound(record)
            setCustomAudio(record)
            if (soundMode !== 'custom') {
              if (!(await change('soundMode', 'custom'))) return
            }
            flash(translate('settings.soundImported'))
          } catch (error) {
            console.warn('[reply-completion-notify] could not import custom sound', error)
            flash(translate('settings.soundStorageFailed'), 'error')
          } finally {
            setSoundBusy(null)
          }
        }

        const previewSound = async () => {
          if (!customAudio || soundBusy !== null) return
          setSoundBusy('preview')
          setNotice(null)
          try {
            if (!(await playCustomSoundRecord(customAudio))) {
              flash(translate('settings.soundPlayFailed'), 'error')
            }
          } catch (error) {
            console.warn('[reply-completion-notify] could not preview custom sound', error)
            flash(translate('settings.soundPlayFailed'), 'error')
          } finally {
            setSoundBusy(null)
          }
        }

        const deleteSound = async () => {
          if (!customAudio || soundBusy !== null) return
          setSoundBusy('delete')
          setNotice(null)
          try {
            if (soundMode === 'custom') {
              if (!(await change('soundMode', 'silent'))) return
            }
            stopCurrentSound()
            await deleteCustomSound()
            setCustomAudio(null)
            flash(translate('settings.soundDeleted'))
          } catch (error) {
            console.warn('[reply-completion-notify] could not delete custom sound', error)
            flash(translate('settings.soundStorageFailed'), 'error')
          } finally {
            setSoundBusy(null)
          }
        }

        const heading = h('div', { className: 'rcn-heading', key: 'heading' },
          h('h2', { className: 'rcn-title' }, translate('settings.title')),
          h('p', { className: 'rcn-description' }, translate('settings.description')),
        )

        if (snapshot.status === 'loading') {
          return h('div', { className: 'rcn-page' },
            h('style', null, SETTINGS_CSS),
            heading,
            h('p', { className: 'rcn-empty' }, translate('settings.loading')),
          )
        }

        if (snapshot.status === 'unavailable') {
          return h('div', { className: 'rcn-page' },
            h('style', null, SETTINGS_CSS),
            heading,
            h('p', { className: 'rcn-empty' }, translate('settings.unavailable')),
          )
        }

        const switchRow = (field) => {
          const checked = values[field] !== false
          const labelKeys = {
            notifyOnCovered: 'settings.covered',
            notifyOnMinimized: 'settings.minimized',
            notifyOnTray: 'settings.tray',
            notifyOnFailure: 'settings.failure',
          }
          const labelKey = labelKeys[field] || `settings.${field}`
          const label = translate(labelKey)
          const hintKey = `${labelKey}Hint`
          return h('div', { className: 'rcn-row', key: field },
            h('div', { className: 'rcn-row-text' },
              h('div', { className: 'rcn-row-label' }, label),
              h('div', { className: 'rcn-row-hint', id: `rcn-hint-${field}` }, translate(hintKey)),
            ),
            h('button', {
              type: 'button',
              className: 'rcn-switch',
              role: 'switch',
              'aria-checked': checked,
              'aria-label': label,
              'aria-describedby': `rcn-hint-${field}`,
              disabled: !writable,
              onClick: () => { void change(field, !checked) },
            }, h('span', { className: 'rcn-thumb', 'aria-hidden': true })),
          )
        }

        const minDurationRow = h('div', { className: 'rcn-row', key: 'minDurationSec' },
          h('div', { className: 'rcn-row-text' },
            h('div', { className: 'rcn-row-label' }, translate('settings.minDuration')),
            h('div', { className: 'rcn-row-hint', id: 'rcn-hint-minDurationSec' }, translate('settings.minDurationHint')),
          ),
          h('input', {
            type: 'number',
            min: 0,
            step: 1,
            inputMode: 'numeric',
            className: 'rcn-input rcn-number',
            'aria-label': translate('settings.minDuration'),
            'aria-describedby': 'rcn-hint-minDurationSec',
            value: minDurationDraft,
            disabled: !writable,
            onChange: (event) => setMinDurationDraft(event.target.value),
            onBlur: saveMinDuration,
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                event.currentTarget.blur()
              }
            },
          }),
        )

        const prefixRow = h('div', { className: 'rcn-row', key: 'titlePrefix' },
          h('div', { className: 'rcn-row-text' },
            h('div', { className: 'rcn-row-label' }, translate('settings.titlePrefix')),
            h('div', { className: 'rcn-row-hint', id: 'rcn-hint-titlePrefix' }, translate('settings.titlePrefixHint')),
          ),
          h('input', {
            type: 'text',
            className: 'rcn-input rcn-prefix',
            placeholder: translate('settings.titlePrefixPlaceholder'),
            'aria-label': translate('settings.titlePrefix'),
            'aria-describedby': 'rcn-hint-titlePrefix',
            value: prefixDraft,
            disabled: !writable,
            onChange: (event) => setPrefixDraft(event.target.value),
            onBlur: savePrefix,
            onKeyDown: (event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                event.currentTarget.blur()
              }
            },
          }),
        )

        const durationMode = values.durationMode === 'forever' ? 'forever' : 'seconds'
        const durationRow = h('div', { className: 'rcn-row rcn-duration-row', key: 'duration' },
          h('div', {
            className: 'rcn-duration-group',
            role: 'radiogroup',
            'aria-labelledby': 'rcn-duration-label',
            'aria-describedby': 'rcn-duration-hint',
          },
            h('div', { className: 'rcn-duration-head' },
              h('div', { className: 'rcn-row-label', id: 'rcn-duration-label' }, translate('settings.duration')),
              h('div', { className: 'rcn-row-hint', id: 'rcn-duration-hint' }, translate('settings.durationHint')),
            ),
            h('label', { className: 'rcn-choice' },
              h('input', {
                type: 'radio',
                name: 'rcn-duration-mode',
                className: 'rcn-radio',
                value: 'seconds',
                checked: durationMode === 'seconds',
                disabled: !writable,
                'aria-describedby': 'rcn-duration-seconds-hint',
                onChange: () => { void change('durationMode', 'seconds') },
              }),
              h('span', { className: 'rcn-choice-text' },
                h('span', { className: 'rcn-choice-label' }, translate('settings.durationSeconds')),
                h('span', { className: 'rcn-choice-hint', id: 'rcn-duration-seconds-hint' }, translate('settings.durationSecondsHint')),
              ),
            ),
            h('div', { className: 'rcn-duration-input' },
              h('input', {
                type: 'number',
                min: 1,
                step: 1,
                inputMode: 'numeric',
                className: 'rcn-input rcn-number rcn-duration-number',
                'aria-label': translate('settings.durationSeconds'),
                'aria-describedby': 'rcn-duration-seconds-hint',
                value: durationDraft,
                disabled: !writable || durationMode !== 'seconds',
                onChange: (event) => setDurationDraft(event.target.value),
                onBlur: saveDuration,
                onKeyDown: (event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    event.currentTarget.blur()
                  }
                },
              }),
              h('span', { className: 'rcn-duration-unit', 'aria-hidden': true }, translate('settings.secondsUnit')),
            ),
            h('label', { className: 'rcn-choice' },
              h('input', {
                type: 'radio',
                name: 'rcn-duration-mode',
                className: 'rcn-radio',
                value: 'forever',
                checked: durationMode === 'forever',
                disabled: !writable,
                'aria-describedby': 'rcn-duration-forever-hint',
                onChange: () => { void change('durationMode', 'forever') },
              }),
              h('span', { className: 'rcn-choice-text' },
                h('span', { className: 'rcn-choice-label' }, translate('settings.durationForever')),
                h('span', { className: 'rcn-choice-hint', id: 'rcn-duration-forever-hint' }, translate('settings.durationForeverHint')),
              ),
            ),
          ),
        )

        const soundDisabled = !writable || soundBusy !== null
        const soundOption = (mode, labelKey, unavailable = false) => h('label', {
          className: 'rcn-sound-option',
          key: mode,
        },
          h('input', {
            type: 'radio',
            name: 'rcn-sound-mode',
            className: 'rcn-radio',
            value: mode,
            checked: soundMode === mode,
            disabled: soundDisabled || unavailable,
            onChange: () => { void change('soundMode', mode) },
          }),
          translate(labelKey),
        )
        const soundFileLabel = customAudio
          ? `${customAudio.name || 'audio'}${customAudio.size ? ` (${formatBytes(customAudio.size)})` : ''}`
          : translate('settings.soundNone')
        const soundButtons = [
          h('button', {
            type: 'button',
            className: 'rcn-button',
            key: 'import',
            disabled: soundDisabled,
            onClick: () => { if (soundFileInput.current) soundFileInput.current.click() },
          }, translate(customAudio ? 'settings.soundReplace' : 'settings.soundImport')),
        ]
        if (customAudio) {
          soundButtons.push(
            h('button', {
              type: 'button',
              className: 'rcn-button',
              key: 'preview',
              disabled: soundDisabled,
              onClick: () => { void previewSound() },
            }, translate('settings.soundPreview')),
            h('button', {
              type: 'button',
              className: 'rcn-button',
              key: 'delete',
              disabled: soundDisabled,
              onClick: () => { void deleteSound() },
            }, translate('settings.soundDelete')),
          )
        }
        const soundRow = h('div', { className: 'rcn-row rcn-sound-row', key: 'sound' },
          h('div', {
            className: 'rcn-sound-group',
            role: 'radiogroup',
            'aria-labelledby': 'rcn-sound-label',
            'aria-describedby': 'rcn-sound-hint',
          },
            h('div', { className: 'rcn-duration-head' },
              h('div', { className: 'rcn-row-label', id: 'rcn-sound-label' }, translate('settings.sound')),
              h('div', { className: 'rcn-row-hint', id: 'rcn-sound-hint' }, translate('settings.soundHint')),
            ),
            h('div', { className: 'rcn-sound-options' },
              soundOption('silent', 'settings.soundSilent'),
              soundOption('system', 'settings.soundSystem'),
              soundOption('custom', 'settings.soundCustom', customAudio === null),
            ),
            h('div', { className: 'rcn-sound-custom' },
              h('div', {
                className: `rcn-sound-file${customAudio ? '' : ' rcn-sound-file-empty'}`,
              }, soundFileLabel),
              h('div', { className: 'rcn-actions rcn-sound-actions' }, ...soundButtons),
              h('input', {
                ref: soundFileInput,
                type: 'file',
                accept: SOUND_ACCEPT,
                style: { display: 'none' },
                disabled: soundDisabled,
                onChange: (event) => { void importSound(event) },
              }),
            ),
          ),
        )

        const group = (key, headingKey, fields, extraRows = []) => h('section', { className: 'rcn-group', key, 'aria-label': translate(headingKey) },
          h('h3', { className: 'rcn-group-title' }, translate(headingKey)),
          h('div', { className: 'rcn-card' }, [...fields.map((field) => switchRow(field)), ...extraRows]),
        )

        const testRow = h('div', { className: 'rcn-row rcn-test-row', key: 'test' },
          h('div', { className: 'rcn-test-copy' },
            h('div', { className: 'rcn-row-hint' }, translate('settings.testHint')),
          ),
          h('div', { className: 'rcn-actions' },
            h('button', {
              type: 'button',
              className: 'rcn-button',
              onClick: () => { void sendTest() },
            }, translate('settings.testButton')),
          ),
        )

        const footer = h('div', { className: 'rcn-group', key: 'footer' },
          h('div', { className: 'rcn-actions' },
            h('button', {
              type: 'button',
              className: 'rcn-button',
              disabled: !writable,
              onClick: () => { void restoreDefaults() },
            }, translate('settings.reset')),
            h('p', {
              className: 'rcn-message',
              role: 'status',
              'aria-live': 'polite',
              ...(notice ? { 'data-kind': notice.kind } : {}),
            }, notice ? notice.text : busy && busy !== 'test' && busy !== 'reset' ? translate('settings.saving') : ''),
          ),
          !writable ? h('p', { className: 'rcn-empty' }, translate('settings.readOnly')) : null,
        )

        return h('div', { className: 'rcn-page' },
          h('style', null, SETTINGS_CSS),
          heading,
          group('general', 'settings.general', ['enabled']),
          group('triggers', 'settings.triggers', ['notifyOnCovered', 'notifyOnMinimized', 'notifyOnTray'], [minDurationRow]),
          group('content', 'settings.content', ['showSessionName', 'showSummary'], [prefixRow]),
          group('duration', 'settings.duration', [], [durationRow]),
          group('delivery', 'settings.delivery', ['notifyOnFailure'], [soundRow]),
          h('section', { className: 'rcn-group', 'aria-label': translate('settings.testing') },
            h('h3', { className: 'rcn-group-title' }, translate('settings.testing')),
            h('div', { className: 'rcn-card' }, testRow),
          ),
          footer,
        )
      }
    }

    return {
      inject: ['slots', 'locale', 'uiSession:sessionStatus', 'uiWorkspace', 'configForms', 'sessions'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.register(NS, DICTS),
          'reply-completion-notify: locale',
        )
        const translate = ctx.locale.bind(NS)
        const form = ctx.configForms.get(SETTINGS_NAMESPACE)
        const getSettings = () => {
          const snapshot = form.getSnapshot()
          const values = { ...DEFAULTS, ...(snapshot.value || {}) }
          return { ...values, soundMode: effectiveSoundMode(snapshot, values) }
        }
        const openSession = (sessionId) => ctx.uiWorkspace.openSession(sessionId)
        const readLatestReply = (sessionId, since) => ctx.sessions.using(
          sessionId,
          { source: 'reply-completion-notify', connection: true },
          (reference) => waitForFinalReply(reference.binding.eventSource, since),
        )
        const notifier = createNotifier(translate, openSession, getSettings, readLatestReply)
        const ReplyCompletionNotifier = makeObserver(notifier.notify)
        const ReplyCompletionSettings = makeSettingsPage(form, translate, notifier.test)
        requestPermission()
        ctx.slots.inject('shell.overlay', () => ctx.slots.register(
          {
            name: 'shell.overlay',
            id: 'reply-completion-notify',
            order: 900,
          },
          ReplyCompletionNotifier,
        ))
        ctx.slots.inject('settings.section', () => ctx.slots.register(
          {
            name: 'settings.section',
            id: 'reply-completion-notify',
            order: 30,
            label: () => translate('settings.nav'),
          },
          ReplyCompletionSettings,
        ))
      },
    }
  },
})
