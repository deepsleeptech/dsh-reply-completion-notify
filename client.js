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
        'settings.soundHint': 'Choose the sound played when a notification appears. Presets are built in; custom audio stays on this computer and supports MP3, WAV, or M4A up to 2 MB.',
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
        'settings.soundHint': '选择通知出现时播放的声音。内置预设随插件提供；自定义音频只保存在本机，支持 MP3、WAV 或 M4A，最大 2 MB。',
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
      .rcn-sound-preset-option { display: flex; align-items: center; gap: 6px; }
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
      .rcn-sound-preview-button { padding: 2px 8px; font-size: 12px; line-height: 18px; }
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
      if (value === 'silent' || value === 'system' || value === 'custom') return value
      return findPresetSound(value) !== null ? value : null
    }

    function findPresetSound(mode) {
      for (const preset of PRESET_SOUNDS) {
        if (preset.mode === mode) return preset
      }
      return null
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
    let currentSoundObjectUrl = false
    let soundRequest = 0

    function stopCurrentSound() {
      const audio = currentSoundAudio
      currentSoundAudio = null
      if (audio !== null) {
        try { audio.pause() } catch (_error) {}
      }
      const url = currentSoundUrl
      const revoke = currentSoundObjectUrl
      currentSoundUrl = null
      currentSoundObjectUrl = false
      if (url !== null && revoke) {
        try { URL.revokeObjectURL(url) } catch (_error) {}
      }
    }

    function startSoundUrl(url, objectUrl) {
      return new Promise((resolve) => {
        if (!url || typeof Audio === 'undefined') {
          if (objectUrl && typeof URL !== 'undefined') {
            try { URL.revokeObjectURL(url) } catch (_error) {}
          }
          resolve(false)
          return
        }
        let audio
        try {
          audio = new Audio(url)
        } catch (_error) {
          if (objectUrl && typeof URL !== 'undefined') {
            try { URL.revokeObjectURL(url) } catch (_ignored) {}
          }
          resolve(false)
          return
        }
        currentSoundAudio = audio
        currentSoundUrl = url
        currentSoundObjectUrl = objectUrl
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
            const revoke = currentSoundObjectUrl
            currentSoundUrl = null
            currentSoundObjectUrl = false
            if (revoke) {
              try { URL.revokeObjectURL(url) } catch (_ignored) {}
            }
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

    function startCustomSound(record) {
      if (!record || !record.blob || typeof URL === 'undefined'
        || typeof URL.createObjectURL !== 'function') {
        return Promise.resolve(false)
      }
      let url
      try {
        url = URL.createObjectURL(record.blob)
      } catch (_error) {
        return Promise.resolve(false)
      }
      return startSoundUrl(url, true)
    }

    async function playPresetSound(preset) {
      if (!preset || typeof preset.dataUrl !== 'string' || preset.dataUrl === '') return false
      soundRequest += 1
      stopCurrentSound()
      return startSoundUrl(preset.dataUrl, false)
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
          const presetSound = findPresetSound(soundMode)
          // Custom and preset modes suppress the system sound and play their
          // audio themselves; silent mode suppresses both; system mode keeps
          // the OS sound.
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
          } else if (presetSound) {
            void playPresetSound(presetSound).catch((error) => {
              console.warn('[reply-completion-notify] could not play preset sound', error)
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

        const previewPresetSound = async (preset) => {
          if (soundBusy !== null) return
          setSoundBusy('preview')
          setNotice(null)
          try {
            if (!(await playPresetSound(preset))) {
              flash(translate('settings.soundPlayFailed'), 'error')
            }
          } catch (error) {
            console.warn('[reply-completion-notify] could not preview preset sound', error)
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
        const soundOption = (mode, label, unavailable = false) => h('label', {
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
          label,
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
              soundOption('silent', translate('settings.soundSilent')),
              soundOption('system', translate('settings.soundSystem')),
              ...PRESET_SOUNDS.map((preset) => h('span', {
                className: 'rcn-sound-preset-option',
                key: preset.mode,
              },
                soundOption(preset.mode, preset.name),
                h('button', {
                  type: 'button',
                  className: 'rcn-button rcn-sound-preview-button',
                  'aria-label': `${translate('settings.soundPreview')}: ${preset.name}`,
                  disabled: soundDisabled,
                  onClick: () => { void previewPresetSound(preset) },
                }, translate('settings.soundPreview')),
              )),
              soundOption('custom', translate('settings.soundCustom'), customAudio === null),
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

    // DSH's client-package asset route serves only image and font files, so the
    // built-in preset audio travels as a data URL inside this client bundle.
    const MANBO_SOUND_DATA_URL = 'data:audio/wav;base64,'
      + 'UklGRradAQBXQVZFZm10IBAAAAABAAIAIlYAAIhYAQAEABAATElTVBoAAABJTkZPSVNGVA0AAABMYXZmNjEuNy4xMDAAAGRhdGFwnQEA3v/e/9n/2f/n/+f/5//n/+f/5//u/+7/8P/w/+T/5P/f/9//5P/k/+T/5P/a/9r/5P/k//H/8f/w//D/+v/6/wkACQAVABUAGQAZACoAKgA1ADUAOAA4AD4APgA6ADoALgAuABgAGAAaABoAIwAjABwAHAAqACoAOAA4ADwAPAA6ADoAQgBCAEkASQA5ADkAKQApAB8AHwAfAB8AHQAdABIAEgAJAAkACAAIAA8ADwAQABAADQANABoAGgAxADEAPgA+ADoAOgAfAB8ACQAJAPr/+v/e/97/x//H/7P/s/+w/7D/tf+1/7L/sv+s/6z/s/+z/8v/y//T/9P/z//P/8z/zP/S/9L/3v/e/93/3f/S/9L/yv/K/9P/0//a/9r/2P/Y/8z/zP/T/9P/6v/q//n/+f8QABAAIAAgACQAJAAcABwAFQAVAA8ADwAAAAAA7v/u/9z/3P/V/9X/0P/Q/8//z//R/9H/1f/V/97/3v/o/+j/+v/6/wIAAgD8//z/+f/5//T/9P/p/+n/5//n/+X/5f/w//D/CgAKABcAFwAdAB0AKAAoAD0APQBNAE0ASgBKAD4APgAzADMAMgAyAC0ALQAhACEAGwAbABwAHAAeAB4AFgAWABgAGAAdAB0AGgAaABsAGwAdAB0AIwAjACEAIQAhACEAJQAlACYAJgAkACQAHwAfACUAJQAqACoAKwArACMAIwAcABwAHgAeAB0AHQAdAB0AEwATAAcABwAGAAYAAQABAOz/7P/W/9b/zP/M/8X/xf+9/73/rf+t/6P/o/+w/7D/xf/F/83/zf/L/8v/zP/M/9f/1//j/+P/5P/k/97/3v/h/+H/8P/w//b/9v/r/+v/3v/e/+b/5v/y//L/8v/y/+//7//x//H/9f/1//r/+v/7//v/9P/0//L/8v/t/+3/3v/e/9T/1P/O/87/2f/Z//H/8f/1//X/9//3/wYABgAQABAAEQARAAgACAAIAAgAAwADAP3//f/3//f/8f/x//X/9f/2//b/+P/4//r/+v//////CAAIAAwADAARABEAEgASABQAFAAVABUAFwAXAB0AHQAeAB4AHwAfACAAIAAeAB4AHgAeABwAHAAbABsAIQAhACYAJgAsACwAKQApACUAJQApACkAKgAqACkAKQAoACgAIwAjABkAGQASABIAEwATABIAEgAKAAoACgAKABoAGgAiACIAGQAZABkAGQAcABwAFAAUAAEAAQDo/+j/1//X/9H/0f/K/8r/uf+5/7T/tP+//7//yv/K/8v/y//J/8n/0f/R/+H/4f/o/+j/3f/d/9//3//n/+f/5//n/+X/5f/g/+D/4//j/+7/7v/y//L/7//v//j/+P8FAAUACAAIAAMAAwD+//7/+v/6//b/9v/x//H/5P/k/9f/1//Q/9D/2f/Z/9//3//e/97/7f/t//f/9/8BAAEABQAFAAAAAAD8//z/+v/6//v/+//3//f/8v/y//H/8f/7//v/AwADAAYABgAKAAoAEAAQABUAFQASABIAFAAUAB0AHQAhACEAHgAeABsAGwAeAB4AHAAcABoAGgAXABcAEQARABUAFQAaABoAGQAZABkAGQAiACIALAAsAC8ALwAxADEALwAvADIAMgA1ADUAMgAyACsAKwAoACgAKAAoAB8AHwAYABgAGAAYABYAFgAPAA8ABgAGAAEAAQD7//v/8P/w/+T/5P/g/+D/2//b/9X/1f/N/83/yv/K/87/zv/Y/9j/2P/Y/9L/0v/T/9P/2//b/+L/4v/d/93/3P/c/+L/4v/l/+X/5//n/+r/6v/q/+r/6P/o/+3/7f/w//D/8//z//D/8P/r/+v/7//v//D/8P/r/+v/5P/k/+P/4//o/+j/5v/m/+L/4v/m/+b/6v/q/+7/7v/x//H/9P/0//r/+v8BAAEA//////3//f///////P/8//n/+f/2//b/+f/5//////8BAAEABAAEAAkACQAMAAwADwAPABEAEQANAA0ADwAPAA8ADwAPAA8AEQARAA8ADwAPAA8ADwAPABgAGAAaABoAFQAVABQAFAAYABgAIQAhACAAIAAfAB8AJQAlACkAKQAqACoAKAAoACMAIwAjACMAJAAkACUAJQApACkAKAAoACcAJwAmACYAJAAkACAAIAAbABsAFQAVAAwADAD/////8f/x/+r/6v/n/+f/6P/o/+L/4v/Z/9n/2//b/93/3f/c/9z/1//X/9X/1f/c/9z/2//b/9b/1v/R/9H/1f/V/+H/4f/n/+f/5//n/+j/6P/t/+3/8v/y//D/8P/s/+z/7f/t/+z/7P/r/+v/6f/p/+X/5f/n/+f/4//j/+T/5P/n/+f/6f/p/+//7//v/+//8P/w//D/8P/z//P/9P/0//b/9v/2//b/9//3//3//f/8//z///////z//P/8//z/AAAAAAIAAgADAAMAAgACAAYABgAJAAkACgAKAAoACgAPAA8AFQAVABgAGAAWABYAEgASABgAGAAeAB4AHgAeABsAGwAaABoAGwAbABoAGgAYABgAGQAZABsAGwAbABsAHQAdAB8AHwAhACEAIAAgACEAIQAiACIAHQAdABsAGwAZABkAGAAYABYAFgATABMADgAOAAUABQADAAMAAAAAAPr/+v/z//P/8P/w//D/8P/s/+z/6f/p/+T/5P/g/+D/4f/h/+T/5P/j/+P/2f/Z/9r/2v/i/+L/5//n/+f/5//m/+b/5//n/+z/7P/w//D/7P/s/+r/6v/p/+n/7P/s/+z/7P/s/+z/7v/u/+7/7v/z//P/8f/x//X/9f/2//b/9P/0//P/8//u/+7/7P/s/+3/7f/0//T/9v/2//X/9f/0//T/9v/2//T/9P/w//D/8f/x//X/9f/6//r//f/9///////9//3/AwADAAkACQAFAAUAAgACAAMAAwAKAAoADQANAA4ADgAPAA8AFQAVABkAGQAZABkAGQAZABQAFAAUABQAFQAVABEAEQAOAA4ADgAOAA8ADwARABEAGAAYABoAGgAZABkAHwAfACMAIwAhACEAHwAfAB4AHgAZABkAFgAWABQAFAASABIADQANAAwADAAPAA8ACgAKAAcABwAJAAkACwALAAUABQD+//7//v/+//3//f/5//n/8f/x/+3/7f/u/+7/7//v/+v/6//k/+T/4P/g/9//3//i/+L/4P/g/97/3v/g/+D/4f/h/+b/5v/o/+j/7P/s/+7/7v/s/+z/6f/p/+n/6f/s/+z/7f/t/+z/7P/v/+//9P/0//b/9v/2//b/8P/w/+7/7v/v/+//8v/y//L/8v/r/+v/6f/p/+v/6//t/+3/7f/t/+3/7f/s/+z/7P/s//L/8v/3//f/+f/5//v/+///////AgACAAMAAwADAAMABAAEAAYABgAGAAYABgAGAAUABQAFAAUABgAGAAgACAAMAAwADQANAA8ADwAPAA8AEAAQABUAFQAYABgAFgAWABYAFgAZABkAGwAbABcAFwAWABYAGgAaAB0AHQAgACAAIQAhACAAIAAjACMAJQAlACAAIAAcABwAGgAaABcAFwAUABQAEAAQAAkACQAGAAYABwAHAAcABwAEAAQAAwADAAMAAwAAAAAA/v/+//v/+//2//b/8//z//H/8f/v/+//6P/o/+T/5P/j/+P/3//f/9v/2//d/93/3//f/+L/4v/o/+j/6//r/+7/7v/u/+7/7f/t/+//7//w//D/7f/t/+v/6//t/+3/8P/w//H/8f/x//H/8f/x//H/8f/0//T/+P/4//b/9v/x//H/8P/w//X/9f/3//f/9P/0//H/8f/y//L/9f/1//b/9v/0//T/8//z//n/+f/9//3//f/9//7//v8BAAEAAwADAAIAAgACAAIAAwADAAMAAwAEAAQABwAHAAoACgAMAAwADgAOABAAEAASABIAEwATABUAFQATABMAEwATABMAEwAOAA4ADAAMABAAEAASABIAEwATABQAFAAUABQAFwAXABkAGQAaABoAGgAaABkAGQAbABsAGAAYABUAFQATABMADwAPAA4ADgAOAA4ADAAMAAoACgAHAAcABgAGAAMAAwABAAEAAAAAAP7//v/6//r/9//3//H/8f/v/+//7f/t/+v/6//s/+z/7P/s/+v/6//o/+j/5//n/+f/5//o/+j/6P/o/+X/5f/k/+T/6f/p/+z/7P/n/+f/6P/o/+v/6//q/+r/6//r/+z/7P/q/+r/5//n/+r/6v/t/+3/7P/s/+3/7f/0//T/9//3//X/9f/0//T/8//z//P/8//0//T/8//z//H/8f/y//L/9v/2//j/+P/5//n/+f/5//////8CAAIAAwADAAQABAAFAAUABQAFAAYABgAHAAcABwAHAAcABwAIAAgABgAGAAcABwAJAAkACAAIAAQABAADAAMACAAIAA0ADQANAA0ADAAMABAAEAASABIAEQARABEAEQASABIAFQAVABYAFgAXABcAGAAYABoAGgAbABsAGgAaABgAGAAXABcAFQAVABMAEwARABEADQANAAoACgAHAAcABAAEAAYABgAFAAUAAwADAAMAAwAFAAUAAwADAAAAAAAAAAAA/v/+//v/+//5//n/9//3//L/8v/u/+7/6//r/+j/6P/m/+b/5f/l/+f/5//p/+n/6v/q/+n/6f/p/+n/6v/q/+r/6v/o/+j/5v/m/+b/5v/n/+f/5//n/+f/5//p/+n/7v/u//H/8f/y//L/9P/0//T/9P/2//b/+P/4//X/9f/y//L/9P/0//b/9v/2//b/+P/4//r/+v/6//r//f/9/wMAAwAFAAUABQAFAAYABgAFAAUAAwADAP7//v/8//z//v/+//z//P/5//n/+//7//7//v8AAAAAAQABAAMAAwAIAAgACgAKAAwADAAOAA4ADQANAA8ADwAPAA8AEwATABUAFQAUABQAFAAUABYAFgAYABgAFwAXABYAFgAXABcAGQAZABYAFgAWABYAFAAUABAAEAANAA0ACwALAAsACwAIAAgABgAGAAYABgAFAAUABQAFAAYABgAEAAQABAAEAAYABgAEAAQAAAAAAPz//P/4//j/9P/0//L/8v/x//H/7v/u/+v/6//o/+j/6//r//H/8f/x//H/6//r/+n/6f/v/+//8f/x/+7/7v/q/+r/6P/o/+r/6v/t/+3/7v/u/+v/6//q/+r/7v/u//H/8f/z//P/8//z//X/9f/2//b/9v/2//X/9f/2//b/9v/2//j/+P/6//r/+//7/wAAAAACAAIAAQABAAEAAQAAAAAA//////v/+//4//j/9//3//f/9//2//b/9P/0//T/9P/4//j/+//7//v/+//+//7/AQABAAQABAAEAAQAAwADAAYABgAJAAkACQAJAAgACAAKAAoADwAPABAAEAAQABAAEQARABMAEwATABMAFgAWABMAEwAQABAAEgASABMAEwASABIADgAOAA0ADQAOAA4ADAAMAAsACwALAAsADQANAAsACwAJAAkACAAIAAYABgAGAAYABgAGAAMAAwACAAIAAAAAAP3//f/8//z/+//7//n/+f/3//f/9//3//X/9f/w//D/7f/t/+7/7v/w//D/7//v//D/8P/y//L/8f/x/+7/7v/t/+3/8P/w/+//7//t/+3/7f/t/+3/7f/t/+3/7f/t//H/8f/x//H/8f/x//T/9P/3//f/+P/4//r/+v/9//3//P/8//v/+//7//v/+v/6//j/+P/3//f/9//3//P/8//y//L/8//z//X/9f/1//X/9v/2//j/+P/7//v//P/8//z//P//////AQABAAMAAwADAAMABQAFAAgACAAGAAYABwAHAAkACQALAAsADAAMAA4ADgAOAA4ADAAMABEAEQARABEADwAPAA4ADgAQABAAEgASABIAEgARABEADgAOAA4ADgAOAA4ADQANAA0ADQALAAsADAAMAAwADAALAAsACgAKAAgACAAIAAgABwAHAAcABwAIAAgABwAHAAUABQAFAAUABAAEAAEAAQAAAAAAAQABAAAAAAD5//n/8//z//L/8v/z//P/8v/y/+7/7v/t/+3/8f/x//X/9f/0//T/8f/x//H/8f/2//b/9//3//P/8//z//P/9P/0//T/9P/z//P/8v/y//L/8v/y//L/9P/0//P/8//2//b/+f/5//v/+//7//v/9v/2//T/9P/2//b/9v/2/+//7//r/+v/7//v//H/8f/u/+7/7v/u//T/9P/6//r//f/9//7//v/+//7/AQABAAIAAgAAAAAAAAAAAAAAAAABAAEAAgACAAEAAQACAAIABQAFAAoACgALAAsACwALAAwADAANAA0ADQANAA0ADQANAA0ADAAMAAoACgAMAAwACgAKAAkACQAKAAoADQANAA0ADQALAAsADAAMAAwADAALAAsACQAJAAkACQAJAAkACAAIAAYABgAHAAcACAAIAAoACgAKAAoACAAIAAgACAAHAAcABAAEAAMAAwACAAIAAAAAAPv/+//5//n/+f/5//j/+P/3//f/9f/1//b/9v/3//f/9f/1//P/8//0//T/9//3//b/9v/1//X/9v/2//f/9//2//b/9P/0//P/8//z//P/9//3//b/9v/1//X/9v/2//j/+P/3//f/9f/1//b/9v/1//X/9v/2//P/8//u/+7/7//v/+//7//u/+7/7P/s//D/8P/y//L/9P/0//n/+f/4//j/+f/5//z//P////////////3//f/+//7/AQABAAAAAAD+//7/AAAAAAIAAgACAAIAAwADAAQABAAGAAYACAAIAAgACAALAAsADQANAAsACwALAAsACwALAAkACQAIAAgACQAJAAkACQAHAAcACQAJAAwADAAMAAwACgAKAAoACgAMAAwACwALAAsACwALAAsACQAJAAcABwAHAAcACAAIAAcABwAGAAYABQAFAAcABwAHAAcABgAGAAcABwAEAAQAAAAAAP/////9//3/+v/6//n/+f/4//j/9//3//f/9//4//j/+v/6//r/+v/4//j/+P/4//n/+f/5//n/+f/5//j/+P/5//n/9//3//j/+P/3//f/9//3//v/+//7//v/9v/2//b/9v/3//f/9f/1//H/8f/v/+//7v/u/+//7//w//D/7v/u/+3/7f/x//H/9f/1//j/+P/6//r//P/8//3//f/+//7//////wEAAQABAAEAAgACAAMAAwABAAEAAQABAAAAAAD/////AgACAAQABAAFAAUABQAFAAUABQAGAAYABgAGAAUABQADAAMAAwADAAIAAgACAAIAAgACAAMAAwADAAMABAAEAAUABQAFAAUABQAFAAMAAwAGAAYABQAFAAMAAwAEAAQABAAEAAMAAwABAAEAAgACAAMAAwACAAIAAQABAAIAAgADAAMAAgACAAAAAAD///////////3//f/8//z//P/8//3//f/9//3//P/8//7//v//////AAAAAP/////+//7//v/+///////9//3//P/8//7//v/9//3//v/+//7//v/9//3//f/9//7//v8AAAAA/v/+//n/+f/5//n/+P/4//X/9f/x//H/8P/w//L/8v/x//H/7//v/+//7//w//D/9f/1//j/+P/6//r//f/9//3//f//////AQABAP//////////AgACAAMAAwAAAAAA/v/+/wIAAgADAAMAAwADAAQABAAFAAUABQAFAAMAAwADAAMAAwADAAEAAQD////////////////+//7//v/+////////////AAAAAAAAAAAAAAAAAQABAAEAAQABAAEABAAEAAMAAwACAAIA/////wAAAAABAAEAAQABAAEAAQAAAAAAAAAAAP/////+//7//f/9//7//v/+//7//v/+//7//v/9//3//P/8//z//P/+//7//////wAAAAAAAAAAAQABAAEAAQACAAIAAgACAAEAAQABAAEAAQABAAAAAAD+//7///////7/'
      + '/v/9//3/AQABAAEAAQACAAIAAwADAAIAAgAAAAAA///////////7//v/9//3//X/9f/1//X/9f/1//P/8//y//L/9//3//r/+v/5//n/+f/5//v/+//9//3//v/+//3//f/+//7/AQABAAEAAQD//////////////////////v/+//7//v/+//7/AAAAAAAAAAD/////AAAAAP///////////P/8//r/+v/9//3//P/8//v/+//8//z//v/+/////////////////wAAAAAAAAAAAAAAAAEAAQD//////f/9//7//v///////v/+//3//f/+//7/////////////////AAAAAAAAAAAAAAAAAQABAAIAAgABAAEAAAAAAAAAAAACAAIABAAEAAIAAgABAAEAAAAAAAAAAAABAAEAAAAAAP//////////AQABAAEAAQD//////////wAAAAD/////AQABAAAAAAAAAAAAAQABAAEAAQACAAIAAAAAAAEAAQABAAEA/f/9//r/+v/4//j/+v/6//f/9//1//X/9f/1//T/9P/3//f/+P/4//j/+P/6//r//v/+//7//v/+//7//////wAAAAAAAAAAAAAAAP3//f/9//3///////7//v/9//3////////////+//7//f/9//3//f/9//3/+//7//r/+v/7//v//P/8//z//P/9//3//v/+//3//f/+//7///////3//f/9//3//f/9//7//v///////f/9//3//f///////v/+//3//f/9//3//f/9//7//v////////////////8AAAAAAAAAAAIAAgACAAIAAAAAAAIAAgADAAMABAAEAAMAAwADAAMABQAFAAMAAwACAAIAAgACAAIAAgACAAIA/////wAAAAAAAAAA//////7//v//////AAAAAAEAAQADAAMAAQABAAMAAwADAAMAAgACAAAAAAAAAAAAAAAAAPz//P/6//r/+P/4//j/+P/4//j/9//3//b/9v/0//T/9//3//n/+f/6//r/+v/6//v/+///////AAAAAAAAAAD+//7/AAAAAAEAAQD9//3//v/+///////+//7//f/9//3//f/9//3//P/8//v/+//6//r/+//7//r/+v/5//n/+v/6//r/+v/7//v//f/9//3//f/8//z//P/8//7//v/+//7//v/+//7//v8AAAAAAAAAAAAAAAD/////AQABAP/////+//7//v/+//7//v/+//7//v/+///////+//7//v/+/wAAAAACAAIAAgACAAIAAgADAAMAAwADAAMAAwADAAMAAgACAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAEAAQD/////AAAAAAEAAQADAAMABAAEAAMAAwAEAAQABQAFAAcABwAFAAUAAwADAAQABAABAAEA//////z//P/6//r/+P/4//j/+P/3//f/9P/0//f/9//5//n/+f/5//n/+f/7//v//f/9//7//v/+//7//f/9//////8AAAAA/f/9//7//v///////v/+///////+//7//P/8//z//P/6//r//P/8//v/+//7//v/+//7//n/+f/5//n/+f/5//r/+v/6//r/+//7//v/+//+//7///////7//v/+//7//f/9//7//v/+//7//f/9//3//f/8//z//f/9//3//f/8//z//f/9//////8AAAAA//////7//v8AAAAAAQABAAEAAQAAAAAAAQABAAIAAgABAAEAAAAAAAEAAQABAAEAAAAAAAEAAQAAAAAAAQABAAEAAQAAAAAAAAAAAAAAAAABAAEAAAAAAAEAAQABAAEA/////wEAAQADAAMAAwADAAQABAAGAAYABQAFAAUABQACAAIAAwADAAIAAgD//////P/8//n/+f/6//r/+P/4//b/9v/4//j/+P/4//n/+f/5//n/+f/5//r/+v/9//3/AAAAAP3//f/8//z////////////+//7//f/9//7//v/+//7//f/9//3//f/+//7//v/+///////+//7//v/+//7//v/7//v/+v/6//n/+f/6//r//P/8//v/+//6//r/+//7//3//f/9//3//f/9//7//v/+//7//v/+//7//v/8//z//f/9//3//f/+//7//v/+//v/+//8//z//v/+///////9//3//v/+//////8BAAEAAgACAAAAAAACAAIAAgACAAAAAAAAAAAAAAAAAAEAAQACAAIAAgACAAIAAgACAAIAAwADAAIAAgACAAIAAgACAAAAAAACAAIAAAAAAP7//v8BAAEAAwADAAIAAgADAAMABQAFAAQABAAGAAYABQAFAAIAAgAAAAAAAAAAAAAAAAD7//v/+P/4//f/9//6//r/+P/4//b/9v/2//b/+P/4//r/+v/6//r/+//7//3//f/9//3//f/9//3//f/8//z//v/+/////////////f/9//3//f///////f/9//3//f/+//7//v/+//z//P/9//3//f/9//z//P/8//z//P/8//z//P/7//v/+//7//v/+//9//3//P/8//z//P8AAAAA/v/+//3//f/+//7//v/+///////+//7//v/+//3//f/9//3//v/+//7//v//////AAAAAAAAAAABAAEAAwADAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAQACAAIAAgACAAIAAgABAAEAAAAAAAAAAAACAAIAAgACAAIAAgABAAEAAQABAAQABAADAAMAAgACAAMAAwAEAAQAAgACAAAAAAAAAAAA/P/8//v/+//5//n/+v/6//n/+f/3//f/9//3//n/+f/6//r/+f/5//v/+//8//z//P/8//z//P/8//z/+v/6//z//P/+//7//v/+//v/+//7//v//f/9//z//P/8//z//v/+//7//v/9//3//f/9//3//f/8//z//P/8//3//f/8//z/+//7//v/+//6//r//P/8//3//f/8//z//f/9//7//v/////////////////+//7//v/+//7//v/9//3//v/+///////9//3//f/9//////8AAAAAAAAAAAEAAQABAAEAAgACAAMAAwABAAEA/////wEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAEAAQABAAEAAgACAAIAAgABAAEAAQABAAIAAgACAAIAAQABAAMAAwACAAIAAQABAAEAAQAAAAAAAgACAAIAAgAAAAAA/////wAAAAAAAAAA/v/+//z//P/6//r/+//7//r/+v/3//f/+P/4//r/+v/4//j/+v/6//r/+v/6//r//P/8//z//P/7//v/+//7//3//f/8//z/+//7//z//P/8//z//v/+//7//v/9//3//f/9//3//f///////v/+//7//v/9//3//f/9///////9//3//P/8//7//v/////////////////8//z//f/9//7//v/8//z//f/9//3//f/+//7///////3//f/8//z//f/9//z//P/9//3//f/9//7//v//////AAAAAAAAAAD/////AgACAAEAAQAAAAAAAQABAP////8AAAAAAQABAAAAAAACAAIAAwADAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgADAAMAAgACAAMAAwACAAIAAgACAAMAAwADAAMAAgACAAEAAQABAAEAAAAAAP/////+//7//v/+//7//v/7//v/+//7//v/+//7//v/+//7//n/+f/6//r/+v/6//r/+v/8//z/+//7//v/+//9//3//f/9//3//f/7//v//f/9//7//v/9//3//f/9//v/+//9//3//v/+//7//v///////f/9//7//v/+//7//f/9//v/+//8//z//P/8//v/+//9//3//f/9//7//v/+//7//P/8//3//f/9//3//v/+//7//v/9//3//P/8//3//f///////v/+//3//f/+//7////////////+//7//f/9//7//v/+//7//v/+/////////////v/+//////////////////////8BAAEAAwADAAEAAQABAAEAAgACAAEAAQACAAIAAgACAAMAAwADAAMAAQABAAEAAQABAAEAAAAAAAEAAQADAAMAAQABAAIAAgADAAMAAgACAAIAAgABAAEAAAAAAAAAAAD//////v/+//7//v/8//z/+//7//v/+//7//v/+//7//v/+//8//z/+v/6//r/+v/7//v/+//7//z//P/7//v//P/8//z//P/8//z//f/9//3//f/9//3//P/8//3//f/+//7/+//7//z//P/9//3//f/9/wAAAAD9//3//P/8//z//P/8//z//f/9//z//P/8//z/+//7//3//f/9//3//f/9//3//f/9//3//v/+//7//v/+//7//v/+//7//v/+//7//f/9//3//f/+//7//v/+//3//f/////////////////+//7//v/+//7//v8AAAAAAgACAP//////////AAAAAAEAAQACAAIAAAAAAAEAAQACAAIAAgACAAIAAgACAAIAAwADAAIAAgABAAEAAgACAAAAAAAAAAAAAQABAAAAAAADAAMAAgACAAIAAgABAAEAAQABAAEAAQABAAEAAAAAAP7//v/+//7//v/+//3//f/7//v/+//7//z//P/9//3//P/8//r/+v/7//v//P/8//v/+//7//v/+//7//v/+//8//z/+//7//r/+v/7//v//P/8//z//P/7//v/+//7//z//P/9//3//f/9//3//f///////f/9//z//P/8//z//f/9//3//f/9//3//f/9//z//P/9//3//f/9//7//v///////v/+//3//f/+//7//v/+//z//P/8//z//P/8//3//f/9//3//f/9//3//f/+//7//v/+///////+//7//////wAAAAAAAAAAAAAAAP//////////AAAAAAAAAAABAAEAAQABAAEAAQABAAEAAgACAAAAAAABAAEAAQABAP////8BAAEAAAAAAAEAAQAAAAAAAAAAAAEAAQACAAIAAwADAAEAAQAAAAAAAQABAAEAAQAAAAAA///////////+//7/////////////////AAAAAP7//v/+//7//v/+//z//P/9//3//f/9//3//f/9//3//P/8//v/+//6//r/+v/6//z//P/8//z/+//7//v/+//8//z//f/9//3//f/8//z/+//7//z//P/8//z//f/9//3//f/8//z//f/9//3//f/9//3//f/9//3//f/9//3//f/9//7//v/9//3//v/+//z//P/8//z//f/9//v/+//9//3//v/+//7//v/9//3//P/8//7//v/+//7//f/9///////+//7//////wAAAAD///////////////8AAAAA/v/+//7//v/+//7//////wAAAAD/////AAAAAP//////////AAAAAAEAAQABAAEAAQABAAEAAQABAAEAAAAAAAEAAQABAAEAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAgACAAEAAQABAAEAAAAAAP////8AAAAAAAAAAAAAAAAAAAAA///////////+//7//f/9//7//v/+//7//f/9//7//v/9//3//f/9//3//f/9//3//f/9//3//f/9//3//P/8//v/+//6//r/+//7//3//f/8//z//P/8//3//f/+//7//f/9//3//f/7//v//P/8//3//f/9//3//f/9//3//f/+//7//f/9//3//f/9//3//f/9//7//v/9//3//P/8//3//f/9//3//P/8//z//P/9//3//f/9//z//P/+//7//v/+/////////////f/9//7//v/+//7///////7//v/+//7///////7//v8AAAAA//////7//v//////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAP////8BAAEAAgACAAEAAQACAAIAAgACAAIAAgABAAEAAgACAAAAAAD/////AQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAP7//v/+//7//f/9//7//v8AAAAA/v/+//7//v///////v/+//3//f/9//3//P/8//z//P/8//z//P/8//z//P/8//z//P/8//z//P/7//v/+//7//z//P/8//z//P/8//z//P/9//3//P/8//3//f/9//3//f/9//7//v/8//z//f/9//3//f/9//3///////3//f/8//z//f/9//3//f/9//3//f/9//3//f/9//3//f/9//3//f/9//3//v/+//7//v/+//7//v/+//7//v8AAAAA//////7//v/9//3//////wAAAAAAAAAAAQABAP////8AAAAAAQABAP7//v/9//3/AAAAAP////8AAAAAAQABAAAAAAABAAEA//////////8AAAAAAQABAAEAAQAAAAAAAAAAAP/////+//7/////////////////AgACAAEAAQD/////AAAAAAAAAAD////////////////+//7///////////8AAAAAAAAAAP7//v/+//7////////////+//7//v/+///////9//3//f/9//7//v/9//3//f/9//3//f/8//z//P/8//3//f/9//3//P/8//v/+//9//3//v/+//z//P/7//v/+v/6//3//f/9//3//P/8//3//f/9//3//f/9//3//f/8//z//f/9///////////////////////+//7///////7//v/9//3//v/+//3//f/+//7////////////+//7//v/+///////+//7//v/+///////+//7//v/+//3//f/9//3//f/9//7//v/+//7/AAAAAAAAAAD///////////7//v8AAAAAAAAAAAAAAAAAAAAA/////wAAAAABAAEAAAAAAP////8BAAEAAAAAAAEAAQAAAAAA//////////8AAAAAAQABAP////8AAAAA//////7//v/+//7//v/+/////////////v/+//7//v////////////7//v/+//7//v/+//7//v/+//7//f/9//3//f/9//3//f/9//z//P/7//v//f/9//3//f/+//7//P/8//v/+//9//3//f/9//z//P/8//z//f/9//3//f///////f/9//z//P/9//3//v/+//3//f/8//z//f/9//z//P/9//3//f/9//3//f//////AAAAAP7//v/+//7//v/+//7//v/+//7//v/+///////+//7//v/+//3//f////////////7//v/8//z//f/9///////+//7//v/+//z//P/+//7///////7//v8AAAAA/v/+//7//v//////AAAAAP7//v/+//7//v/+/wAAAAACAAIAAAAAAAEAAQAAAAAA/////wAAAAABAAEAAQABAAAAAAABAAEAAQABAAAAAAAAAAAAAQABAAEAAQAAAAAA/////wAAAAAAAAAAAAAAAAAAAAD///////////7//v///////v/+//7//v/+//7///////7//v/+//7//v/+//z//P/9//3//f/9//7//v/+//7//P/8//3//f/8//z//P/8//3//f/9//3//P/8//3//f/8//z//f/9//3//f/9//3//f/9//3//f/9//3//f/9//3//f/9//3//v/+//3//f/+//7//f/9//7//v/+//7//v/+///////9//3//P/8//3//f/8//z//f/9//7//v/+//7//P/8//3//f///////v/+/////////////v/+//7//v/+//7//f/9//7//v/+//7//////wAAAAD//////////wAAAAAAAAAA//////////8AAAAA/////////////////////wAAAAAAAAAAAAAAAAEAAQAAAAAA//////////8AAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAA////////'
      + '///+//7//v/+///////+//7//v/+/wAAAAAAAAAA/v/+/////////////v/+//7//v/8//z//f/9//7//v/+//7//f/9//z//P/9//3//f/9//7//v/9//3//f/9//7//v/+//7//f/9//3//f/9//3//f/9//7//v/+//7//f/9//v/+//9//3/AAAAAP/////8//z//P/8///////+//7//f/9//3//f/9//3//f/9//7//v/+//7//v/+//7//v/+//7////////////+//7//f/9/////////////v/+/wAAAAD///////////7//v////////////7//v8AAAAA//////7//v////////////////////////////////8AAAAAAAAAAP//////////AAAAAAAAAAD/////AAAAAAAAAAD////////////////+//7//v/+//////8AAAAAAAAAAAAAAAD//////////////////////v/+///////+//7//f/9///////9//3//v/+//7//v/9//3//f/9//7//v/+//7//P/8//3//f/8//z//P/8//z//P/9//3//v/+//3//f/9//3//f/9//3//f/8//z//f/9//3//f////////////7//v/+//7//v/+//7//v/+//7//v/+//3//f/8//z//f/9//3//f/7//v//f/9//7//v/+//7///////7//v/+//7////////////+//7//v/+//7//v/+//7//v/+///////+//7//v/+///////+//7///////////////////////////8BAAEA//////7//v/+//7/AAAAAAAAAAAAAAAAAAAAAP//////////AAAAAP////8AAAAAAQABAAAAAAD//////v/+/wAAAAAAAAAA///////////+//7//v/+//7//v/+//7//v/+//7//v/+//7////////////+//7////////////+//7//v/+///////+//7///////7//v//////AAAAAP7//v/+//7//v/+//3//f///////v/+///////+//7//v/+//7//v/+//7/AAAAAAAAAAD+//7///////7//v/9//3//f/9//3//f/+//7//f/9//3//f/+//7//f/9//7//v/+//7//v/+///////+//7//////////////////v/+//7//v///////f/9//7//v///////v/+//7//v/+//7//v/+//3//f///////v/+//7//v/9//3//f/9///////+//7//v/+//7//v/+//7//v/+//7//v///////v/+///////+//7//f/9//7//v///////v/+//7//v/+//7//v/+//////8AAAAA/v/+//7//v///////f/9//7//v/+//7//v/+//7//v/+//7//v/+//////8AAAAA//////7//v/+//7///////////////////////3//f/+//7//v/+//7//v/+//7//////////////////v/+///////+//7//v/+/////////////v/+//3//f/+//7///////7//v/+//7//P/8//v/+//9//3//P/8//3//f8AAAAA/v/+/////////////f/9//7//v/+//7//v/+//7//v/////////////////+//7///////7//v/9//3////////////+//7//v/+//7//v/+//7//f/9//7//v/+//7//v/+//7//v/+//7//f/9//7//v/+//7////////////+//7///////3//f/+//7///////////8AAAAAAAAAAP/////+//7//f/9/////////////v/+//7//v/+//7//v/+//7//v///////v/+//7//v/9//3//f/9///////////////////////+//7///////7//v/+//7/AQABAAAAAAD//////v/+//3//f///////v/+//3//f/+//7///////3//f////////////7//v//////AAAAAP7//v/8//z///////3//f/9//3//f/9//3//f/+//7//f/9//7//v/9//3//v/+//7//v/+//7//v/+//3//f/////////////////+//7//f/9//7//v/+//7//v/+///////+//7//v/+///////+//7//v/+//7//v///////v/+//7//v/9//3//f/9//7//v/+//7//v/+///////+//7//f/9///////9//3//f/9///////9//3///////////////////////7//v/9//3////////////+//7//v/+//3//f/+//7//f/9//3//f/+//7//v/+//7//v/9//3//v/+/////////////v/+//7//v8AAAAAAAAAAP7//v/+//7////////////+//7//v/+//7//v////////////7//v///////////wAAAAD///////////7//v/+//7//v/+//7//v///////f/9//7//v/9//3//f/9///////////////////////+//7//v/+//7//v8AAAAAAAAAAP////8AAAAA/////////////////v/+//////8AAAAA//////7//v/+//7///////7//v/+//7///////////////////////////////////////7//v/+//7////////////+//7//v/+//7//v////////////3//f//////AAAAAP7//v/+//7//v/+/////////////v/+///////+//7//v/+///////+//7//v/+///////+//7//f/9//7//v/+//7///////7//v/+//7/AAAAAP/////9//3//v/+//7//v/9//3//////////////////f/9//7//v///////v/+/////////////v/+//3//f/+//7///////7//v/9//3//f/9//7//v/+//7//f/9//z//P/9//3//v/+//7//v/+//7//f/9//7//v/+//7//v/+//7//v///////v/+//7//v/+//7///////7//v/+//7///////7//v///////f/9//3//f///////v/+//3//f/9//3//v/+//7//v/////////////////+//7//f/9////////////AAAAAP/////+//7//v/+//7//v/+//7///////7//v/+//7//////wAAAAD//////v/+//////8AAAAAAAAAAP///////////v/+//7//v/+//7//P/8//3//f/+//7//v/+//7//v///////v/+//7//v8AAAAA//////////////////////////////////////7//v/+//7//v/+//7//v/+//7//v/+//7//v///////v/+///////+//7//////wAAAAD9//3//v/+//3//f/+//7//v/+//3//f/9//3//v/+///////+//7//v/+//3//f///////v/+/////////////f/9//7//v/+//7///////////////////////7//v8AAAAA/////////////////v/+//7//v/+//7///////7//v/+//7///////7//v/+//7//v/+/////////////v/+/////////////v/+//7//v/+//7//f/9//7//v////////////7//v/9//3////////////+//7//f/9//7//v/+//7//v/+//7//v/+//7//f/9//3//f/+//7///////7//v/+//7///////3//f/+//7//f/9//3//f/+//7//v/+//7//v/8//z//f/9//////////////////7//v///////v/+/wAAAAD////////////////9//3//v/+//7//v/+//7//f/9//7//v////////////7//v/9//3//v/+//7//v/9//3//v/+//7//v///////v/+//7//v/+//7///////7//v/9//3//v/+//7//v////////////7//v/+//7//v/+///////+//7//v/+//7//v/+//7//////////////////////////////////v/+//7//v/+//7//v/+//7//v/+//7//f/9//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+///////+//7//v/+//3//f/+//7///////7//v/////////////////+//7//v/+/wEAAQABAAEA/v/+//7//v///////v/+//7//v/+//7//v/+//7//v////////////7//v///////v/+///////+//7//v/+//7//v/+//7/AAAAAP/////+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///////v/+///////+//7////////////+//7///////7//v/+//7///////7//v///////v/+//7//v/+//7//v/+///////+//7//f/9//3//f/+//7///////7//v/9//3//f/9//3//f/+//7//v/+//7//v/9//3//f/9//7//v/+//7//v/+//z//P/9//3//f/9//v/+//9//3//f/9//7//v///////v/+///////+//7//v/+//7//v////////////3//f/+//7//v/+//7//v///////v/+//7//v/9//3//v/+//7//v/+//7//v/+//7//v/+//7//v/+///////+//7//v/+//7//v/9//3///////7//v/+//7//v/+/////////////v/+//7//v/+//7///////7//v/+//7///////////////////////7//v/+//7//f/9//7//v/+//7//v/+//7//v/8//z//////////////////v/+/////////////v/+///////+//7//v/+//3//f/+//7///////7//v/+//7//f/9//7//v/+//7//v/+///////+//7//v/+///////+//7//v/+//7//v/+//7//v/+//7//v/////////////////+//7//v/+//7//v/+//7//f/9//7//v/+//7//f/9//7//v//////AAAAAP7//v/+//7//v/+//////8AAAAA/v/+//7//v/+//7//////wAAAAD//////////////////////v/+//7//v////////////7//v/+//7//v/+//3//f/+//7//f/9/////////////f/9//7//v/+//7//v/+//3//f/+//7///////7//v/9//3//f/9//7//v/+//7//f/9//3//f/9//3//P/8//3//f/8//z//v/+//7//v/9//3//v/+//7//v/9//3//f/9//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7////////////+//7//v/+//7//v/+//7//v/+//7//v///////v/+//7//v/+//7//f/9//7//v///////v/+//7//v/////////////////+//7//v/+//7//v/+//7//v/+//3//f/9//3//v/+//7//v///////f/9//3//f/9//3//v/+///////+//7///////3//f/+//7////////////+//7//f/9//7//v/+//7////////////+//7///////7//v/+//7//////////////////v/+//7//v/+//7//v/+//7//v/+//7//v/+///////+//7//v/+//7//v/+//7///////7//v/+//7//v/+//3//f/9//3//f/9//3//f/+//7//f/9//7//v/9//3//v/+//7//v////////////////////////////////////////////7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v/+//7//v///////v/+//7//v/+//7//v/+//7//v/9//3//v/+//3//f/9//3//P/8//7//v///////v/+//7//v////////////7//v/+//7//v/+//3//f/9//3//f/9//3//f/8//z//f/9//7//v//////AAAAAAAAAAAAAAAAAQABAP/////+//7//v/+//z//P/9//3//v/+//3//f/+//7///////////8AAAAAAQABAP/////+//7//v/+//3//f/9//3//f/9//3//f/8//z//f/9//7//v////////////3//f/+//7//v/+//7//v/9//3//f/9//3//f/8//z//v/+//3//f/+//7///////7//v/+//7//v/+//7//v/+//7//v/+//7//v////////////7//v/+//7////////////+//7///////7//v////////////7//v8AAAAA//////7//v/+//7//f/9//3//f/+//7//f/9//////8AAAAA/v/+///////+//7///////////////////////7//v/+//7//v/+//7//v/+//7///////////8AAAAAAQABAP///////////f/9//7//v/////////////////+//7///////7//v/+//7//////////////////v/+//7//v//////AAAAAP////8AAAAAAAAAAAAAAAAAAAAA//////7//v/+//7//v/+//7//v/+//7//v/+//3//f/+//7//v/+//7//v////////////////////////////z//P/9//3//f/9//v/+//+//7///////////8AAAAA/////wAAAAD///////////////////////////7//v/+//7//v/+//7//v/9//3//f/9//7//v8AAAAAAgACAP/////+//7/AAAAAAAAAAD+//7//v/+//////8AAAAAAAAAAP///////////v/+//7//v///////v/+//7//v///////v/+//7//v///////v/+//7//v/+//7//v/+/////////////v/+//7//v8AAAAA///////////9//3//f/9//////////////////////8AAAAAAQABAAAAAAD+//7///////7//v/9//3//f/9//3//f/+//7//v/+////////////AAAAAAEAAQD//////////////////////v/+//7//v/+//7//v/+//7//v/8//z//P/8//z//P/9//3//f/9//7//v///////v/+//7//v/9//3//f/9//7//v/9//3//f/9//3//f/9//3//v/+//3//f/8//z//P/8//7//v/+//7/////////////////AAAAAAAAAAD+//7//v/+//7//v/9//3//v/+//7//v//////////////////////AAAAAAEAAQD+//7//v/+//7//v///////v/+//3//f/+//7/+//7//z//P/8//z//P/8//7//v/+//7//v/+//////8AAAAA//////7//v///////f/9//z//P/9//3//P/8//z//P/+//7///////////8CAAIAAgACAAAAAAACAAIAAgACAAEAAQAAAAAAAAAAAP/////+//7///////7//v/+//7//////wAAAAAAAAAAAQABAAEAAQABAAEAAQABAP/////+//7////////////9//3/+//7//v/+//8//z//P/8//3//f/9//3//v/+/wAAAAD+//7//f/9//v/+//7//v//f/9//z//P/8//z/+//7//z//P/8//z//P/8//7//v///////////wAAAAACAAIAAQABAP7//v8AAAAA/v/+//v/+//9//3//f/9//7//v8AAAAAAQABAAIAAgACAAIAAQABAAEAAQABAAEA/v/+//7//v8BAAEAAAAAAAAAAAD+//7//v/+//z//P/8//z//v/+//3//f/+//7//P/8//7//v//////AQABAAMAAwABAAEAAAAAAAAAAAAAAAAA/v/+//7//v/+//7//P/8//7//v//////AAAAAAEAAQD//////v/+//7/'
      + '/v/+//7//f/9//7//v///////f/9//3//f///////v/+//////////////////////8BAAEAAwADAAEAAQAAAAAA//////3//f/9//3//P/8//z//P/8//z//P/8//z//P/+//7/AQABAP///////////v/+//7//v///////////wEAAQD//////////wAAAAD9//3//v/+//////8AAAAAAAAAAAIAAgACAAIAAwADAAQABAABAAEA//////3//f/6//r/+//7//3//f/6//r/+v/6//////8AAAAA/////wEAAQABAAEAAAAAAAAAAAD+//7//P/8//z//P/9//3//f/9//3//f/9//3//P/8/wAAAAAAAAAA/f/9//7//v/9//3//v/+///////+//7//P/8//3//f///////v/+//z//P/9//3//v/+///////+//7//v/+/wEAAQADAAMABQAFAAIAAgAAAAAAAAAAAAAAAAAAAAAA//////3//f/9//3//////wAAAAAAAAAAAAAAAAEAAQABAAEAAgACAAIAAgAAAAAA///////////8//z/+f/5//v/+//8//z//v/+/wAAAAAAAAAAAgACAAQABAAFAAUAAwADAAIAAgD//////v/+/wAAAAD+//7//v/+//3//f/+//7//f/9//v/+//8//z//P/8//z//P/8//z//P/8//z//P//////AAAAAP/////+//7/AAAAAAAAAAABAAEAAgACAP7//v8BAAEAAQABAAAAAAD+//7//////wAAAAD/////AgACAP7//v8BAAEAAwADAAAAAAAAAAAA/f/9/wAAAAABAAEABAAEAAQABAACAAIABgAGAAIAAgACAAIAAQABAP////8CAAIAAgACAAUABQADAAMABAAEAAUABQACAAIAAQABAP3//f/+//7/AQABAAEAAQACAAIAAAAAAAMAAwADAAMAAgACAP7//v/4//j/+v/6//j/+P/6//r/+P/4//j/+P/3//f/9//3//r/+v/2//b/+P/4//j/+P/5//n/+f/5//T/9P/2//b/9v/2//f/9//z//P/8v/y//X/9f/3//f/+//7//7//v/+//7//////wEAAQACAAIAAgACAAEAAQADAAMAAwADAAUABQAGAAYABQAFAAkACQAMAAwADgAOAA4ADgARABEAEwATABEAEQAQABAADgAOAA0ADQANAA0ACwALAAcABwAEAAQAAwADAAQABAAHAAcABwAHAAMAAwACAAIAAgACAAAAAAD9//3/+v/6//j/+P/2//b/8//z/+7/7v/q/+r/6v/q/+v/6//s/+z/6v/q/+r/6v/s/+z/7P/s/+r/6v/o/+j/5v/m/+b/5v/r/+v/7f/t/+z/7P/w//D/9P/0//b/9v/2//b/9//3//r/+v8BAAEABQAFAAYABgAIAAgACwALAAwADAAQABAAEgASABMAEwAZABkAIAAgACQAJAAkACQAIwAjACQAJAAkACQAJQAlACAAIAAgACAAIAAgAB0AHQAcABwAFgAWABQAFAAQABAACgAKAAQABAAAAAAA/v/+//r/+v/4//j/8//z/+3/7f/n/+f/4//j/9v/2//W/9b/zv/O/8j/yP/G/8b/wv/C/8D/wP+7/7v/vf+9/7z/vP+8/7z/v/+//73/vf+//7//xP/E/8z/zP/P/8//0//T/9n/2f/g/+D/5//n/+z/7P/x//H/+//7/wcABwAPAA8AGQAZACUAJQA0ADQAQwBDAE0ATQBUAFQAYABgAG0AbQByAHIAdgB2AHgAeAB9AH0AgACAAIUAhQCAAIAAfQB9AH4AfgB6AHoAdQB1AGcAZwBeAF4AVABUAEUARQAyADIAHwAfABUAFQAFAAUA9//3/+f/5//a/9r/z//P/77/vv+o/6j/lv+W/4b/hv93/3f/Zf9l/1f/V/9Q/1D/SP9I/0H/Qf82/zb/Mv8y/zT/NP86/zr/Qv9C/0T/RP9N/03/WP9Y/2X/Zf9v/2//ef95/47/jv+l/6X/v/+//93/3f/8//z/HAAcADkAOQBZAFkAdAB0AIwAjACqAKoAwwDDAOEA4QD7APsAEQERASMBIwEyATIBQwFDAUsBSwFNAU0BSAFIAUUBRQFAAUABMgEyARQBFAHsAOwAygDKAK0ArQCVAJUAewB7AGUAZQBMAEwAMgAyABcAFwDw//D/w//D/5L/kv9h/2H/MP8w/wL/Av/R/tH+qP6o/on+if5v/m/+W/5b/kj+SP5G/kb+Qf5B/j3+Pf44/jj+OP44/kD+QP5H/kf+YP5g/nn+ef6V/pX+v/6//u7+7v4m/yb/Xv9e/5z/nP/d/93/GAAYAFoAWgCWAJYAzwDPAAQBBAE0ATQBZgFmAYgBiAGqAaoBywHLAesB6wEKAgoCHAIcAiYCJgIiAiICFAIUAvkB+QHCAcIBhgGGAVUBVQEzATMBGAEYAfYA9gDlAOUA2ADYAMoAygCmAKYAagBqADUANQAEAAQA1v/W/4T/hP84/zj/EP8Q//D+8P7J/sn+k/6T/nr+ev5z/nP+ef55/nj+eP5j/mP+Vf5V/lP+U/5X/lf+Tf5N/j/+P/5N/k3+b/5v/pf+l/7F/sX+8P7w/jX/Nf98/3z/uf+5/+//7/8dAB0AVABUAHAAcACDAIMAigCKAJQAlACeAJ4AmACYAKQApACzALMAwADAAMcAxwDNAM0AzQDNAMAAwACjAKMAhgCGAF8AXwA3ADcAEgASAO3/7f/V/9X/tf+1/7T/tP+y/7L/r/+v/7T/tP+x/7H/tP+0/6n/qf+q/6r/ov+i/57/nv+j/6P/oP+g/6j/qP+1/7X/yv/K/9n/2f/k/+T/+v/6/xcAFwAmACYAMQAxAD0APQBOAE4AWgBaAF4AXgBfAF8AXQBdAGoAagBuAG4AeAB4AIIAggCJAIkAlQCVAJ0AnQCnAKcApwCnAKcApwCkAKQAowCjAJ0AnQCTAJMAjgCOAIgAiACEAIQAfwB/AH0AfQB6AHoAcwBzAGgAaABeAF4ATwBPAD8APwAxADEAIgAiAB4AHgAXABcAEwATABUAFQAaABoAGgAaABUAFQAWABYAEgASAA8ADwAOAA4ACQAJAAkACQAHAAcACQAJAA4ADgAMAAwACQAJAAEAAQD3//f/6f/p/9z/3P/R/9H/xP/E/7n/uf+s/6z/nP+c/5L/kv+O/47/hf+F/3j/eP9o/2j/Xv9e/1T/VP9G/0b/M/8z/yD/IP8a/xr/D/8P/wb/Bv8D/wP/Bf8F/w3/Df8P/w//Ev8S/xr/Gv8k/yT/MP8w/0L/Qv9U/1T/Yv9i/3T/dP+T/5P/sv+y/9P/0//y//L/EgASADUANQBWAFYAhwCHALQAtADjAOMAGAEYAU8BTwGLAYsBvAG8AeYB5gH0AfQB9gH2AeQB5AGqAaoBawFrATcBNwEVARUBAwEDAQIBAgEbARsBOgE6AVoBWgFrAWsBQwFDAQMBAwGrAKsAWgBaAAoACgCh/6H/Sv9K/wD/AP/h/uH+xv7G/qL+ov6R/pH+ff59/nz+fP5e/l7+Kv4q/gD+AP7X/df9wv3C/aX9pf2L/Yv9jv2O/Zb9lv3C/cL99v32/Sb+Jv5m/mb+pf6l/vn++f4s/yz/Yf9h/53/nf++/77/3f/d/9v/2//z//P/EQARACAAIAA4ADgAOAA4AFYAVgCLAIsAxADEAPYA9gAPAQ8BMQExATcBNwEvAS8BIgEiAfgA+ADnAOcA7QDtAAUBBQEOAQ4BCQEJATIBMgFWAVYBbAFsAXMBcwF4AXgBfQF9AWYBZgFMAUwBMgEyAR0BHQEQARAB8wDzAMoAygCfAJ8AfwB/AGQAZAA8ADwAJwAnACAAIAAaABoADAAMAOj/6P/E/8T/m/+b/4D/gP9e/17/Jf8l//T+9P7Y/tj+z/7P/r7+vv62/rb+u/67/sX+xf7Z/tn+8P7w/gT/BP8Q/xD/Kf8p/0f/R/9K/0r/Tv9O/2P/Y/+K/4r/sv+y/+b/5v8kACQAWwBbAJ4AngDaANoACAEIASIBIgFAAUABbAFsAZIBkgHBAcEB6QHpAQECAQIMAgwCCQIJAtYB1gGDAYMBLwEvAe8A7wDUANQAzADMAMoAygDOAM4AAgECAUIBQgFeAV4BNwE3AeUA5QCsAKwAawBrAAUABQBs/2z/6/7r/pv+m/5s/mz+Rf5F/hj+GP4N/g3+JP4k/kf+R/40/jT+//3//cn9yf2b/Zv9av1q/S39Lf0Q/RD9Ff0V/UT9RP2C/YL9zv3O/TD+MP6o/qj+Gv8a/23/bf+z/7P/9v/2/yUAJQA3ADcAOQA5ACsAKwAiACIAFgAWAA8ADwAcABwAQQBBAIEAgQC4ALgA2wDbAPIA8gACAQIB8gDyAMcAxwCbAJsAdQB1AEMAQwAZABkAAgACAAIAAgAcABwANAA0AF8AXwB+AH4AmQCZAKYApgCYAJgAjwCPAHMAcwBbAFsAOQA5ACYAJgAxADEAPwA/AFEAUQBjAGMAhACEAJ8AnwClAKUApgCmAJ4AngCGAIYAdQB1AF4AXgBNAE0ARABEADoAOgA6ADoALwAvAD8APwBSAFIAWABYAFQAVABAAEAAOwA7AB8AHwACAAIA7f/t/9X/1f/Y/9j/1//X/9z/3P/a/9r/5P/k/wAAAAAFAAUAFAAUABcAFwAiACIALgAuACkAKQAmACYALQAtAE0ATQBxAHEAlQCVALEAsQDYANgAEAEQATwBPAFPAU8BaQFpAYYBhgGXAZcBogGiAaMBowGfAZ8BagFqAR8BHwHXANcAlgCWAGEAYQBFAEUAUABQAGEAYQB9AH0AeAB4AE4ATgARABEAxv/G/2//b/8E/wT/kP6Q/iH+If7c/dz9sP2w/YL9gv1g/WD9S/1L/UL9Qv1Q/VD9X/1f/Vz9XP1A/UD9Of05/TH9Mf0X/Rf9C/0L/QD9AP0r/Sv9Zv1m/aj9qP3y/fL9UP5Q/tb+1v5B/0H/oP+g/9z/3P8TABMATABMAGYAZgB8AHwAegB6AHYAdgCJAIkArQCtAN8A3wALAQsBSQFJAaABoAHgAeABFAIUAjsCOwJdAl0CUgJSAiMCIwIRAhECAwIDAgECAQICAgICDQINAiECIQIxAjECMwIzAvYB9gG8AbwBrgGuAbEBsQGiAaIBfgF+AWsBawFdAV0BNwE3AdkA2QBmAGYAIQAhAOX/5f+U/5T/Iv8i/8j+yP6l/qX+hv6G/lf+V/4S/hL+3v3e/c39zf2//b/9hv2G/UX9Rf0//T/9Vv1W/VL9Uv1E/UT9RP1E/Wj9aP3N/c39H/4f/l3+Xf6t/q3+Hv8e/5T/lP/m/+b/RABEAIwAjADNAM0A/AD8AAYBBgESARIBHgEeAU0BTQGUAZQB2AHYATkCOQK0ArQCJgMmA2wDbAOGA4YDigOKA1EDUQPoAugCYAJgAtAB0AFuAW4BLgEuARQBFAEpASkBbAFsAdUB1QEuAi4CQAJAAiYCJgLUAdQBTAFMAakAqQDo/+j/Lv8u/4n+if5I/kj+G/4b/ub95v3r/ev9Av4C/jT+NP4a/hr+2P3Y/Yr9iv0l/SX95fzl/If8h/wi/CL85fvl+//7//s+/D78TfxN/Jz8nPxH/Uf9Df4N/rv+u/4Y/xj/Zf9l/8j/yP//////0P/Q/2//b/9n/2f/e/97/4L/gv+k/6T/+P/4/38AfwDpAOkAPQE9AX4BfgGfAZ8BqgGqAZ0BnQFjAWMB5ADkAIwAjACBAIEAhgCGAH4AfgCjAKMAGgEaAaQBpAEJAgkCNgI2AmQCZAKaApoCpQKlAkMCQwKkAaQBUAFQARUBFQHEAMQAfgB+AH0AfQC1ALUAFwEXAaIBogHuAe4BCgIKAvkB+QGsAawBNQE1Aa4ArgBIAEgA2v/a/23/bf8X/xf/GP8Y/1T/VP9R/1H/Lv8u/xf/F//u/u7+mf6Z/jf+N/7F/cX9Y/1j/TX9Nf3+/P78wfzB/OT85Pxw/XD9xf3F/eL94v0h/iH+i/6L/gL/Av9D/0P/aP9o/2j/aP+I/4j/5P/k/xMAEwAuAC4ATwBPAKYApgARAREBfQF9AeAB4AEOAg4CWAJYAqoCqgL8AvwCXANcA4QDhAMtAy0DdQJ1AtUB1QF/AX8BLAEsAa0ArQBKAEoAZQBlAPQA9ABuAW4BqAGoAYUBhQEbARsBwADAADsAOwBc/1z/HP4c/vn8+fxf/F/8RfxF/HP8c/yu/K78P/0//ev96/1f/l/+rv6u/sr+yv60/rT+Yv5i/vH98f2H/Yf9cP1w/aj9qP3w/fD9Xf5d/vH+8f7G/8b/3QDdANQB1AFJAkkCSwJLAhUCFQLKAcoBegF6AfgA+ABlAGUABwAHAPr/+v8KAAoAQABAAIkAiQBqAGoAFwAXAA4ADgBtAG0AXABcAKr/qv8Z/xn/6v7q/h7/Hv+Q/5D/+P/4/yAAIAC3ALcA6wHrAdUC1QIsAywDbwNvA2kDaQPbAtsCHAIcAhoBGgEAAAAA8f7x/kT+RP7I/cj9aP1o/an9qf2H/of+of+h/w0ADQAbABsAKAAoAPL/8v/P/8//l/+X/+v+6/4X/hf+DP4M/tz+3P5z/3P/rv+u/+//7/9fAF8AHgEeAXwBfAH5APkAuv+6/83+zf6I/oj+Cf4J/on9if1m/Wb9fP18/ZH9kf0//j/+Sv9K/57/nv+G/4b/3f/d/6cApwAhASEBSQFJASgBKAECAQIBHQEdAbUBtQGBAoEClgKWAm0CbQK+Ar4CsgOyA7IEsgQ9BT0FKQUpBb4EvgQMBQwFjQWNBQMFAwWVA5UDnwGfAUL/Qv/c/Nz8I/sj+9j52Pl1+HX4DPgM+Bv5G/n0+vT6lPyU/O/97/0F/wX/fP98/wgACACCAIIAJQAlAA//D//E/sT+c/9z/1wAXABdAV0B9wH3AQsCCwLxAfEBQgJCAgACAAK1ALUAAf8B/3z9fP2I/Ij87Pvs++j76Ps0/DT80/zT/NT91P3C/sL+aP9o/xQAFACrAKsATABMAFr/Wv9y/3L/UgBSAF4AXgC8/7z/hf+F/08ATwArASsBgAGAAS0BLQFnAGcAbABsAFoBWgE7AjsCPwI/Ao4CjgLUA9QDHgUeBSQGJAb1BvUGgweDB80HzQdBB0EHwQTBBPEA8QCv/a/9OPs4+4z4jPhW9lb2vfW99Zv2m/aL+Iv4d/t3+77+vv5GAUYBwALAAncDdwN6A3oD6QLpAnkCeQJ/AX8BJgAmAJ7/nv9mAGYAcgFyAXABcAFJAUkBsACwAMb/xv9v/m/+2/zb/Iz7jPsg+iD6nPmc+TH6Mfrr++v7zP3M/UL/Qv/VANUAugK6Am0EbQSJBIkEaQNpA40CjQIEAgQCtwC3ADP/M/8y/jL+s/2z/Zr9mv0n/if+B/8H/2v/a/8cABwAlgGWASwDLANJBEkEeAV4BQoHCgcXCBcIbQhtCOEI4QjkCOQIxwfHBx0FHQXIAMgA/Pv8+wr4Cvju9e71d/R39J7znvNR9FH0DPcM94P7g/uj/6P/XgJeAnwDfANvBG8E3AXcBSgGKAYxBDEEvQG9AewA7AD1APUAqQCpABYAFgBQ/1D/Bf4F/k39Tf3E/MT8ivuK+y36LfqU+ZT5jvmO+Z/5n/ld+137g/6D/iMBIwGgAqACTgROBIIGggZWB1YH9AX0BXQDdAMwATABi/+L/8f9x/2X+5f7Nfo1+jX6Nfp1+3X7Mv0y/QT/BP+BAIEAtAG0ATYDNgPqBOoEqAaoBhoIGghnCWcJUApQCiELIQv7DPsMwA/ADw4ODg6+A74D6Pbo9tvw2/An8SfxpO6k7vLo8uim6KboGPIY8l/+X/5TBVMFhgeGBzEJMQmHDIcMYQ5hDo0LjQuOBI4EsP6w/vX89fy4/Lj8TvxO/Kv8q/xF/kX+g/6D/pP9k/0Q/RD9cPxw/OP54/mV9pX20PXQ9cD3wPc4+zj7V/9X/wEEAQRwCHAI1gvWCyYNJg3hC+ELYQhhCCQDJAO0/bT9Xvle+bT2tPb19PX0VfRV9Gn2afZ2+nb6Df4N/ub/5v9wAXAB3APcA9EF0QUIBwgHiweLB+oI6ghfDF8MrQ+tD7YPtg+aDZoNnA6cDowOjA5NBU0F6fTp9Inqiep663rrruyu7Mvn'
      + 'y+ce5R7lqO+o72cAZwCJCokKSAxIDKYMpgw8EDwQNxI3EhYOFg5zBHMENv02/WH7Yfsa+xr72vna+dz53PlG/Eb8Yfxh/Dr7OvtF+0X74fvh+3D5cPnW9Nb0g/SD9Bf5F/lx/3H/awNrAwUGBQbECsQKlQ+VD0wQTBB0C3QLuwW7BZ8BnwEy/DL8RvZG9kXzRfNZ9Fn08PXw9cX2xfZt+W35Tv1O/ZgAmAA2AzYDvQW9BbIHsgfYCdgJ3wvfCz4NPg3kDeQNYg5iDgIOAg7xDPEMwwzDDJgHmAew+rD6VOxU7Ibnhuc56znrUOtQ6xnnGefK6MroFfcV970HvQe4D7gPWRBZEI4QjhCBEoESrRGtEWgKaAqw/7D/WPlY+eb45vhW+lb6s/mz+cX5xflb+1v7xPvE+yb7Jvvt+e35EfkR+Qz3DPd29nb2/Pj8+D3+Pf7CBMIEkQiRCJ4KngobDBsMZw1nDUYMRgwhByEHagBqACb6Jvq79rv2UvVS9dHz0fOH8ofyfvN+8+747vgl/yX/ZwJnAvsD+wMnBicGigmKCdoM2gwqDioOhg2GDe4N7g3mD+YPdhB2EG4Obg43DDcMGgQaBBzzHPNP5U/lxuPG4y3oLei75bvlnOKc4kLrQuum/qb+rA+sD0kUSRRVE1UTShRKFHAWcBY4EjgS4wbjBgL8AvwY9xj30vbS9qD2oPaW9pb28vfy96/5r/mI+Yj54Prg+qr8qvwF+wX7lPeU9173Xvc7/Dv8lgCWAFEEUQR4CHgIOgw6DKMNow0QDBAMoAmgCUsFSwWv/q/+Xvhe+ND00PST85PzsvOy8+T05PQU+BT46vzq/PsC+wJZB1kHPwc/B0oHSgeICYgJ0QvRCyAMIAwhDCEMrw2vDQwPDA/pD+kPbw9vD00KTQqQ/JD80+rT6jDhMOHp4enh7+Pv47Pis+Kw5rDmifWJ9XIIcgjQFdAVURlRGU0YTRhRF1EXXxRfFOkK6Qpy/XL9u/S79Gvya/Kd853zxPTE9Kf2p/Yj+iP6ZP1k/QP/A/9v/m/+z/zP/LT5tPkX9xf3EPgQ+C79Lv1bA1sDTAhMCKALoAvDDMMMbwxvDKQKpAqBBYEF3fzd/NL10vVw83Dz/vP+87bztvNS9FL0nfmd+U0BTQGBBoEGjQeNB+QH5AcdCR0JIQshCz0MPQwyDTINSA5IDnUOdQ43DzcPixGLEbYRthHuBe4FrPGs8STjJOML4QvhiuKK4onfid+B34HfF+sX6+8A7wBVElUS3hfeF5oXmhcjGCMYbBhsGEsRSxEXBBcEpvem9+Px4/EY8hjynPOc8732vfYC+wL72v3a/Wf+Z/5U/lT+H/4f/ub65voo9ij2y/XL9bD7sPuHA4cDdgh2COMK4woKDgoOnhCeEJkOmQ4vCC8Io/6j/mD1YPX37/fvtu627vvv++9g8WDxEfYR9lb+Vv7pBekFPAs8C2ENYQ0+DT4NEQwRDDIMMgxsDmwOnw6fDiQNJA1gDWANGxEbEasTqxMACwALV/dX9yfjJ+PP3M/cyuHK4VbhVuFX3FfcTONM43T7dPvVEdURhxqHGj8bPxsPGw8bLBosGmQTZBNVB1UHxfnF+W/xb/F773vvRfBF8DDzMPMt+C34Qv1C/TP+M/4i/SL9uvy6/AD7APt/93/33fbd9m39bf3dBd0FMgoyCjAMMAxeDl4OABAAEJ4Mngx3A3cDefl5+Q7zDvOK8Yrxk/CT8BrwGvBF80Xzcfpx+o0CjQJTCFMIkAuQC/EL8Qu4DLgMeA14DaENoQ3aDdoNqA6oDg0RDRGHEocS3hPeE/QP9A8UARQBHewd7GTeZN4O3g7ezd7N3h/cH9yp36nfM/Az8OIG4gZvFm8WChwKHNEc0RyZHJkcORg5GP8L/wtN/E38OfI58q7vru+j76PvK/Ir8vD38PdH/kf+JgAmAB3+Hf66/Lr8fvp++uX25fb28/bzV/ZX9mH9Yf3VBNUEAwsDC1EOUQ4MEAwQyw/LD4sMiwypBKkEBPoE+k/xT/Eb7Rvt1O3U7RHxEfEj9SP1TfpN+poCmgLhCuEK/g3+DVoLWgs6CToJYQxhDFoQWhCIEYgRzRDNEOcR5xE7FTsVoRahFrkNuQ2E94T3GuEa4QHZAdma3JrcfN183Z7antpG4Ubh2/bb9kQQRBB0H3QfTiFOIVwdXB39Gv0anhWeFU8GTwbH9Mf0zezN7BXuFe568HrwYPJg8gL5AvlPAE8ARQJFAvj/+P/V/NX8n/mf+WD1YPWy9LL05vnm+e4B7gHCCMIIGQ0ZDc0PzQ9CEUIRVA9UD2YHZgen/Kf8XvRe9D3xPfGZ75nvrO6s7pzxnPEw+DD4cgByAFsGWwbfCd8JcwxzDNoO2g6tEa0RcRJxEocRhxHLEMsQWxJbEtIW0hZAFkAWRAlECTnzOfO14bXhl9yX3CbcJtwF2QXZIdkh2XDncOf+//7/hRSFFPcc9xwWHBYcURlRGZYWlhZZD1kPJgImAqX2pfZB8kHyfvJ+8kHzQfNJ9kn2jvuO+wb/Bv/cANwAYABgAEH8Qfy19bX1SvJK8iv1K/WG+4b7LwIvAu4G7ga+Cr4KKBAoECAVIBXWEtYS9Qb1Bq35rfkS8xLzRvFG8TjvOO/m6+brGu0a7Sj2KPbNAs0C4ArgCjILMgtJC0kLXA9cD9IV0hUtGC0Y8xTzFJISkhKMFYwVvBq8GhgTGBPU+9T7yOTI5IjbiNti3GLc1trW2tzY3NjU4dThF/cX9wINAg3sGOwYThpOGpkYmRj5F/kXihOKE50HnQcy+jL6OPQ49EPzQ/N+8n7ypPSk9Hr5evnk/OT8zfzN/HX8dfx8/Hz8CfoJ+g/3D/dp9Wn1VfhV+Jj/mP9UB1QH8AzwDEMPQw/lD+UPPww/DIwDjAM2+Tb51fHV8U7vTu9c8Fzwa/Nr86/2r/YJ/An83APcA88KzwpfDF8MPQs9Cw4MDgzcD9wPUxVTFdkX2RfDF8MXHRcdF18YXxjfEd8Rfvp++vzg/ODW1tbWWdtZ203dTd3F2sXaf+J/4mT4ZPh7EHsQGRwZHHkceRyiGaIZSBdIF+AR4BFiBGIEufW59bruuu5E70TvG/Eb8UDzQPMa+Rr5Kv8q/68BrwEgACAArPys/Gn5afl29nb2V/ZX9tT71PsqBSoFywvLC/QN9A0fDx8PsA+wDxILEgtmAWYBfvh++CLzIvMd8B3wje2N7Wnuae5X8lfyVPlU+Q0EDQTKDMoMTg9OD5sOmw49Ej0SdBh0GN8a3xpaGVoZ7hjuGHQYdBjLEcsRNgE2AUTpROkE2QTZ79bv1s/az9oC2wLbnd2d3Z7unu5rB2sHXRldGQ4dDh2PG48bDBsMGwEWARZaCloKTf1N/Rz2HPbq8uryNfE18TTzNPOc+Zz55P7k/pX9lf0V+hX6Yfhh+Bv2G/aE8oTyUfJR8v73/vfh/+H/VQZVBkMLQwtxEHEQJxYnFugX6BcZERkRGwUbBTn6OfoO8w7zVO1U7X/rf+vo8OjwXvde94P8g/yKAooC/wr/CnIQchAwEDAQyw/LDx0RHREoFigWIxsjG+cc5xyHFYcVegF6ASnsKexH4Efg0uDS4JPhk+Hg2+Dbett621bsVuz3BvcGrRWtFbMUsxQqESoR7RPtE1sVWxVeDF4MB/4H/t/13/UL9gv2cfZx9rL2svYF+wX7HwEfAZcAlwA0+TT5/fT99NH10fVP9U/1YPJg8mPyY/LC+ML4xwLHAncLdwt8EXwRjBSMFBoVGhWVEJUQAQYBBvb79vvu9e71nvSe9BfzF/Nl8WXxkvWS9SX9Jf1IBEgEqgaqBqYIpgh/DX8NKxIrEiAWIBY3GDcYnhyeHAEdAR2OEY4Rf/x//G/mb+bV3NXcd9133Zvem9503XTdiuOK4xP3E/clDCUMEhYSFrgUuBRZE1kT7hPuE8sOyw5mA2YD7fnt+WD2YPa39Lf06fbp9l/+X/7jBeMF0QXRBfz9/P1p92n3m/Ob88LwwvB57HnshOmE6XjwePCU/ZT95wfnBwoMCgykEKQQVhhWGHkZeRnYEdgRVQZVBvT89PzI98j3zPPM86bxpvGA8oDytPW09fX69fqiAKIAiAeIB4YNhg28ELwQzRPNE74WvhbWGtYaYx1jHV0bXRtVDFUM3PDc8Ibeht5B3UHdjOGM4ZLdkt1A2kDaBucG5/D+8P6AEIAQFBMUE8wTzBNKF0oXlhWWFUoKSgqR/ZH9Kvgq+IT2hPZ89Xz1T/dP90EAQQDMB8wHHAUcBe/77/vN9M30lfOV80nySfIk8CTwYvFi8Uv3S/dd/13/xwXHBaILogt6EXoRyxPLE4oQihAsCSwJEQIRAiv7K/s99D30EPIQ8uLz4vMW9xb35frl+g0BDQGNCI0IZQxlDPYO9g7HEscSaRdpF9Ea0Rq7HbsdJx8nH40TjRMB+wH7seKx4i3ZLdko3SjdPt0+3S/YL9is3Kzc+vP684YMhgzYFtgWZBhkGDkYORjSGNIYmhGaEZ0EnQTY+dj5uPW49Yn1ifVB9UH19Pn0+aoBqgGcBZwFlP2U/X7xfvF67nruuPO483T2dPaO8Y7xSvFK8S/8L/xADEAMvhS+FLoVuhVYFFgUiRCJEBIMEgxHBUcFOfw5/FDxUPHj6uPqpO2k7WL0YvTT+tP6mgCaANoF2gVVDFUM8BLwEiwYLBjOGs4a1RzVHO8i7yIsICwgNQw1DFHuUe6F24XbL94v3ujg6OA32TfZ89Tz1J/nn+dHBEcEABIAEl0SXRIiECIQLhIuEnQRdBEdCh0KwQDBAHf5d/mK9or23Pjc+FYAVgDMBcwFLgUuBR//H//g9+D3zfLN8iDwIPBX71fv5Ozk7DTuNO5793v3AwUDBUMPQw+QE5ATaBZoFhkSGRIJCgkKaAVoBZECkQKw/LD89vL28qnwqfAm9Cb0Jvkm+Rr/Gv+bApsCHgUeBQkICQgBDwEP/Bf8FwAeAB4JIwkjyiXKJWsfax8HCQcJE+kT6Z3Yndi02rTaU9pT2jHRMdE61DrUXvBe8FYNVg11GHUYaBZoFj4VPhWWFZYViQ+JDzsFOwUs+iz6YfNh8wLzAvMV+hX6DwEPAWIEYgRHBUcFpwGnAXr6evoi8yLzPPA88BXsFexh6GHoJe4l7i79Lv2lCqUKkBCQEBwUHBTkFuQWLhUuFdMN0w1XBFcEpvmm+TDzMPPy8PLwYvJi8qv2q/YU+xT7vgC+AP4F/gW+DL4Mrg+uD3URdRFZFlkWUxtTGwofCh8AHwAfwBTAFLb3tvcI3QjdDtsO243jjeOb3ZvdA9QD1CviK+LN/s3+1xLXEj4XPhfvFe8VOxM7E+YM5gyWBpYGfP58/un16fUK8gryCvUK9Xz8fPxEAkQC0gXSBYMFgwUeAB4AEvoS+uLz4vMN7g3uj+qP6oPtg+0o+Sj5SgVKBUYLRgtpDGkM7g/uD7cVtxUOEw4TsAewB6z7rPuj9aP18vLy8jXxNfFr9Wv1Kfsp+/v++/4xBDEEaQtpC5YPlg/wEfARUBhQGGMeYx4fIB8gmx+bH8wWzBY6+zr7lt+W31PbU9t543njzN3M3TPSM9Kr3avdo/qj+loSWhILFwsXxxPHE5cTlxNJE0kTLw0vDcn9yf1j8WPxH+8f70/1T/W5+7n7YwBjAA0EDQT6BfoFEwUTBYP+g/4n9if2e+177YzqjOo06jTqNPA08EgASAAZDhkOOBM4E68RrxEDFAMUcBRwFCILIgta/1r/Kfcp94TxhPEq7Srtje6N7jz3PPeI/4j/FQYVBmQMZAxrD2sPXRVdFSwaLBoLHQsdBSAFICUgJSCsEqwS5vDm8Jbaltol3yXfZ+hn6N/f398G1gbWxuXG5TgEOAQeGB4YTxVPFRoMGgyFC4ULNxA3EA8LDwsk+yT7Z/Bn8PLv8u+b9pv2tv22/fUE9QSNCI0IGwYbBvgB+AHc/Nz8iPWI9RntGe3p6OnoVepV6n7xfvEH/wf/yg3KDQ8WDxa2GLYYmhaaFhwQHBBcBVwFvvm++bX0tfTe8d7xtPC08NPw0/DA9cD1XwBfACMKIwpPEE8QQA9AD5oSmhLzGPMYEx4THoUihSJ1HnUeJQ0lDQruCu6r3avdz+HP4ffj9+Px2/HbWtha2BbsFuwoBigGmhWaFf0T/RNmDGYMJQ0lDQwQDBDlCuUKAfsB+6LxovH+8/7zbPps+ir+Kv7pAOkA0QTRBPQD9ANC/0L/f/l/+eT05PSh7qHuy+nL6Yfrh+v89fz1QARABEENQQ29Eb0RKxUrFScWJxYCEAIQxgTGBEz5TPlP80/z+fD58OHx4fHq9Or0YPlg+UsBSwHpCOkIrQ+tD6QRpBEXFhcWRxpHGuMc4xzaINogzxvPG6IGogbK48rj8NXw1SjgKOD25fblZd1l3TnbOdvL9Mv0cRBxEAEaARqSEZIR8QrxCvoN+g0oDSgNTwRPBBH2EfZH8UfxIfQh9OH64fq/Ar8CxAfEB14IXgjQANAAvPq8+mD3YPeQ85Dzo+yj7MDowOiA7oDuF/kX+dwE3ATmDeYNgBWAFZsXmxd+EX4RHAkcCYoDigMR/hH+BfUF9WLtYu2/77/vsviy+EP9Q/2w/rD+zAPMAwAOAA5/E38T+hb6Ftob2htmImYi3ybfJhYdFh0qAyoDSuFK4TTWNNYv3y/f4+Hj4SXYJdjj2OPYPfU99bARsBHfGt8aNxE3EXYMdgy9EL0QchByEAEEAQTC88LzYvFi8Xv1e/WN+437FgAWAC8ILwhICkgKHQIdAof5h/nA9sD2s/az9mjuaO6/6L/oDusO6yL6Ivr5CPkINBA0EIYRhhHwEPAQXBJcEqEMoQy+Ar4CgvWC9fHw8fDf8t/yJ/Yn9qb3pvfm+eb5aAJoApMLkwtLEksSnROdEzwZPBk5HjkewSPBI54hniEkEiQSCvUK9ejY6NhN2k3a4OTg5M7jzuMI1wjXTuBO4DABMAEmGCYY3hjeGHoLegu7CLsIyQvJCzYKNgqN/I38IvAi8Hfyd/IP/A/8AgQCBDQHNAd5C3kLnwifCPb+9v719vX2HvUe9TLyMvK16bXpyubK5hTvFO8Y/xj/nQydDEcRRxFTElMS0RPRE84SzhKLC4sLyP3I/c/0z/SW85bzofah9nv2e/YF9AX06fjp+MwBzAHlC+ULSBBIEP4V/hULHgse4yLjImwmbCbOH84fIQshC9bo1ujv1O/US95L3iLnIue43bjdz9PP00LpQukNDQ0NkxuTG3sVexUCDAIM9Q31DR0NHQ1PAU8BgPOA8yXuJe4g9iD2cPxw/AYCBgI7CTsJqg6qDiMLIwvU/dT9IPYg9jXyNfKV7ZXt5efl53jpeOnB9cH1wgPCA/YO9g7REtESiBSIFH4TfhO1DLUMXgNeAw/4D/jZ8tnytvK28tj12PW0+LT4Nfk1+SX/Jf91BnUG2w/bD5QUlBTKGMoY4R/hH9Uk1ST1JvUmXRZdFoP5g/l63HrcaNdo18jjyOOa45rjHtoe2i3cLdwQ+xD7ORU5FXMZcxkzDzMPrAisCIQKhArlBOUEhPqE+lDwUPBu827zePp4+vEB8QFhCWEJKA8oDyYOJg74AvgCUfpR+tfy1/K77bvt2OXY5bHlseUk7yTv2v3a/YANgA1UFFQUMhcyF14VXhVdEV0RyQfJB838zfy187XzJvAm8L/yv/LY99j3ifuJ+2P9Y/3mAuYCBAkECcUSxRLEFsQWxxjHGCYbJhuUIpQiHSYdJp8Onw6G7IbsDNcM17Pfs98l6SXpXuBe4DHYMdin5afldwZ3BukX6ReKF4oXRg5GDjIJMgmVBpUGev96/7/3v/eM8Yzx9fP185/6n/puBW4F1w3XDeEN4Q1MB0wHY/9j/3b5dvlq8Wrxbulu6Yflh+W76bvp8PPw84UChQKzD7MPjBWMFV0XXRcMFgwW3Q/dDzEEMQRk+WT5GPMY89Hw0fD+8v7yJPYk9q35rfmN/43/rgauBsUOxQ4kFiQWPhs+G5kdmR0WHxYf3SHdIVcWVxYx9zH30dvR27rZutmB54HnD+gP6KDeoN7Z4tni3fzd/PEV8RXqF+oXFA0UDU0FTQXiBeIFKAIoApz3nPcw8DDw5/Ln8j/8P/weBB4EYgxiDDEPMQ+BCoEKLgEuAYz5jPnT89Pzw+3D7RDq'
      + 'EOo66jrqVvBW8ET7RPulCaUJehF6ESYSJhJiEWIR+xD7EOwK7ArG/8b/SfhJ+Or16vV0+HT4sPmw+ab6pvr4+/j7cAJwAkkJSQniD+IPCxcLF3AbcBsyITIh6iLqIpMekx7sAewBE+AT4NjW2NYT4hPiheeF5yPaI9rb3dvdefh5+H0WfRaUG5Qbgg+CD0EKQQr7CPsIwQTBBEL2QvZz7nPutPC08Lf5t/lLAksCIAogCjYSNhLRDtEOGAQYBB/5H/nG88bzJO8k71jpWOk86DzoE+4T7oX5hfnTBtMGhxCHEBMUExQHEgcSaw9rDz4KPgrlAOUA/Pn8+Tv1O/Vo9mj2yffJ93P8c/yE/4T/uwK7AhEKEQpPDk8OrxWvFdkX2RdpH2kfdyN3I20dbR1YB1gH9uP24yHZIdmo4qji4+vj6x3eHd5I10jXAvEC8SASIBLXHtce9A/0D+QH5Ac9CT0JEwcTB+P54/nk7OTsh+2H7bT0tPRaAFoAfQl9CdoQ2hB3EHcQEwcTB4X9hf0J9gn2k/GT8f7s/uwp6SnpAusC60nzSfNsAmwC7w/vD5AUkBREEUQRLQwtDJ0LnQuOBY4Fdvx2/Lvzu/Nq8mry+/f79/r8+vwMAgwCnQGdASUJJQmVEZURUBdQF7IYshgCHAIcsiWyJRoaGhoh/iH+ud+53//Z/9n75fvlSuhK6N/g3+Co4KjgV/tX+/gT+BMTGRMZzQ3NDVEGUQbbBtsG0gDSAPf19/VD7EPs6O/o7/H28fb+Af4BNA00DRoTGhNzEHMQLAQsBP37/fv89fz1nPGc8QbsBuwH6wfr5+7n7i/2L/b6AfoBswyzDPkR+REwDjAOkwmTCdsH2wdUBVQFgvyC/C72Lvat9633Df4N/n8AfwD6//r/YQJhAh0FHQW7DLsMxBDEEAYXBheBHIEc/yP/Iy8jLyPTB9MHBOkE6RPYE9hw4HDgGeYZ5und6d0F3AXcsu+y7+4Q7hCyHLIcChYKFg0LDQvuB+4HMAUwBZr6mvo67jruiOmI6anxqfHY/dj9twu3C8YRxhHwDvAO3QXdBYP+g/4l+iX6yPHI8SzqLOqZ6ZnpXfBd8Cf2J/aq/qr+9wv3C7kUuRR7EnsS/Ar8ClAHUAc9Bj0Gyv3K/cDzwPNq8mry1PrU+nACcAIjACMAHAMcA20HbQdHDkcOURFREW0UbRSYHpgezSHNIcQhxCG2CbYJvum+6cDZwNkd3x3fl+mX6Xneed642bjZZetl6/sO+w6CIIIgABYAFgMLAwsPCA8I3gfeB+X75fsq7SrtV+dX5xTvFO/U/NT8XAlcCUcRRxFTEFMQWAlYCT4CPgLD/cP9HPYc9u/s7+yA54Dn0+vT6wzzDPMQ/BD8gQeBBxsPGw+/EL8QOw47DskMyQy0B7QHpP+k/4D2gPae857zJvcm9+P+4/7JAskC+QL5AnEIcQj3DfcNYxVjFRUWFRbgHOAcBCMEI1ccVxzpBukGpuSm5P3Y/dgX4BfglemV6RLiEuLn3OfcUfJR8scPxw/vIO8g2xXbFUoJSgknBScFUgNSAy35LfnX6tfq2ejZ6EHxQfF7AHsA8QnxCTIRMhF8EXwRkQmRCUb/Rv8++D74dvR29E3uTe6u6q7qwOzA7Ij2iPZJ/0n/gAiACN0N3Q1EDkQOxwvHC54Ingi3BbcFBP4E/mX5Zfky9zL3bPps+tv+2/6hA6EDtgS2BNYG1gYPDg8OHxMfE9oW2hZrGGsYgCOAI2IhYiErCisKOOg46KvUq9Qc4BzgjeiN6O7i7uK42bjZtu227bIPsg9XH1cfTBpMGgELAQuRBpEGRwJHAk/6T/pg7WDtieeJ577uvu7w/PD80wzTDG8TbxO0ErQSbAhsCMH+wf5O+U75bPNs8zzsPOx+537nSOxI7Nz13PVWAFYAfwl/CYIPgg+dEJ0QlguWC1oHWgcoBSgFOf85/5b4lvgt9S31zvrO+ksASwA/Az8D7QTtBE8FTwWdDJ0MGxEbEacWpxavGa8ZlCCUIL4jviMFDgUO0O7Q7oLYgtgK3grebedt5xXhFeHp2OnYT+dP5yoMKgzhHuEe2xnbGewM7AyzCLMIhQeFB2r8avx27nbuKucq50DtQO08+Tz5dgZ2BpkRmRFfEl8S+gr6CtYB1gE+/D78VvdW9+zs7OzO6M7o/uv+69jz2PNv/W/9DQYNBgEPAQ+VD5UPhA6EDv8J/wl9BX0Frf6t/rL2svaS9pL2Jfkl+RT/FP/b/tv+4APgA0YJRgnDDcMNrROtE/YV9hW3Hbcdoh+iH+4h7iE/ET8REO8Q77PZs9lD2kPaIuci543hjeGl2qXaGuga6LgIuAg9ID0gfxp/GtAM0AydBZ0FWwVbBQj+CP6j76PvVedV5yPuI+7r/Ov8/Af8B2IPYg9xEXER7AzsDLkCuQIs+Sz5n/Of80vuS+5H6kfq1uvW6zLyMvLx/PH8MwczB0cORw7EDsQOYAxgDP4K/gp1BHUEQv5C/r74vvhz+XP5WfxZ/AX/Bf9gAWABMAEwAQoHCgc9Cj0KMw8zD70SvRLGF8YXQh9CH1MgUyBvGG8Y//n/+UzfTN/53PncWedZ53fld+Wl2aXZzOPM468ArwBOGU4ZVxpXGl8OXw4JBwkH6wPrAx7+Hv4d8x3zZOpk6g7tDu0P+g/68QbxBskPyQ/CEcIRLQ4tDhAFEAUv/C/8tPW09dbu1u726fbphuiG6L3vve+D+oP68wTzBP0L/QsTDxMPGhAaEMQNxA2zBrMGVf5V/rP6s/oG+gb6L/ov+vX59fls/2z/5APkAycIJwhDDEMMBw4HDi0ULRTYF9gXsx+zHwEgASBnFGcUY/xj/Pff998r3CvcqOSo5GfmZ+bF28Xb7+Dv4JT+lP71F/UXDh4OHp4RnhEaCRoJ6wXrBef/5//58/nzKeop6pjsmOyL9ov2IgMiA9UL1QuiEKIQgQ2BDX0FfQXq/ur+IPgg+L/wv/Dl6uXqOew57AzyDPIs+Sz56QHpAeQJ5AlID0gPOA84D64LrguaB5oH1wDXAIf7h/v9+P34IPog+jn7Ofto/Gj82wLbAgUIBQg/Dj8OoxCjEJsTmxPVGNUYNR01HRsiGyKmFaYVS/xL/KzhrOEe2x7bXuZe5jTmNOaD3IPcSd5J3tT71PsQFxAXphqmGiYQJhArBysH6QbpBokBiQEn9if2puum6zDtMO2T+JP4TAVMBdsO2w5NEU0REA4QDroFugXk/eT9OfY59qPuo+4w6TDp6+jr6P3u/e5t+G34uQO5A3QLdAsGDwYPsw+zD/4M/gzbCNsI+gL6AuD84Pw3+Df4aPdo9/b69vq5/Ln8/gD+ALoFugUhCiEK5xDnEEcVRxVsGmwaAxwDHBsfGx/UGdQZUABQACXlJeUd2h3amuOa48/nz+eM34zf5ODk4J33nffyE/ITbRptGgwRDBHjCOMIEwUTBcX/xf/R9NH0FOwU7Lvsu+xl9WX1YgJiAqUNpQ0wEzATRRBFEIkJiQnsAuwCQ/pD+lfxV/EE6gTqKekp6QDsAOzg9OD0hACEAEMIQwitC60Ldwx3DP4O/g6tCq0KlASUBL/+v/4R+xH7zfnN+cf6x/qJ/on+CgAKAL8FvwXNCc0JFBAUEC0ULRTAF8AXvxy/HL0evR4OGg4awP7A/vzj/OPv2+/bQuVC5cbmxua53LncxOHE4eT35PexE7ETzhjOGB0PHQ+FCIUIUwhTCD4EPgT49Pj0xuvG63Xude4T+RP5JQElAZEIkQibD5sPBxAHEE8ITwjY/tj+UvhS+GjyaPLQ7NDsu+m76T3uPe6297b3wAPAA4wKjApxDXENBg0GDVUMVQzNCc0J6QDpAA36Dfrn9Of0H/gf+Cf7J/tl/mX+DAEMAd0F3QVcEFwQBhQGFKMYoxiwGbAZdR51Hr0gvSBYF1gX5P/k/0DhQOGF2YXZjuCO4ATjBOMl2yXbJeIl4kf9R/3lFOUUXBpcGg8PDw/gCOAIWgdaBzUDNQOT9JP0Kukq6ebs5uxn92f3DgQOBBQMFAwQEhASsQ+xD54HngcuAS4BGfoZ+tny2fLN6s3qy+fL5w7tDu219rX2egF6ARQIFAiMDIwMjw+PD4cMhwy9CL0I3ALcAm/9b/2F+IX4e/d793/8f/yG/4b/JwMnA5MDkwPZCNkISQ9JD2oTahMiFyIXhBiEGHMhcyH0H/QfnQydDPbs9uys2qza/uL+4h3mHeZd3V3d39jf2FTvVO9+Dn4OoBigGL0SvRL0CPQIjwiPCC8FLwXD98P3GOwY7Pnr+esR9xH3MQExAaEJoQkoECgQPhA+EOgJ6AkHAwcDLv0u/Xv1e/Ux7jHuBekF6YzqjOrG8cbxXv1e/asGqwZ5CXkJLQ4tDoEPgQ9LDUsNKwYrBm39bf3c+dz5x/fH9x/7H/tu/G781QDVAKUHpQd/Cn8Kog+iD5URlRG2FLYUlxaXFvkc+RwLIAsgQwtDCyftJ+3T3NPcgeWB5dHr0ev44PjgD9sP2xztHO3+C/4LjReNF9MQ0xBzCHMILAgsCFUGVQaK+or6Vu1W7SvqK+qN9I303f/d/+AI4AjoDOgMCA4IDkEKQQrxAvECH/4f/gv3C/dB8kHyuey57FvsW+yL8ovy7Prs+gUEBQTxBfEFlwmXCSINIg3+DP4MyQjJCBIAEgCQ+pD6Hvge+M76zvqD/YP9kv6S/gIFAgUTCxMLEA8QDyATIBNqF2oXJxsnG/sc+xxCHUIdQQ5BDo/wj/Bu3W7d+N/433HncedE4kTiFd4V3jrtOu3WCNYIKxcrFxYSFhKbCZsJaQdpB9oF2gUl+yX7AfAB8CHsIeyS8pLyhv2G/eEH4QcwEDAQ8Q/xD5EKkQq5ArkCW/5b/l/5X/n98P3wRepF6qLpouml8qXyfPx8/DIDMgO8BLwEIwcjB4cMhwyLDYsN1gfWByr/Kv90+3T7SPtI+238bfwY/hj+uv66/tkA2QCWB5YHzAzMDJsQmxBpFGkUlBiUGBYeFh5nH2cfqRmpGW3/bf9E40Tj3Nzc3DPkM+Tg5uDmXdxd3OLg4uBY+Fj4UhFSEbQYtBg+Dj4OyQfJBwwFDAXOAc4BOvc693TudO5Y8Fjwbvlu+TgFOAVDDEMM7Q/tD5sNmw0ZCBkI3ADcAB76HvoY9Bj0Eu0S7STqJOoc6xzr2/Pb81z/XP+JB4kHZQplCsgKyApVD1UPww7DDnYGdgbq/Or8kvmS+dL60vrl+eX5zfrN+m79bv3pA+kDFQwVDK4RrhFYFlgWKBkoGYQdhB0rHysfiRmJGXgHeAcs7CzsTd5N3nzhfOFN5k3mWOFY4WHgYeDO8c7xAwgDCJkTmRM3EDcQAQoBCtAG0AajAaMB8fjx+EDwQPC98L3wk/eT99b/1v85CDkISw9LD7wSvBKBDYENrAOsA6v7q/t79nv2yvDK8DnpOelC50LnyO3I7c/4z/jHAscCOgg6CCQMJAxzDXMNJQ0lDQIJAgmHAYcBM/0z/QP7A/u8+7z7ufu5+0//T//dA90DHgceB7sMuwxUEFQQFxYXFgIYAhioHKgc/h7+HhoUGhQD/gP+UORQ5FjhWOGC54Lnf+Z/5nXfdd+A4oDi2PnY+eIL4gugEKAQHAocClcGVwbPB88HOwI7Am/2b/ZZ71nvAfUB9dr92v3JA8kDJAkkCSIQIhAiDyIPLQgtCEwBTAF7/Hv8Q/hD+Pnt+e2i56LnMOgw6Njw2PBQ+1D7OwE7AZcHlwfTDNMM2A7YDtEN0Q3/CP8IQwJDAhH8Efwj+CP4xvrG+rD7sPv5//n/UAVQBTYKNgpZEVkR8hHyEYEWgRaHF4cXAR0BHSweLB61DrUOVPhU+PTg9OBK4UrhL+Uv5ULjQuNY4VjhcOhw6Bn/Gf8iDCIMUxFTEf0N/Q0GCAYIogOiA1X5VfmB8YHxnPCc8GL2YvZp/mn+9QT1BLkOuQ5UE1QT+wv7CywHLAf5A/kDaP9o/3jyePL55fnl1+bX5l7rXusF9QX1xfvF+1EBUQH5B/kHjg2ODSARIBE4DjgOYQdhB8/+z/7r+Ov4u/e797T8tPz7/fv9AgECAT4GPgZVDVUNNxU3FQ8TDxMCEgISjxCPELUYtRjzHfMdPxE/EZL6kvog5SDltua25rTrtOs45zjnhd2F3dzh3OGT+ZP5UwxTDH8SfxIqCyoLeQV5BUYDRgO0/rT+APcA9wfxB/EK9Qr1rPus+yoDKgMFCwULsQ6xDkwOTA4JDAkMhAeEB/r9+v0o8SjxCuwK7GfqZ+pd6F3owezB7FP3U/deBF4ExgjGCB4KHgqXDZcNCRAJEBkNGQ08ATwBq/er92r4avgo/ij+zf/N/xL/Ev9lAWUBRwtHC8cSxxKyFLIUXRNdE6MToxP3GvcaGRkZGa0OrQ5O+k76gOqA6hbqFupY61jrhuaG5kXbRdvP5M/klv2W/TwOPA5YDlgOXgdeBwAIAAigB6AH6f/p/2vya/LX7dftX/Nf81/7X/v9AP0AggiCCPEQ8RCDEYMRDA4MDq0FrQXe/d79nPOc8z7sPuxU6VTpHegd6E3vTe/z+PP4UANQA7wHvAe7CbsJYw1jDQUPBQ81CzULlwCXAB/4H/j2+Pb4PP08/V/9X/3a/dr9awBrANAJ0AmEEYQRJBUkFUwWTBb6FfoVxhvGG+4Z7hm+Eb4Rc/9z/0/sT+zH6cfpjO2M7e/r7+uJ3oneAuAC4Kb2pvYMCQwJtAu0C1YEVgRZBFkEPgg+CEAEQATY+Nj4BfAF8MzxzPEN+Q35GQAZAIUHhQfiDeINXw9fD/gN+A2LCosKvAK8Arn3ufcp7SntMOkw6R7oHuiZ6ZnpXvJe8sH9wf3xCPEIxgrGCnkKeQpgDmAOHA4cDnwHfAds+mz61fbV9ln5Wfk7+zv72v7a/tIA0gABBwEHVw1XDa4SrhIQFRAVGhUaFWMZYxkaHBocfRh9GN8K3won9if2Pes963HscezO687rLeMt40reSt627LbsvP+8/wcIBwhxBnEGIgQiBHAHcAfFBMUEEvwS/Lfzt/PT8dPxlfWV9Wj7aPsYAxgDjgqOCp8Pnw+fEJ8QBw8HD/0G/Qb5/fn9u/O780XsRewP6Q/pXuZe5ontie1F+EX4CwULBcwJzAmyB7IH8wvzC40NjQ0HCgcK8v/y/9D30PeV95X3V/lX+bn/uf8DBAMEtQO1AzgJOAk6DzoPjRONE1kTWRPAEsASABoAGtoc2hwgGSAZrwWvBcbwxvCx7LHsIu4i7rjruOss4CzgZuBm4L7uvu5Q/lD+dgZ2BskGyQb4B/gHVQZVBhICEgKs+qz6nfWd9ZPyk/IA9AD0WPpY+kwDTANoDWgN7w/vDyoOKg7UCNQILAUsBVv/W/9D9kP2qO2o7a/mr+Z06HToZ/Bn8E38TfxMAUwBYAJgAgQHBAcEDgQO6xDrEM4Izgi2/7b/BPoE+ij7KPvV/tX+gf6B/mT8ZPwfAB8AxwrHCkQSRBIHEwcTNhI2Ei4YLhhjH2MffiB+IGcRZxGb+pv6W+9b78DtwO2Q7pDuQeVB5dre2t6o5ajl/fT99CkFKQVgCGAI4wfjB4sFiwX5AvkCbf9t/0L3QvdL8kvy0+/T76L0ovQX/hf+awhrCGsPaw/KDsoOoAygDJsImwizBLMEKf0p/SLzIvMH6wfrx+fH5ybuJu6h9qH2vP28/UMAQwALAwsDCQsJC4EPgQ8vDC8MTwNPA4H8gfzS+9L7A/4D/iv/K/8D/gP+S/5L/hAHEAeZD5kP/BL8Ep0TnRPkEuQSqhiqGEcdRx2HHIccYQ5hDqX5pfnn7ufueOt467nrueuV5JXkIOAg4GLnYufm9ub23gTeBLgIuAjcB9wHnAOcAzoBOgH0/fT9FPoU+tzz3POC8ILwefV59bj/uP+2C7YLUw5TDh0NHQ3ACMAIEAYQBhQCFAIC+gL67PLs8hPrE+uk6qTqz+3P7TL3MveI/oj+PQE9AbIFsgVACUAJmw6bDpgMmAyWBpYGiP6I/vz5/Pl4/Hj8mfyZ/Cb9Jv35//n/LAYsBsYOxg49FT0VSBhIGKkYqRjHGccZRx1HHaQXpBeACIAIVPdU9zfsN+yJ64nru+i76MTkxORh42HjWuta64H6gfr8BPwESQhJCMYDxgNJAEkA7//v/4X+hf7J+Mn4UfNR8zrz'
      + 'OvN4+nj6+AP4A98J3wnGDMYMcApwChEJEQluBW4FEQERAQL7Avsg8iDyMuwy7ATpBOkc8Bzwq/ir+Dr+Ov5YAVgBIQUhBckLyQvLDcsNxQvFC7wDvAOW/Zb9Pvw+/ID8gPxP/U/9+f35/eUB5QG0B7QH6w/rD9kW2RaqGKoY+hj6GD0aPRq9Gb0ZfxN/ExoFGgWs9qz2yu7K7qjrqOvr5+vnOeI54rPls+WV75XvyvrK+oIBggE5AjkC/gL+Ar8BvwHhAOEAmPyY/Ij4iPiQ9pD2zfXN9db61vo4AjgCjgmOCRcLFwvtCe0J4wjjCOgG6AYIBAgEs/yz/FbzVvPP68/rCuwK7KXxpfHB9sH2cftx+9f/1/+gBaAF5QrlCqYNpg0LCwsLUQRRBNP/0//m/eb9K/4r/hP+E/4G/gb+vwC/ADsHOwdEEEQQVRVVFb4Xvhd9GX0ZyhvKGxwbHBsxETER2AHYAXj0ePTC7sLuKuoq6sjkyOQc4xzjbuhu6PPz8/N3/nf+mQSZBHgEeARCA0IDLQEtAbD9sP1Y+Vj5cvRy9ITyhPL58/nz//r/+uEC4QIPCQ8JQgtCC0sKSwpZCVkJQQhBCDoFOgWx/LH8ffN984bthu1D70PvufO582/3b/eX+pf6t/23/Y8FjwU2CzYLVw1XDTUINQgmAiYCzgDOANz+3P4V/hX+Yvti++r86vx8AnwCwwnDCc8RzxHMFcwVRhlGGTwbPBvFG8Ub+hf6F6gMqAxG/0b/PPU89R/vH+/a6drpY+Vj5ZrlmuXp6+nrzPXM9bj+uP7rAusCzQPNA9AC0AJjAGMAb/1v/bn6ufrY9tj25/Ln8pDzkPOm+ab58gHyAWMGYwYBCAEIBQkFCVAKUAoUCxQLMwYzBp39nf1Y9Fj0mO+Y76/wr/A/8z/z1PbU9rD5sPlR/lH+jwWPBbQKtArgC+ALsgiyCCIFIgWUApQCsP+w/1X+Vf5A/UD9K/4r/uoB6gGTB5MH1w7XDtoT2hPpFukW7BjsGOsZ6xn4FvgW4g3iDZ4CngL49/j3uu+67yjqKOoS5xLnH+cf5xLsEuxA9UD1bf5t/lMEUwShBaEF2QPZA5UBlQFO/07/fPp8+ufz5/OG8IbwhPKE8pb3lvc9/T39YQJhAp0GnQYDCgMKNAw0DK8Lrwv6BvoGbv9u/3P3c/dw8nDy7vDu8DbyNvKz9LP0pvem9579nv3OA84D2QjZCO8J7wn1B/UHzAXMBcgCyALwAfABK/8r/1n9Wf3A/sD+FAIUAvsH+weQC5ALRhBGEHEUcRRAGEAYVhpWGl4VXhUoDigOgwSDBAb8Bvzi9OL0ae5p7pLqkuqi6KLosO2w7cX1xfXO/M78lwCXAHsBewEmAyYDlgOWA3QCdAIR/RH9DfcN9zP0M/TU9NT0dvh2+Ej7SPtJ/kn+HQEdAW4FbgX3CPcI0wjTCLwFvAVVAFUAGfsZ+9r12vU28zbzxPLE8nT0dPQK9wr30vrS+kwBTAHFBsUGxwnHCV8HXwd2BXYFTQVNBfMD8wN1AXUBXv1e/bD9sP28/7z/BwQHBL0IvQilC6ULSxBLEKkTqRM7FjsWrxSvFLkPuQ/yCPIIoQChABb6Fvqu867zt++37yTvJO/78fvxVPZU9hL7EvtdAF0ABQMFA18DXwO4AbgBZwBnANn92f1B+UH5fvV+9Sf0J/Qj9yP32vna+Tb8Nvxm/2b/hgOGA3YHdgcRBxEH9wT3BIMBgwHb/dv9w/nD+YH1gfUG9Ab0BPQE9H/2f/Z9+X35Vf1V/dIB0gHABMAErgauBjcGNwZcBVwFxgPGA/EB8QGWAJYA6v7q/vb/9v/nAucCSQZJBv8I/wiUC5QLxQ/FD10TXRN4FHgUWRFZEfEK8QpaBFoE4f3h/bz3vPfz8vPy6vDq8HHycfL69vr2HP0c/eAB4AEuBC4EqwSrBEEEQQT3AvcCsf+x/zb7Nvu/9r/2VfVV9Wj2aPYy+DL4y/rL+s78zvy3/7f/tQG1AQQDBANcA1wDDQENAWf+Z/4x+jH6W/db92D2YPYx9jH2//b/9mr3aveN+o361/7X/lUCVQJBBEEEBQQFBLoDugNbA1sDagJqAr4AvgAZ/xn/HP8c/9QA1AAgAyADbAZsBnkJeQlDDEMM5w7nDl0QXRCPEI8QnQ2dDRcJFwltA20DE/4T/kz6TPp993335/bn9vz3/PcK/Ar8ngCeAO4D7gMdBR0FiASIBHIEcgTjAuMC8v/y/3P7c/uf+J/4afhp+J74nvgO+Q75k/mT+Tr8Ovxp/2n/TgFOAW4BbgHiAOIAr/+v/yf9J/3j+eP5JPck90H2Qfa09bT1SfZJ9t/23/YL+Qv5zPzM/Lr/uv8bAhsCOgI6AvoC+gL5AvkCGQIZAtkA2QC4/rj+9f71/hIAEgDSAdIBPQM9A44FjgVPCU8J/gv+C7YNtg2bDpsOaQ5pDskLyQveBt4GLAEsAar9qv0S/BL8WftZ+zH7Mfv5/Pn8twG3AWUFZQVzB3MH8QbxBvYF9gUGBQYFdQJ1AmD/YP/n+uf6c/hz+KX3pfcf+B/4q/mr+Qn7CfvY/dj9DwAPALgBuAGyAbIBDAAMANv92/2f+p/6sfex90X1RfUf9B/07/Pv85T0lPRc9lz2Jfkl+Yf8h/wc/xz/kwCTADoBOgF+AX4B+gD6AML/wv+p/qn+uf25/RT9FP0S/RL99f31/VUAVQC0A7QDIQchB1kKWQrWDNYM8A7wDkwPTA9PDU8N5wnnCVQFVAWtAa0B7P7s/n/9f/0O/g7+qf+p/1gDWAMlByUH0gnSCfkK+Qp5CXkJlweXB3YEdgRRAFEAhPyE/Br5Gvmf+J/4SvlK+en66fp+/X79P/8//4cBhwEAAgACNwE3Aej/6P/8/Pz8Gvoa+jj2OPYq8yrz2fHZ8WDxYPHz8vPyFPUU9RP4E/it+637+P34/ZH/kf9Q/1D/XP5c/vf99/1C/EL8Zvpm+o74jvjY+Nj4W/tb+xv9G/2c/5z/CAIIAr4FvgWrCasJWwtbC44Mjgx/DH8MeAx4DDkKOQpLBksG9AP0A5wCnALDAsMCowKjAsIDwgMQBhAGSAhICFAKUApQClAKzAnMCZUIlQiqBqoGrgOuAxkAGQBS/lL+bP1s/Vv9W/3N/c39zv7O/qoAqgAPAg8CfwJ/AhwBHAHE/sT+qfyp/Jv5m/kH9gf2UPNQ82XyZfIp8ynzCvQK9IP1g/WI94j3s/mz+Z37nfui+6L75Prk+sr5yvmA+ID4a/dr9xb2FvYg9iD2WfdZ97P5s/mj/KP8/v7+/swBzAFHBEcEoQahBnwIfAgFCQUJFwkXCd8I3whHCUcJFwkXCfcH9wcTBxMHYAZgBjwGPAZJBkkGjQaNBhgHGAcUCBQIRwlHCbIJsgk/CT8JlwiXCHsHewezBbMF9wP3A1oCWgJFAUUBSwBLAAMAAwBsAGwAkQCRAL8AvwAaABoAfP98/43+jf4R/RH98Prw+v/3//d29nb2zvXO9Yb1hvXy9PL0d/R39Eb1RvWv9q/25ffl97H3sfcP9w/33fbd9uD24PaB9oH2FfYV9pT2lPb79/v34Png+UL7QvtS/VL93P/c/+gB6AEdAx0DBgQGBDgGOAbQB9AHnAicCMoIygj2CPYI8gnyCQMKAwp4CXgJ3QfdB8YGxgakBqQGYgZiBkIHQgdaCFoInQmdCREKEQpECkQKZQplChMJEwk/Bz8HyQTJBBwDHAMKAgoCTgFOAdUA1QBBAEEApwCnACABIAFJAUkBMQAxAK7+rv5o/Wj9nvue+7z5vPnN9833I/Yj9on0ifS187XzcvNy88vzy/O59Ln0bvVu9Zj1mPXL9cv1BfcF94j3iPdG90b35vbm9qf3p/dm+Wb5bvpu+g/7D/tv+2/7D/0P/VD/UP8mASYBYgJiAoQDhANmBWYFDwcPBzAIMAjmCOYI0gnSCVIKUgoiCiIKHgkeCewH7AcVBxUHOgY6BjQGNAZdBl0GiweLBzYJNglGCkYKcgpyCskJyQmDCYMJUghSCHUGdQZ9BH0ExALEArsBuwG/AL8Awf/B/yb/Jv9z/3P/AQABAAkACQAs/yz/NP40/g/9D/0v+y/7gfiB+L/1v/VP9E/0L/Mv88fyx/IB8wHzdvN289r02vRi9mL2+ff59674rvj0+PT4Hvke+ZX4lfi9+L345Pjk+Bb5FvmE+YT5TvpO+lX8VfwZ/hn++//7/94B3gHLA8sDIgYiBnEHcQchCCEI4AfgBzQINAhoCWgJgAmACbIIsgggByAHcwZzBpYGlgakBqQG2QbZBk0HTQfqCOoIvgq+CnsLewv6CvoKfwl/CeMH4wfpBekFZgNmA34BfgFAAEAApP+k/77/vv9GAEYAXgFeAe8B7wGWAZYBlACUABP/E/+X/Zf9WPtY+7D4sPhW9lb2fPR89BD0EPSx87HzqPOo89X01fTz9fP1E/cT92b3Zvfi9+L31PfU9+b25vbH9sf2VvZW9kP3Q/fN+M34Gvoa+oH7gfup/Kn8wf7B/uT/5P+SAJIArgGuAekC6QJ6BHoEqwWrBfUG9QZyCHII9gn2CWALYAumC6YLugq6CuIJ4gmWCJYILQctByEGIQbKBcoFwwbDBqwHrAfACMAIYAlgCaIJogm6CboJpgimCPYG9gaDBIMEMwIzAscAxwCQ/5D/0v7S/v/+//6g/6D/mACYAPcA9wCMAIwAcv9y/1H9Uf1T+1P7wfjB+If2h/b+9P70wvPC86HzofOc85zzyfTJ9Eb2Rvbs9uz2hPeE9wf4B/iM+Iz4Ifgh+Cf3J/dq9mr2RfZF9k33Tfen+Kf4nPmc+TP7M/uc/Zz93v/e/4kBiQHfAt8CiASIBOIF4gWQBpAG/Qb9BnoHegduCG4IfAl8CeEJ4QmDCYMJ5AjkCG8IbwjyB/IHLgcuBzEHMQfAB8AHcQhxCDAJMAl8CXwJsQmxCfsI+wjYB9gHWwZbBoQEhATsAuwCJwEnAdH/0f/H/sf+Lf8t/2AAYADcANwA7ADsAGEAYQDj/+P/kf6R/rb8tvxn+mf64/fj96r2qvaM9Yz1w/TD9FP0U/Sh9KH0AvYC9rT2tPYr9yv3TPdM93j3ePfX99f3ifeJ95z3nPe897z3cPhw+ML5wvl8+nz6Xvte+478jvxY/lj+KAAoAGkBaQHUAtQCIgQiBHYFdgXkBuQG/Af8B64IrggmCSYJfgl+CT8JPwk+CD4IbwdvB98G3wYsBiwGBAYEBoUGhQZmB2YHLgguCLUItQiyCLIIJAgkCGYHZgf9Bf0FLgQuBGQCZAKWAZYBSwFLAcwAzAC7ALsAzQDNAGYBZgGHAYcBJAEkAXMAcwDa/tr+qP2o/ez77PvC+cL5/ff991X2VfaN9Y318/Tz9CD1IPUD9gP2WPZY9hv3G/el96X3BvgG+EX4Rfit9633z/fP9xT4FPiG+Ib4Ofk5+YX5hfnL+sv6hfyF/Gb+Zv7/////1gDWAA0CDQJVA1UDQwRDBEsFSwUxBjEGaQdpB8wIzAhgCWAJcAlwCS4ILgj0BvQGawZrBnEFcQUABQAFqwSrBF8FXwXrBusGVghWCJsJmwloCWgJ0AjQCA8IDwhoBmgGbwRvBHECcQJQAVABBAEEAdMA0wD4APgANQE1AU8BTwFvAW8BRAFEAaYApgCZ/5n/6P3o/dz73Pub+Zv5nvee92H2Yfan9Kf0s/Oz8wD0APSR9JH0m/Wb9R32HfZa91r3ifiJ+DH5Mfn7+fv5S/lL+f/4//gL+Qv5CfkJ+Yv5i/nL+cv5SvtK++387fyN/o3+8QDxAJMCkwI3BDcEKAUoBYcFhwUWBhYGJQYlBsQGxAZJB0kHlgeWBxsIGwgXCBcI5wfnB0QHRAePBo8GowajBpcGlwbmBuYGUgdSB0EHQQdrB2sHRAdEBzUHNQdKBkoGDgUOBWIEYgSNA40DRQNFA7YCtgIpAikCVAFUAZUAlQBKAEoAov+i/8f+x/6A/YD9ffx9/Gr7avtC+kL64fjh+HL3cvdd9l327/Xv9fP18/Wz9bP1DfYN9nv2e/YR9xH3Xfdd9wP4A/jK+Mr4WPhY+Er4Svhg+GD4Nvk2+SX6Jfqw+rD66vvq+z39Pf1Y/1j/5QDlAIgBiAHIAsgC8gPyA+AE4AQkBSQFVwVXBb0GvQbbB9sHgwiDCFwIXAirB6sHhAeEB9EG0QYiBiIGmAWYBbEFsQXYBtgGywfLB0kISQh7CHsITghOCIMHgwdQBlAG8QTxBBoEGgTzAvMCKAIoAjQCNALhAeEBQQJBArIBsgEEAQQBYwBjACb/Jv/U/tT+bf1t/UX8Rfzk+uT6FvkW+bT4tPjO9873Wvda93L2cvZR9VH1h/WH9Ub1RvV69Xr1wfXB9Xz2fPYU+BT40PjQ+M/5z/ly+nL6pvqm+gv7C/sw+zD7hvuG++f75/v+/P78lv6W/gYABgA+AT4BiwKLApADkAONBI0E5AXkBaMGowZ+B34HCwgLCE0ITQjUB9QHlAaUBuQF5AUhBSEF3gTeBEMFQwXxBfEFJAckB3kIeQh2CXYJ/gn+CWwJbAmWCJYIYwdjB1gFWAXlA+UDNgI2AjIBMgGGAIYAmgCaAAICAgJQAlACSwJLAowBjAFxAHEASv9K/xP9E/3f+t/6FPkU+ff39/eN9433jvaO9hf2F/aP9o/20vbS9lL3UvcB9wH3K/cr90j3SPci9yL36ffp9zX4NfgA+QD5a/lr+c75zvlk+mT6s/qz+pv7m/uL/Iv8wv3C/Vv/W/+gAKAAWwFbAeEB4QGDAoMC0wPTA3wEfAQIBQgFqwWrBXsGewbVB9UH0gfSB2cHZwd3BncGXgZeBpsGmwY5BjkGsgayBnMHcwe6CLoIIAkgCRQJFAkFCQUJVghWCBsHGwdfBV8FDgQOBFEDUQO7ArsCHAIcAqUBpQF0AXQBxgHGAZgBmAHuAO4AEwATAFz/XP9z/nP+yPzI/A77DvtX+Vf5TfhN+Ez3TPdr9mv2XvVe9V/1X/VV9lX2k/aT9rP2s/aH9of26Pfo9/j4+Ph4+Xj5mPmY+bb4tvjk+OT43Pjc+Kr5qvl1+nX6BvsG+5X8lfz2/fb99f/1/3YBdgE6AjoCGgMaA30DfQM6BDoE4wTjBBEFEQXVBdUFSgZKBuoG6gYWBxYHsQaxBrUGtQYjBiMGTQZNBpIGkgbjBuMG8wfzB7sIuwj6CPoIawhrCDUINQhICEgIRwdHB6UFpQWTBJMEIgQiBAgECAQ6AzoDfAJ8AokCiQJdAl0C1gHWAXIAcgCt/63/Jf8l/+797v0N/A383/nf+fb49vgy+DL4K/cr98v1y/Xs9Oz0y/TL9Ob05vRd9V31qfWp9af2p/by9/L3EfkR+Xv5e/mI+Yj5BvoG+hb6FvoD+gP6VvpW+h77HvsQ/BD8yvzK/PT99P2f/5//HQEdAWICYgLAAsACGgMaA6ADoAOtA60DzgPOAwIEAgQsBSwFSQZJBugG6AYpBykHvwa/Bp8GnwabBpsGwwbDBvYG9gZAB0AHDAgMCNkI2QjuCO4IpAikCCsIKwi0B7QH6gbqBuoF6gWHBYcF0wTTBD0EPQSJA4kDBQMFA7UCtQKWAZYBXgBeAPT+9P4t/i3+Of05/ZL7kvtx+nH6tvm2+Sf5J/kI+Aj4+vb69pr2mvY89jz2E/YT9vH18fUk9iT26/br9oz3jPc7+Dv4r/iv+Ef5R/nW+db52/nb+d353fm3+bf5NPo0+gL7AvvB+8H7zfzN/Pf99/1y/3L/uAC4AJMBkwEoAigClAKUAkcDRwPBA8ED7wPvA5oEmgRuBW4FOQY5BqAGoAa2BrYGyAbIBqMGowbbBtsGDwcPB0IHQgcUCBQICAkICYMJgwkBCQEJAwgDCIEHgQfFBsUG5QXlBckEyQTZA9kD1wPXA5MDkwNqA2oD3wLfAoQChAJdAl0CfQF9AYwAjAAv/y//Av4C/of8h/wK+wr7CvoK+g35Dfn29/b3I/cj9772vvZU9lT2VvZW9qL2ovYc9xz3Ivci94b3hvcp+Cn4gfiB+Of45/jo+Oj4QvlC+cb5xvmB+oH61vrW+gv7C/v3+/f7Z/1n/ev+6/7w//D/yADIAIoBigFfAl8CwwLDAtYC1gL/Av8CtwO3A98E3wSMBYwFdwV3BRUFFQU5BTkFewV7BVcF'
      + 'VwX/BP8EUAVQBQgGCAYyBzIHbghuCOMI4wjOCM4IhAiECIoIigisB6wHbAZsBnEFcQW5BLkErASsBFIEUgQUBBQE0gPSA4QDhAMbAxsDFgIWAkcBRwHr/+v/PP48/r38vfw6+zr7kvqS+pL5kvlv+G/4d/d39wD3APc29zb3wvbC9tr22vb69vr2Kvcq99333feA+ID4CvkK+Q75Dvmy+bL5nfqd+rf6t/qT+pP6pfql+ib7Jvvg++D7evx6/E79Tv3p/en92f7Z/v////9/AH8AwQDBANIA0gCCAYIBNwI3AioDKgMgBCAEogSiBA4FDgU4BTgFaQVpBQgFCAXQBNAERQVFBU4GTgZBB0EHOgg6CB8JHwlNCU0JMAkwCSoJKgn5CPkIvwe/B+AG4Aa+Bb4FqASoBDUENQQDBAME8wPzAz0DPQNtA20DJgMmA0ECQQI+AT4Bxv/G/4X+hf7e/N78m/ub+7/6v/qe+Z75zvjO+DL4MvgA+AD4Q/hD+Av4C/gh+CH4MPgw+JP4k/gx+TH5y/jL+LL4svi/+L/4K/kr+XT5dPke+R75Zvlm+cL5wvmP+o/60/vT+3D8cPwj/SP9sv2y/Ub+Rv7g/uD+Av8C/6T/pP/2//b/iACIAHYBdgFCAkICXQNdA1MEUwRFBUUFAwYDBhcGFwbWBdYFXgVeBbMEswQiBSIF3QXdBUEHQQd3CHcIwgjCCPAI8Ah/CH8IFQkVCYMIgwhVB1UHiAaIBr8FvwWsBawF7gTuBLMEswRNBE0EkwOTAx8DHwNsAmwCzAHMAeEA4QCp/6n/if6J/pf8l/wP+w/7P/o/+kD5QPnE+MT40PfQ97f3t/ep96n3C/gL+Kb4pvj99/33fPh8+Af5B/k2+Tb56/jr+Pv4+/iz+bP5hvmG+Zb5lvk7+jv6vvq++mX7ZfsK/Ar8sfyx/I/9j/3f/d/9V/5X/nv+e/7b/tv+7v/u/1AAUAB5AHkA+wD7AHgCeAIdBB0EjwSPBMgEyAQBBQEFBQUFBXkFeQXxBPEE8QTxBHUFdQUNBg0GTwdPB6oHqgelCKUI6AjoCO8I7wixCLEIyAfIB58HnweIBogGkAWQBegE6AQ9BD0E3wPfA4ADgAMsAywDhAKEApQBlAFXAVcB0ADQAOf/5/+s/qz+Tf1N/aT8pPxK+0r7b/pv+oD5gPn5+Pn4ofih+Gf4Z/jv+O/4jfiN+Kv4q/jV+NX4j/mP+dv52/nF+cX5kvmS+QD5APlQ+VD5rvmu+QH6Afq7+bv5a/pr+kP7Q/sc/Bz83/zf/Ff9V/37/fv91f3V/Zz+nP4w/zD/rP+s/zoAOgC4ALgAtwG3AcICwgJGBEYEDwUPBaYEpgTrBOsEngWeBRYFFgVdBF0EMwQzBMIFwgW7BrsGswazBngHeAfzB/MHIgkiCegI6AhKCEoI4QfhB/UG9Qa8BrwGVwVXBc4EzgT2BPYEXgReBLADsAMEAwQDcQNxAwwDDAPTAdMB/gD+ANL/0v+j/qP+Q/1D/fP78/u2+rb63Pnc+Xz5fPn6+Pr4bfht+Dv4O/hv+G/4kPiQ+Pv4+/hR+VH50PnQ+Rr6Gvrs+ez5yPnI+YT5hPmS+ZL5vvm++fn5+fnm+eb5F/oX+sj6yPqM+4z7LPws/Oj86Pyy/bL9Qf5B/s/+z/6l/qX+nf6d/tv+2/7T/9P/tgC2AKsBqwE+Az4DRwRHBAMFAwWyBLIEyQTJBIUEhQSpBKkE0QXRBXYGdgZKB0oHyAfIB8EIwQhaCVoJnQmdCa4JrgngCOAIOAg4CMQHxAetBq0GggWCBagEqAQDBAME8wPzA3QDdANaA1oDTQJNAnQBdAGbAZsB7gDuABkAGQBj/mP+1f3V/T/9P/3++/77PPs8+zj6OPqO+Y751fjV+Jz4nPjc+Nz44/jj+Ab5BvmY+Zj54Png+XP6c/ps+mz6iPmI+ez47Piz+LP4E/kT+UT4RPh6+Hr4mPmY+Tb6Nvr3+vf6jPuM+9j82PyX/Zf9b/5v/tH+0f6d/p3+Nv82/zUANQDdAN0AsgCyAKUBpQEyAzIDNAQ0BDoEOgRMBEwExgTGBOkE6QR8BXwFegV6BQYGBgbDBsMGngeeBywILAi2B7YHXAhcCIkIiQhyCHII7gfuB1UHVQcNBw0HuAW4BRgFGAWKBIoE/gP+A+4D7gOcA5wDRwNHA78CvwJfAl8CSAJIAiUBJQG3/7f/gP6A/rT8tPyK+4r7VfpV+rL5svne+N74/ff999v42/g2+Tb58/nz+U/6T/o3+jf6qfqp+nf6d/qf+p/6CfoJ+iL5Ivno+Oj4mfiZ+Jf4l/jM+Mz4p/mn+Q37Dfue+577G/wb/FD9UP1T/lP+/f79/oL+gv7K/cr9+v36/Tb+Nv7U/tT+CP8I/7b/tv/PAc8BfwN/A7oEugQOBQ4FAQUBBSsFKwXMBMwEBQUFBf4E/gS2BLYEbwVvBfIF8gXhBuEGowejBzIIMggSCRIJjQiNCFgIWAgDCAMIPAc8B4wGjAaGBYYFZQVlBbQEtATkA+QDMwMzA3QCdAI+Aj4CWQFZAU4ATgCW/5b/8f7x/h7+Hv4p/Sn9YPxg/Lz7vPtf+1/77Prs+i76LvrK+cr5a/lr+UL5QvlQ+VD58vny+dP60/rI+sj6ufq5+iT6JPp1+nX6ePp4+tb51vmM+Yz5Lfkt+Ub6Rvq5+rn6Zvtm++L74vu9/L38pv2m/U39Tf2C/YL9X/1f/RL+Ev7k/eT9KP4o/vT+9P7e/97/2QHZAUMDQwMfBR8FFAUUBTEFMQXIBcgFiwWLBTgFOAVOBE4EwQTBBNgE2ARaBVoFtAa0BhoHGgdXB1cHcgdyB/IH8gcSCBIIqQepB+sG6wZ9BX0F0wTTBJYElgRIBEgE3APcAw4DDgNgAmACzQHNAXEBcQG1ALUAsf+x/5D+kP5L/Uv9Y/xj/GP7Y/t6+nr6OPo4+rT5tPke+R758Pjw+Hb5dvlf+l/6lPmU+aP5o/mc+pz6tfu1+1z8XPyg+6D7cfxx/Dz8PPyn/Kf86vzq/Ab8Bvy+/L78Zvxm/Of85/y3/Lf82vza/H79fv1H/Ef8L/0v/Zv+m/5jAGMAIgEiAQMAAwDSANIAtQG1AV4DXgN7BHsEyQTJBFwGXAbyBfIF+gX6BQMGAwYrBisGBAYEBq8DrwMgAyADTANMA/AE8AR2BXYFVQRVBCMEIwR2BHYErgWuBUoFSgWlBKUEgQOBAwwCDAJAAUABUQFRATUBNQE4/zj/YP1g/W38bfz//P/87/zv/Dz8PPx4+3j73frd+lf7V/uB+4H7wPvA+z/7P/vn+uf6yfrJ+l36XfpX+1f7FfwV/L77vvuB+4H7dPx0/Pj++P5ZAFkATQBNAOb/5v92/3b/zf/N//D/8P/+//7/C/8L/xr+Gv5y/nL+b/9v/9UA1QCVAZUBmQGZARABEAGmAaYBjQKNAsQCxAIEAgQCoQGhAcQCxALnA+cD7gXuBWQHZAcdBx0HqwSrBCEDIQOEBIQEiASIBIgBiAGN/Y39Ev0S/R7/Hv+2ALYAOwE7AeAA4ABqAWoBaAJoAioDKgNYAlgCJAEkATEAMQAy/jL+uv26/ZL+kv4a/xr/uP24/a77rvtJ/En8c/1z/U/+T/6U/pT+9v32/Y/8j/yI+4j7zfzN/Bv9G/2E+4T7vvm++S/5L/ls+mz6mvua+wT8BPwE/AT8ePx4/DD+MP62ALYAuwG7AQQBBAEEAAQAg/+D/2oAagBFAUUBKwErASMAIwCr/6v/HwEfARQCFALQAtACLAMsA9kC2QISBBIE8QTxBGMFYwVZBVkFnwSfBGEGYQYQCRAJIwsjC9oJ2gm1BbUF/wT/BNsF2wXRBNEEfP98/8r6yvpg+2D7DPwM/BX9Ff1Q/VD9y/3L/R//H//5//n/ogGiAX8BfwH2APYAjv6O/kz7TPvv+e/56Pro+iH8Ifw8+jz6jfmN+Ub6Rvp3/Hf8OP44/vb+9v72/vb++vz6/Mz9zP0t/y3/pf6l/rb7tvv4+fj5Hfsd+7v6u/pc+1z72vza/JL9kv3h/eH9Kf8p/4QBhAFYAlgCTQJNAngBeAFGAEYASABIAGQAZAB9/33/IP4g/nr+ev7HAMcAWgJaAj0DPQOWBJYETQZNBkYHRgf/CP8IowujC8IMwgzaDtoORRBFEFwOXA4YChgKQQdBB2oHagcfAx8DgPuA+4v2i/a59rn24/jj+Ef4R/ix+LH4mvma+UP7Q/s0/jT+Q/9D/9v+2/7n/ef9SP1I/QH7Afve+N74cPlw+cX5xfmT+JP48fjx+Ef8R/zk/uT+OQA5AHIBcgExAjEC7QHtAdAB0AHiAeIBvP+8/8/8z/xH+0f7UfpR+h35Hfm7+bv5UfxR/DX9Nf1F/UX9JQAlAN8C3wK+Ar4C1QHVAWgBaAFCAEIAy/7L/tf+1/7S/dL9w/zD/G3+bf7fAd8B8APwA5kEmQS5BrkGUwlTCXoLegtsDGwM2A3YDd4P3g+1ErUSyhHKEZYKlgp9Bn0GuAe4B88GzwYk/iT+4vbi9ur16vU59zn3mfeZ97L1svXY9dj1tfe19yz7LPt4/Hj8+/v7+wT8BPzl+uX6XPhc+Ez2TPZz+XP5tfu1+3L6cvol+SX5ivuK+94A3gDdA90DfgR+BHACcAJ3AXcB5wLnAp0DnQNQAVABX/1f/RT7FPsi+iL6h/qH+pP7k/vV+9X78/vz+/j9+P0hASEBBwMHA6cCpwKQAZABkgCSAGX/Zf/C/sL+AP4A/gX+Bf5M/kz+FP8U//AB8AEPBA8EGwYbBnkHeQc9CD0IAgwCDIAPgA9PE08TfRV9Fc0SzRIgDSANTghOCFsJWwl+B34H7v7u/sv1y/VZ81nz5vfm92j4aPhU9VT1ZvRm9Nj22Pb0+fT5o/qj+q35rfl5+Xn5P/k/+ZD3kPdP9k/2j/eP92P6Y/rl+eX5TvpO+o3+jf6WA5YDOAY4BuwE7ARUBFQEeAR4BGAFYAUjBSMFVQFVAfT89Pzr+uv6f/t/+4T7hPvq+er5ifiJ+J75nvmO/I78vP+8/6gBqAFuAW4B2QDZAMUAxQAaABoAg/6D/jz9PP22/Lb89Pv0+8z9zP18AnwC9gT2BFMGUwYsBywHAwoDCkEOQQ5+EH4QLhQuFL0WvRYkFiQWsxCzEPgJ+Am3CLcIcQhxCFsCWwLH9sf20fHR8cn1yfUd9x33dPN08xHyEfI89Tz11vjW+Fb6VvrZ+dn5v/m/+cP4w/gP9w/3RvZG9hr3Gven+af5kPmQ+X35ffnX/Nf8RgJGAjwGPAYcBhwG5QXlBaoFqgX7BfsFRQZFBuoC6gKz/bP9ifmJ+an4qfjT+NP4N/g3+LL5svlf/F/8jP2M/YH/gf81AjUCGwMbAxQCFALQANAAyADIALH/sf/k/uT+iP2I/c37zfuZ/Zn9gwCDAJQClAKJA4kDPQU9BYYIhghBC0ELig2KDYYQhhATExMTOBY4FkIWQhZjD2MPmgiaCP0H/QelCaUJXQFdAf71/vUo8ijy2fPZ8+317fU08zTzbvJu8iX0JfSY95j38Pnw+fD48PiB+IH4MPgw+M33zff79fv1RvdG9zD6MPq5+rn6mPqY+jb9Nv3NAs0CqAaoBlUIVQjFB8UHCAcIB1MHUweeB54H7gPuA5j9mP2f+Z/5mfiZ+LH4sfgg+CD4R/hH+Kn4qfgq/Cr8/f/9/yQCJAIGAwYDoQKhAp4CngKhAKEAYgBiAC3/Lf9q/Gr88vry+nT7dPst/y3/OwE7AWUCZQK/BL8EDQgNCEoMSgz9D/0PRhJGEv8V/xUbGRsZZxZnFjIPMg+RCpEKfwt/C6kHqQe4/Lj8C/ML84zxjPGN843zO/E78bHuse4y7zLvS/NL8833zfcU+RT5RPhE+CT5JPk2+zb7l/qX+mr4avjm+Ob4L/sv+7n6ufqV+5X7Kf8p/8QDxAOBB4EH1QjVCIcJhwlvCG8I9wj3CEwITAhHA0cDi/2L/bz5vPkZ+Rn5BfcF95L1kvVn9mf2svey90b6Rvpm/Wb9qACoAKIBogG4ArgC9QP1Ax8CHwLQ/9D/PP48/ir9Kv1e/F78kP2Q/SL/Iv+//r/+9wD3APEE8QQvCC8IAgsCC7UNtQ39Ef0R0BXQFX0afRqOGo4a9hH2EZwMnAzsDOwMCQsJC9D+0P738ffxRe9F76zvrO8V8BXwQ+1D7V7sXuxl8GXwr/Wv9V75XvkP+Q/5W/tb+1L9Uv2h+6H75/nn+Zv6m/qC/IL8//r/+k36TfpP/k/+4QLhAiwGLAb9B/0HowijCIgJiAkMCgwKSgpKCjIFMgXW/tb+DPwM/CD5IPku9y73NvU29ZH1kfXn9Of0vva+9p38nfyB/4H/aQFpAWkBaQHQAtACEAMQA5oCmgK8AbwBZP1k/QD8APyd/J387P3s/bv+u/5w/3D/dAJ0Ak4FTgV0CXQJNg82D1QSVBL2FvYWlByUHDcdNx09Fz0XgA+ADxwPHA+7C7sLoACgAE/zT/O+677rbO1s7YPsg+yZ6pnqd+l36RjtGO2d9J309ff19xD6EPp7+3v70P3Q/Qf9B/0p+in6h/uH+7v8u/xc+1z77vnu+Uv8S/xvAW8B5gTmBAgHCAeLB4sHUwhTCBELEQunCqcKhwaHBkIBQgGM/oz+Zvxm/GP4Y/gx9jH2n/Sf9A31DfVx93H3dPt0+5T+lP4O/w7/ygHKAd8D3wMgBCAEXANcA7IBsgG1/7X/qfyp/Dz9PP3e/d79hPyE/K/+r/4LAQsBbgRuBFQIVAjWDNYM6BLoEmkXaReWHpYeAx8DH54WnhY5ETkR6xDrEDQONA5a/1r/c/Fz8VnsWex/63/ra+tr6wPoA+im56bnWOxY7MHzwfNV+FX4qfmp+Tr9Ov1t/23/0v3S/U38Tfwq/Sr9Df0N/Z36nfqI+Yj5QfxB/O7/7v8pAykDOwU7Bb0FvQWfB58HMAowCnIKcgpBBkEG2wHbAQL/Av8i/CL8pvmm+fj2+PZh9GH0WvNa80j4SPj//P/8sP2w/Z7/nv9mA2YDiwaLBvQF9AU5BjkG5gTmBCgAKADI/cj9yfzJ/CH9If3R/NH8Pf09/Y3/jf8BAgEC8QjxCBYPFg9GE0YT0BrQGtIe0h4SGxIbRBNEE2kSaRJZElkSNAY0Bg33DfdL7UvtkOyQ7FTsVOyU6JTokeaR5o/oj+ju8O7wHfcd9xr5Gvkb+xv7+P74/vMA8wDG/sb+t/23/Xb9dv1m+2b79vj2+Cn6Kfqn/Kf8aP9o/1QCVAIZBBkEhgWGBbwIvAgXDBcMvQm9CTgFOAWhAqECoQChAOX85fwj+iP6gfeB9/L08vRX9lf22fnZ+WP9Y/2U/ZT9PAA8AO4E7gQbBxsH2wfbB+oF6gWbA5sDWQBZAJL+kv7M/cz96/rr+sf5x/lF+0X7Kf4p/pYDlgNKCEoIJQ0lDcwUzBR8HXwdpiGmIR8aHxopFCkUPhU+FUYTRhPwBfAFkvOS8wntCe2k66TrIOog6lPmU+Y84zzjX+df54nuie5N9U31h/eH94r7ivtlAGUAjwCPALH/sf+ZAJkAOQE5AWv8a/zI+Mj4cvpy+q39rf1aAFoAhACEAAwBDAHhA+EDpwinCOsL6wv/CP8I1wTXBH8CfwKaAZoBsv+y/8n6yfol9yX3BfUF9XD3cPeh+6H7W/xb/Mj8yPx1/3X/uwS7BL4HvgenB6cHcQZxBtMD0wOlAaUBNQA1AA3+Df4+/D78ifqJ+of7h/un/6f/6QPpAw8JDwl5DnkOQhhCGJAekB6dGp0abhVuFWMWYxZ9F30XpAqkCjL6Mvrw8fDxxu/G76zsrOzA5cDlxOLE4hLmEuZi7WLtJvIm8rv0u/SY+Zj5Sf9J/1sBWwGLAYsBKQMpA4oCigLK/sr+kfuR+7b8tvzi/eL9+f35/Sz+LP6q/6r/mQKZAg4FDgU8BzwHDwYPBqAEoAQiAyIDawFrAU//T//T/NP8o/qj+p73nvev+K/4DfsN+4H8gfxB/UH99v72/iQCJAKUBJQE8wbzBmAGYAa3BLcERAREBA4DDgP8//z/Xf1d/WT9ZP1a/lr+Cf4J/tIA0gDjBeMF8wrzCuAT4BPuGe4Zfhl+GUcURxSrFKsUwBfAF8cPxw9oAWgB0PPQ87bwtvCc75zvx+nH6VHkUeR643rj/+n/6dfu'
      + '1+7z8vPyTvdO99f81/yKAIoADQENAXUDdQP8BPwEtgO2A73+vf4N/Q39eP54/hL/Ev8x/zH/Vf9V/xgBGAEmAyYD0QXRBVQGVAb2BPYEggOCA6QBpAHl/uX+Bf0F/Vv7W/uh+KH4dPd092j4aPjq+ur6hvuG+1/9X/2tAK0AUANQA4wFjAUKBgoGVwZXBvwE/AQWBBYEpgKmAtj+2P4e/B78nPuc+7r8uvxi/2L/egJ6AoMGgwajDaMNPBc8FzEfMR8SHBIcURVRFfcV9xUYGRgZUhFSEfv8+/yG8Ibw1e3V7VLsUuwB5wHnvOC84FjhWOH55vnmeu967yz0LPQ/+D/4df11/dIA0gBaA1oDJgUmBSUHJQd2A3YDxv7G/uD94P2p/qn+mP+Y/9v+2/7d/93/iwGLAVwEXARoB2gHOwc7B00FTQVCA0IDNwI3AnAAcABS/VL9Nfo1+mH3YfcB9wH3UPlQ+dL60vpL+0v7+/z7/F4AXgDTA9MDIgYiBiAHIAdmBWYF4QPhAxYEFgQNAg0CA/4D/o76jvqA+oD67fvt+679rv0fAh8CrwavBqUOpQ4CGQIZjByMHCsYKxjMFcwVphqmGigYKBgjCSMJkvmS+d3y3fIk8iTyr+yv7JLjkuNN303fA+UD5SntKe1Y8FjwQPNA8wX5Bfnb/9v/mgKaAvcD9wOsBqwGRwZHBgsDCwOm/6b/Uv9S/7j/uP8F/gX+ef15/dX+1f4TAhMCqgSqBLgEuATOA84DQANAA6YDpgMHAgcCF/8X/+r76vsK+Qr5J/gn+Ar5CvlO+k76nfmd+Sr7Kvvw/vD+ZgJmAm0EbQQ+BT4FbAZsBtQF1AX+Bf4FTwRPBHYAdgAm/Sb9dvx2/CX9Jf38+/z7cP5w/gECAQIdCR0J7BLsEp0ZnRn7GfsZWBVYFbUXtRe5GrkacRRxFMUDxQMg9iD2o/Oj81vwW/Br6WvpKuIq4s3hzeGh5qHmEe0R7SDyIPIO9Q713vre+qn/qf8YAxgD/wT/BMEGwQYzBjMGNAI0AgoBCgEUARQBJgAmALD+sP5g/2D/VAFUATQCNAJ1A3UDEQQRBD8DPwOHAocCyQHJAdn/2f9n/Gf80PnQ+cj4yPgo+Cj4N/k3+W75bvnD+cP5v/u/+zUANQAMBAwERAREBDIFMgVaBVoFNgY2BsgFyAWPA48Dtv+2/6L8ovyQ/ZD95/zn/E79Tv13/nf+5wPnA9gK2AqPE48T2RzZHEUaRRrQFdAVVBdUF0QcRBygFKAUKgIqApD2kPbJ8cnx++/77zroOuhF4EXgJuAm4Grnaue17bXtou+i74b0hvR1+3X78ADwAGcCZwJGBUYFZgdmB2EFYQWuAa4Bzv/O/7EAsQDg/+D/nP6c/sH9wf0sACwAvAO8A8YFxgXiBOIEnAOcAxQFFAUQBRAFjgKOAmn9af01+jX61vjW+Lz4vPjX+Nf4h/eH94T3hPf1+fX5x/7H/gYCBgLRA9EDVARUBKMEowSlBKUEwwTDBPsC+wKn/qf+ovui+1L6UvoU+xT7mPuY+xz/HP8cAhwCRglGCfkV+RW7HbsdTR5NHsQYxBjWGtYaTB5MHhIZEhnuCO4IH/cf9xryGvI97z3viemJ6ezg7OCg3aDdSeJJ4irpKumL74vvYfNh8834zfj//f/91QLVAkcGRwYNCA0ImAaYBvcC9wLEAMQAuwC7ANYA1gCw/rD+D/4P/qb+pv44AjgC+QT5BLIFsgUJBQkFwwPDA74EvgTYAtgCKwArAD38Pfwz+TP5g/iD+KT4pPj++P74lPeU92/5b/kK/gr+rgGuAZwCnAL3AvcC2wTbBBgGGAYlBSUFeAJ4Aob/hv+B/oH+Iv0i/fz7/PtL/Uv9UP9Q/6IEogR+Cn4KEBUQFa8crxwxGTEZkhWSFSoYKhgrHise2RPZEyMBIwG+9b71HfId8j3xPfGI6Ijo6uDq4IDfgN+z5bPlSOxI7OXv5e9h9WH1efp5+gP/A/9FAkUCmQaZBvAH8AdlBWUF5gHmASABIAGHAYcBNwA3ANT+1P7V/NX89v72/gUDBQP5BfkF3gTeBC4DLgP3BPcEKgUqBUoDSgOi/6L/qPyo/Nf61/rT+dP5oPif+H33fffg9+D3evp6+q79rv27/7v/zQHNAfcC9wLgA+ADsASwBOYF5gVMBEwEAgACAPv8+/y4/bj9v/6//q3+rf75APkArwOvA8QNxA1wGHAYxhvGG64XrhfKFMoUeBx4HLIcshzDEMMQ9f31/aHzofOp9Kn0v++/73/mf+aE3oTeUOBQ4CTnJOdK60rrTe9N74X0hfR8+3z79v/2//wC/AK4BrgGdQd1B68ErwSlAqUCewJ7AnICcgInACcA/P38/RP+E/48ADwAJwMnA1gEWAQGBAYE4wLjApYDlgNUA1QDVQFVATf+N/75+/n7Kvsq+/X59fmP+o/6DPkM+Yb5hvni/OL81//X/xkCGQJdAl0CnAOcA9oD2gNABEAEJwUnBf0C/QJO/07/Qv1C/Vf9V/2//7//UwBTACABIAGfB58HcRFxEQUaBRp6F3oX0BLQEnQWdBaeG54b2RXZFewD7AO9+L34MPYw9lHzUfPc69zrA+QD5ATiBOJa5lrmWOxY7N7u3u4m8ibybfdt95X9lf2+AL4ASwRLBK4GrgZsA2wDLAEsAccBxwHiA+IDDgEOASP+I/5Y/1j/jwCPADYCNgLHA8cDkQSRBAcDBwPwAvAC4QPhAxUCFQKn/qf+Y/xj/AX7Bft0+nT6Z/tn+136XfoV+RX59Pr0+gf/B/+uAa4BpwGnATMCMwJTA1MDVwNXAyAEIAT9Av0C+f/5/4n9if27/Lv86/7r/tr+2v7QANAADgQOBJkKmQrKFsoWZBtkG60XrRcBEwETIBggGEMcQxzrEOsQvP+8/1b1VvVx9XH18vLy8lXpVekq4SrhaeJp4rHpsemW7pbuX/Bf8DXzNfNx+XH5oP6g/twC3AI2BTYFHwUfBVMCUwIFAAUAswGzAS0CLQJRAFEAbP5s/gL/Av8fAR8BowOjAzUFNQWtBK0ErAOsA/YD9gPMA8wDWQFZAb/+v/7y+/L7Ifoh+if5J/nA+cD5QPpA+ub55vkJ/An8sv+y/zgCOAJ7A3sDEQURBcoEygQFBQUF+AT4BE0DTQN//3//rvyu/Mz9zP3K/Mr8if2J/aH+of4EBAQESg5KDk4WThbGGcYZwhTCFLIUshRdGl0aNxo3GsgNyA3D/MP87Pbs9sn1yfX38Pfwy+fL51XhVeFZ41nj0OnQ6QLvAu+w8LDwTvNO87n5uflZAFoAAQQBBJoFmgVdBF0E3wHfAZUBlQEPAw8D8wHzAXv+e/5j/WP9D/8P/4kBiQG4ArgCGAMYA4YChgK9Ar0CMwQ0BNQD1AOxALEAc/1z/Zj8mPxO+077G/ob+uD54Pk0+TT5CvoK+l/9X/1zAHMAFQIVAgUDBQOYBJgEBgYGBkkGSQbmBeYF3gLeAigAKABs/mz+sf6x/uj+6P4Z/Rn9pf+l//QF9AXbENsQgRiBGEMWQxaHEYcR6BToFHodeh2XF5cXTgZOBjv6O/rO+M74nPec953une7W5NbkluGW4XzmfOa167Xr5O3k7azvrO/k9OT0Y/tj+/f/9//4A/gDFgUWBXoDegM/AT8BcAJwAtsD2wN/AX8Bv/6//ub95v3Z/9n/xgLGAqQEpAQ1AzUDNgE2AdEC0QJfBF8EfAJ8Anb/dv+P/I/8uPq4+rH6sfoZ+hn6l/iX+En4SfjP+s/6nf6d/vIB8gEhAyEDXgNeA7YEtgRkBmQGJwcnB/kE+QRLAUsBm/6b/g7/Dv+I/oj+av1q/ZP+k/7eAN4AkgmSCe8T7xO3GLcY7xTvFF4RXhF8F3wX1hvWG/0T/RN2AXYBOfc59/34/fik9qT2uO247e7j7uMB4wHjP+k/6WbuZu7G78bvq/Cr8G72bvZv/G/8sACwAG0DbQPlAuUCzADMAGIAYgCaApoC2QLZAiwALAAE/gT+g/6D/hwBHAHMA8wDGgUaBVUDVQPnAecBvQO9A2EFYQUoAygDlP6U/n/8f/xd/F38y/vL+3P6c/oZ+Bn42/fb9wf8B/wXABcA7gDuAE4BTgGgA6ADDAYMBpcFlwXsBOwErAOsAxkBGQHC/sL+//z//PP98/0l/SX96v3q/XQDdAMVCxULZRVlFbAYsBg0FDQUCxILEoQZhBmiHaIdaA5oDgL9Av1T91P3Mfkx+ab1pvWR6ZHpJOIk4g3kDeS567nraO9o7w7vDu+u8q7yH/of+pb/lv8CAQIBEQMRAwEEAQQLAgsCdAB0AEYBRgFPAU8BM/8z//z9/P1D/kP+ZAFkAUgESAQtBC0EsQKxAgADAAMRBREF8QPxA5cAlwCC/oL+Df0N/UT7RPub+pv6xPnE+W/4b/hc+Vz5t/y3/CYAJgCNAY0B3gLeAj8EPwReBV4FTgZOBmQFZAVtA20DSABIAPL98v22/bb9qfyp/I/9j/0jACMApgOmAy0NLQ2AFoAWiheKF4wSjBI6FDoUaBxoHGgZaBkaCxoL+fv5+6n3qfeS+ZL53PLc8tHn0eeY4Zjh6eXp5dPs0+wP7g/uJu8m77vzu/PX+tf6xv/G/wYCBgJ/A38DTgJOAisBKwE1AjUCCAIIAqkAqQBt/m3+ev16/Vv/W/+rAqsCowWjBdsD2wMEAgQCsQOxAycGJwbKBcoFxgDGAC39Lf23/Lf8av1q/d373ftk+GT4+/b79l74Xvgo/Sj9gP+A/3n+ef6G/4b/pQKlAugF6AXPBc8F2QPZA2MBYwHe/97/ugC6AAH/Af/F/cX9I/0j/Sv/K/9UB1QHfg9+D4EWgRb9Ff0VihKKEr4VvhWbHJscOBs4G6UJpQm/+7/7Wvla+Rz5HPl+837zfud+5/fh9+GA5YDlKewp7CjvKO9y73LvpfOl8+757vlI/0j/sQKxAkUDRQO5AbkB/f/9/8IAwgC5ArkChgCGANb91v1z/XP9o/+j/wQEBATuBe4FRQVFBSMDIwOcBJwE4AbgBg0FDQW8AbwBcv1y/Sb7Jvvy+vL63Pvc+7b5tvmJ9Yn1Zfdl97D8sPweAB4A5P/k/0L/Qv/EAcQBGAUYBY0GjQbJA8kDkP+Q/8H+wf6L/4v/Dv8O/4H8gfzA/MD8rgCuAFcFVwVPD08POhg6GNoX2heWE5YTTBZMFn4efh75G/kbXA1cDev96/3L+Mv48/nz+STzJPNg52DnU+FT4STlJOXq6urqwezB7HLvcu+n9Kf0xvnG+V39Xf2HAYcBngSeBCgDKAMfAB8Aef95/6wArAD+AP4AEP8Q/wz9DP3T/dP9WQFZAUMFQwXrBesFxwTHBHoEegSiBaIF+gb6Bn8EfwS//7//qvuq+2X7ZfuT/JP8Mfox+gD3APfL9cv1TPpM+gH/Af/P/s/+Nf81/xMBEwFjBGMEaQVpBV8DXwMPAQ8Bq/6r/lD+UP7b/Nv8dPt0+xf8F/ye/Z79JQMlA0QKRAq8ErwS4xnjGXgZeBnUF9QXpBukG/4f/h8pGSkZGwkbCWr9av1D+UP5hPaE9qftp+374vvib+Bv4ErlSuVZ6lnqJu0m7VnwWfA79Tv1F/sX+7X/tf92A3YDpwSnBIwCjAKDAIMA9v/2/7AAsAB+/37/I/0j/Tr8Ovw0/jT+KQIpAn4EfgQSBRIFQwVDBZcGlwY5CDkIywfLBwAEAATi/+L/M/4z/uz97P2W/Jb8V/hX+Jz1nPUi9yL3Ovs6++j96P0W/Rb9mP2Y/SsBKwGpA6kDrgOuA88BzwFy/3L/zv3O/XP8c/yR/JH8sfux+3D8cPzx//H/bgRuBIEMgQy8E7wThRqFGlEcURzgGeEZAhwCHMUdxR3FGMUYNAo0Csv9y/0G+Qb5aPRo9HDtcO1W5FbkCeEJ4dTk1OQD6gPqL+0v7fru+u6R85Hzufm5+Zj+mP4yAjICUANQA2cBZwF//3//7f/t/5EAkQDs/uz+Pv0+/XH8cfxY/lj+cgJyAnQFdAVOBk4GuAW4BU8ITwgPCg8KoAigCDQFNAWDAYMBQwBDAGr9av1j+2P7EfgR+AH1AfUp9yn3YPlg+U/7T/vC+8L7Uv1S/YsAiwBgAWABKAIoArIAsgC7/bv9xvzG/K38rfxT/VP95/vn++z87PydAp0CJwcnB8sOyw6bF5sXFB0UHd0c3RzFGcUZzRzNHLcetx4XFxcXhAaEBpz5nPlb91v31/PX89Tq1OrX4dfhreCt4Prl+uUF6wXrjO2M7czvzO/+9P70I/sj+2QAZADXAtcCVwNXA5EBkQEr/yv/0f/R//P/8/8//j/+F/wX/Gz8bPya/5r/tgK2AnwFfAU2BjYGMQYxBmQIZAgeCh4KqQipCB0EHQRjAGMAgf+B/1j9WP03+jf6LPcs91H1UfVk92T3+Pr4+qP8o/xk/GT8Kf4p/lQCVAK5A7kDzQHNAaAAoADo/+j/3v7e/rj9uP0T/RP93P3c/bv+u/6EAoQCXwdfB9UO1Q6ZGJkY5xnnGRUWFRaNFo0WJB0kHVQcVBwZDhkOjgCOALn6ufrv+e/5y/PL85romuhb41vjg+aD5tLr0uv77PvsKO4o7k7zTvMS+RL51PzU/GAAYAD4AvgCGQIZAkL/Qv+E/oT+1P/U/5v+m/7C+8L7k/qT+hn9Gf0cARwBhAOEA+AD4ANwA3AD8AXwBQ0JDQlICEgIIQQhBCoBKgEoACgAWf5Z/jv8O/zZ+dn5A/gD+Bj4GPi9+r365f3l/Zr+mv6o/qj+TQBNAHECcQKlA6UDWwJbAmv/a//K/cr9LP4s/gX/Bf/q/er9OP44/rIAsgC3BLcEXwxfDD4UPhT1GPUYKBcoFxwVHBVWGVYZWxxbHBQVFBW7BbsFcvxy/K/6r/pZ91n3+O747u/l7+Wq5KrkTepN6hruGu7v7e/ttvC28FT3VPd0+3T7rfyt/EIAQgC+Ar4Cxf/F/6X8pfz6/Pr8V/5X/rb8tvyf+5/7fPx8/Iv+i/6fAp8CGAUYBZIFkgUfBR8FNgc2BzYJNgnEBsQGVwNXA8QAxABB/0H/dvx2/ET6RPqL+Yv5bfht+Jf5l/nm++b7uP24/fb+9v7/////4wHjAZ8CnwK6AroC6QHpAer+6v5q/Wr9Q/1D/bP9s/3W/Nb8Kv0q/cMBwwEdBhwGbA1sDQ8VDxXTGNMYhhiGGJYXlhc7GzsbkRuRG24UbhR5BnkGl/uX+1v5W/nk9eT1uu267ZfkmOTy4vLiJegl6AvtC+2z7rPuD/AP8G71bvVo+2j78P7w/tYA1gBPAU8Bc/9z/0L+Qv41/zX/Sf9J/1D9UP2s/Kz8i/6L/hIAEgCSApICpwWnBSwGLAbMBMwE0QXRBZYIlQioB6kHhAKEAmX+Zf7r/ev92/3b/fT79PuU+JT4dfd291H6UfqC/oL+Df8N/2H9Yf2w/7D/EgMSA8QDxAP5AfkB6wDrAA8ADwBC/kL+vf29/b39vf1L/kv+af9p/zgDOAN/CH8I3Q7dDvsV+xVrF2sXJRUlFbsWuxa/G78bdBh0GDULNQtwAHAAiPyI/F36Xfo98z3z6ujq6F7kXuQO6A7oAO0A7bHtse2q7arts/Kz8u347fgE/AT8Q/5D/lwAXADLAMsA5v3m/eP94/2MAIwAxv/G/3/9f/1A/ED8Mf8x/+YB5gGOA40DmgSbBGADYQNPBU8FqAeoBysHKwc8AzsDPgA+ADgAOAAE/gT+9vv2+xD6EPqU+JT4lPmU+QP8A/yU/pT+s/6z/hT/FP8cAhwCtQO1A0kESQRkA2QD+wD7AOP+4/7r/ev9if+J/8P9wv0M/Qz98v/y/woECgTJCskKExETEYsXixfWFtYWqBSoFPcY9xg/HD8ckhWSFWMFYwU1/TX9c/xz/KX4pfhR71Hv6+Xq5T3lPeWn6qfq1O7U7mDuX+6Z75nvwvXC9fX69fr+/P78TP9M/14AXgCe/p7+DP0M/Wn+af5D/0L/efx5/Fj7WPuD/IL8//7//msBawF9A3wDLwQvBCoEKgRMB0wHtAm0CdgH2AciAyIDhQGFAXMCcwLHAMcAoPyg/Cf5J/lI+Uj5X/xf/Br+Gv4t/C38t/u3+wD/AP/8AvsCSgJKAkYARwBAAEAAOf85/1H+Uf5R/VH99/33/db81vzO/M78TAFMAd0F'
      + '3QVWDVcNEBQQFMEWwRakFaQVNBY0FqcbpxulGqUavBC8EEcERwQg/iD+rP2s/ab3pvdy7XLt8ebx5o/oj+hW7VbtJe4l7sLtwu1T8FPw+vX69br6uvpw/HD8w/3D/UP+Q/7O/c79bv5u/oT+hP7O/c79R/xH/F38Xfxk/mT+5v/m/y0CLQJdA10DhQSFBOsF6gV1CHUInQmdCU4GTgavA68DpwKnAm8CbwKC/4L/6vvq+4f6iPoy+jL6jPuM+3n8efxy/HL8HP0c/Z7/nv91AXUBgQGBAWcAZwAOAA4A1P7U/gn+Cf42/jb+4Pzg/BP9E/0o/ij+OgM6AwgICAg0DjQOcRZxFjIXMhfkFOQUjRWNFdAa0BogGCAY/wv/CywCLAId/R394vri+oz0i/Sz67Trh+eH53Lqcuo67jruxe3F7dTt1O1D80Pz8fjx+Pz6/Ppf/F/8lf6V/rj/uP+R/ZH9hP2E/W3+bf53/Xf96/vr+7P7s/uz/bL91//X/5sCmwIRAxEDWgNaAz0GPQZvCW8J4AjgCA4FDgWyA7ID0QPRAx0CHQID/wP/hfyF/OX65fr7+vv6jPuM+1b8Vvw7/Dv8gf2B/aEAoQDSANIARwFHAb4AvgAsACwAZ/9n/yn/Kf+9/73/5fzm/M39zf1xAHEA6gPqAx0KHQpyEHIQtBW0Fe8T7xPaEtoSfBd7FyIaIhptE20TNgY2BrIAsgDN/83/ePp4+rzxvPGF6oXqMeox6obthu0X7xfv8+3z7bLusu6A9H/0l/mX+Sv7K/sR/RH9Rf5F/n79fv3O/M78aP5o/mf/Z/8//D/87Prr+rD8sfwy/zP/xADEAEgCSAI/Az8DFQMVA6QGpAbVCNYIBgcGB6YDpgOxArECDgMOA+8A7wDJ/sn+kvuS+z76PvqU+5T7HP0c/af8p/z6+/r7+v36/XEAcQB1AXQBRQFFAe8A7wB6/3r/jf+M/6sAqwDLAMsAb/5v/g7/Dv/9A/0DXAdcB04NTg3CEsISNRQ1FPcR9xFjE2ITphimGBQWFRZbDFsMEwITAnn/ev8g/yD/Ovg6+Mruyu6S6pLqgu2C7avwq/DO787viO6I7prxmvHU9tT2UPpQ+gH7Afs0/DP83/zf/Cb8Jvzq/Or8tv22/Wr9av3C+8L7M/wz/Ez+TP7x//H/YwFjAboCugJnBGcETgVOBb0GvQbBB8EHBQYFBjcDNwN1AnYC8QHxAfv/+/8L/Qv9k/qT+mH6Yfro++j7mv2a/Rn8Gfzq++r78f7x/o4BjgEXAhcClACUAIwAjQCLAIsAwADAAFQAVACj/6P/YP9g/1EAUQBgBWAFsQmxCTQONA4vEi8S0xLTEuIS4RI9Fj0WMRkxGasRqxGyB7IHPgM+A0oBSgGC/IL8BPQE9Kftp+3r6+vrq+6r7vPv8++Y7pjuA+8D72rzavNO+E74DPoL+jn7Ofse/B78m/yb/Jf8l/xR/VL9z/zP/Fv7W/vC+8L79vz2/Pn9+f3I/sn+uwG7ATIDMgPkA+MDGAYZBo8HjwdwB3AHUAVQBR0EHQQpAykDYwFiAd3+3v6z/LT82PvY+077TvtM+037G/wb/Bn9GP0z/jP+GgAaAOYA5QClAaUBYQJiArQBtAFfAF4AfgB+AL0AvQCx/rD+Df8N/y0BLQHLBMsE6AnoCacOpw6zEbMRfRF9EUYTRhNDF0MXLRgtGCoQKhDABcAFzQLNAh0BHQEJ+wn7RPJD8t/s3+xa7FvsYO5f7kzvTO857jnuUfBR8L30vfR0+HT4efp5+oL8gvwW/hb+Mf0x/Qr9Cv1O/k7+yP3I/Yv7ivtb+1r7cP1x/an+qf7v/u7+9wD3AJ0CngJaA1oDKwYrBh4IHgi2BrYGZQRlBA0EDQQfAx8DwADAANn+2f6p/Kn8q/qr+qr6qvq4+7f7u/u7+xX8Ffyb/Zr9OgA6AHoBewEQAhACGgIaAjgBOQGSAZIBwAG/AaQBpAF6/nv+Fv8W/3YDdgPoBekF1ArUCqEPoA++Eb4RUBBQEFITURN+GH4YDRYOFlMNUg35A/kD3QHdAaUApQC0+bT57u/t79Lr0usB7gLu3O/d74/vju837jjuOvE68ff19/Wa+Zr5zPvM++X85fxW/Vb95vzm/Nb91/0y/jL+P/w//PH58fkE+wT7i/2L/Vv+W/53/nb+KAApAOIC4gJsBGsEzgbOBr0IvgiiB6EHNwU2BYQEhgQtBCwEmwGZAdf+2P7K/Mv8dPty+7T7tPu3+7n7CPsG+w78Dfy2/rj+xgDHAK4ArACaAJoAOAE6AX0BfAGpAakB3//g/33+fP6O/oz+Xf9e/98C3wKoBacFqAmoCZwPnA8+Ej0SBBIEEiITIhPjF+IXfxZ/FhcOFg6lBqUGLQIuAgUABAAS+hH61vHX8W3sbewq7Sjt2e/a72/vcO8n7iXuoO+g71j1WfVD+UL5GPsX+/T79ftz/HX8Mv0w/Zz9m/10/Xb9ovuh+yT7IfsU/Bf8Wv1b/S3+Kv6J/4r/NAE2AdIC0AI2BTUFuwe8BwkJCAlSB1IHPAU8BbQEtARnBGgELAErAYL9gf06/Dv8qvuq+/v6+fqs+qz6FPsV+zv8Ovzu/u3+VwBZALkAuQDEAMMA6AHoAQYCBwIlASUB8gDxAOf+6P4r/yz/lP+T/+4B7gFWBlcGqgqpCkoPSw8XEBcQwBC/ENET0hMpGCoYexV5Ff4L/wt0BnYGgAR+BGAAXgDJ+Mz4pPGk8W/tbO0a7hvuOvA88CjvJe9+7X3t9O/37831zfVy+XD5z/rQ+qb8qPxT/VH92PzX/DX+Nv4Z/xr/ovyh/FP6U/r7+/z7O/47/iz+K/5D/kP+if+K/6cBpgG5BLgENgc3ByQHIwe5BbkFbAVsBbsFuwVtBG4EHgIfAiH/H/+x/LL86/vt+1/8Xfzj/OL8YPti+/36/PqX/ZX9XgBfAFEAUgBA/z//7f/s/1kBWwGIAYoB3QDaAH7/ff/x/vX+AgICAvQD8QMnBykHTQxPDPcP9A9uEG4QmQ+cDzkUNxR0F3MXRRRHFCELIgtyBHEEAgQBBLUAtgDz+PP4i/CJ8Nrt2u1/74Hv2/Da8N/u3e5M7U7t6fDp8Br2GfaK+Yv5Wvpb+tL70ftR/VH90v3T/W/+bv6g/p/+4/zk/GL7Yvsa/Rn9qP6o/v39/f3n/eb9SABIAHcCeAKBBIEENAYzBl0GXgaZBZsFSwVKBZUFlAUJBAwEtwG3Adb+0/5Z/Fv8D/wR/JP8kPyw+6/7VvpZ+mP7Y/u3/bX9RP5F/hz+Hv7U/9X/5QDiAMsAywCaAJ4APAE7AS4CKgJyAXYBngKgAk0FSAUaCRoJqw6wDrcQtRAwDywPVg9YDz4UQRSuFqsWZxBkEIYIigj4A/sDkAKKAg7/Dv/w9vf2x/DE8GbvYO/F8Mzwx/DK8Hzvde/77/vvMPM38y/3Lfca+RT5UvpW+uH75vtg/Vv9Rv5C/jP+Ov5P/VD9NPwr/IP8hvy0/rv+cP9r/xP+D/4C/wn/KAIoAr4DuAPyA/QDrAWxBSAGHQYPBAwEFwMbA4IDhAM5AjUCP/4//tv73/vg+977jPyJ/P77AfyC+oT6CPsD++H94f10AHkA6f/n//r+9f7dAOAAFQMYA3oBdAFj/2P/wP/H/6IAngAzAC4Aqv+w/wwDDgOgBpgGIQskC8AQxxAVEhASwhC9EAQTChPxGPMYVRZOFjoMOgxnBW8FIAMeA+cA3wDl+ev50PDW8O/r5+vV7dPtY/Bs8JDukO4L7QPtuvC88FP2W/YF+QL5mvqS+sv80vxC/kv+4P7U/rj/s//R/uL+qPym/BT8Avzy/P385v30/XX9ZP3C/bz94//2/5ECjwJ4BGYEfAWEBYYGlQbwBuMGGAcNB+8FAAaUA5kD8gHeAaUAqABk/nb+APz1+1n7S/v/+g/73/nm+eT51Pn0+/P7f/2O/Xz9ef2C/XT93f7k/kAATQCpAJ0AewByAOn++f44/zr/QAEwARIDFwM1BUEFdAhqCGsOZQ53EoISaxJsEu8R5xFqFWwVLRgyGOwR6BEcCRkJ1wTaBDADMAOe/pz+PPY+9rHvr++A7n/uQfBH8GjvZe807S7tiO6R7u7y8fKJ9nz2cfh1+Kr6tvpx/Gf8J/0f/TH+P/5S/1X/Gf4K/jL8Nfyi/LH8s/2r/cP9tv1N/Vn9R/9Q/3ACXwKQA4wDsQPEA0QFQAX4B+YHqQe0BxkFKAWSA4EDKgQhBI0DoANb/13/3vvK+xL8F/z1/Aj9yfq8+pP4hPiu+cH5//wG/fj94f24/Lr8Yv12/UwAQADjAdQBvADMAIIAiQABAfAAFgIXAlICYgKjA50D1AfIB34MiAwvEDYQyQ++D54PnA/mEvES4hbfFtgS0BLHCM4IfAWABbgFsQVCAUIBYPhm+IvyiPIk8SHxIPEm8XvwevA17i/uRu5L7snxzfGP9YX1bPdt9235efmw+6f7lPyL/NH94f1KAEwAMAAcAAL9C/1m/Hj8ov6Q/iz/IP8L/iX+qP6p/rAAlABiAm0C2QPzA38FaAUVBgMGzAXuBdsF3wV3BVEFPwRLBKECwwKGAGsATP02/Q/8NPzx/Pn8R/sf+zT4PfhC+Gf4KPsR+6/8kvyJ/Kv8q/28/eT+uv5w/27/sQDdAAYC9wHmAb8B0gDzAGsChgIrBP8DSQZBBucKFgsQDwQPSREgEbsQ1xC7EdgRgRRbFOAV1BVWEIAQzAbIBtUDrgPYA+oDo//C/1f2OfYc8Arw8O8U8HTxdvGF8GPwtu3B7aLuve6Z8oXyBfb19Sj3Pvfb+OD4I/sP+4P8gvxr/Xz9i/6H/pf+iP4v/TT9Q/1R/WD+WP6J/3z/yv/X/2cAbwDLAbwBXwRbBG4GfQbYBtcGEwcGBxMHFwcaByUHmgWWBf8D8QNDAUwBLP45/vD74vvu+uT6a/p++sH3xveR9nr2h/eM96P6t/pc/FH8B/z2+4D9kP2W/6P/aQFUAagBoQH/ARYC4QHhAdYBvQH5AwEEOAVPBVoHSQe3C6YLERAoEJ4RqRGYEH0QJxImElgVdBWFFX0V5g7NDiQHNQdJBVwF2gPEA9/90/1Z9XT18/D28Azw8u9u73Pvce6K7k3tP+1a7kfuXvFy8QL1DPXd9sn2EvkN+cT72Puv/K78A/3w/Kr+sf6i/7D/y/3B/W/9ZP1H/1L/cQB3AOD/1//HAMIAHgMmA9ME2wTEBbgFtQauBrQHwwcvBzAHhQZ0Bo4FkgXKBNsEmgGSATH9JP09+0f7yfvW+477f/tC9zb3kfWn9fT3+Pcb/AP8mvye/AL7GfuU/Yj9kwCAAM4B4AHnAPMAzwG9AVQCSQIiAjoCAwQIBLcFmAWyCLkIEwwxDFgPRg8ZEP8PDBArENwS6BJGFSMVYRNlE6wMygxXB0oHuAWgBYoDnwNE/VP93PTH9K/wpvA68VDxXfFk8dnuwO6S7JTsoO647p7zlPO39qH2Yfdz96L4r/hj+1D7FP0Q/S3+O/7Y/t3+K/0e/bf7rvuR/aP9RgBPAH//YP85/jv+WAB9AI4DewPYBLcEEQUzBToGTQb2BswG6AbkBmAGjAZwBWgF/gPQA9kA8gB9/aX9Jfz7+0z8MPxo+qH6ufbC9pb2VPZB+VX5Lfto+9L6qPru+r76GP5Z/gsAIwA7AOv/MQA9AGUBsAGhAncCYAMkAxwFYgXJBeQFtAhlCJANlQ1NEZYROxEdEVMPFA8hElwSQBZmFgMVuxRjDFgMygUXBvcF4QXDBH8ETP2B/Wr0kfQI8snxnPKP8unwK/F67mvu/e3H7dTv9++f8sTy//TT9I72evau+OH4kfqP+oz7X/vv/AH9WP58/if9Bv1U+z/7av2S/T8APwAQAOz/G/8t/wYBHgFrBEwE1QXTBYEGmgblBtgGJQcYBzsHTQe2BrYGNAUjBYMCjQLs//b/Yv1S/e776Put+sX68fjp+Ob2zfbC9tz2CvkY+Z36d/rd+uD6Bfst+73+o/4pAQ4BtwDaAMQA0wCaAnMCrASmBHgEpQRZBVAFtAWDBSEJOwl7DqwOvhCIENAOsg5uDbgN3hLdEu4VoRWeEcARbAmwCUMGAQajBnkGDgNjA+779vsC9aj0RfNl8wjzV/OV8VLx2O6p7l/us+5i8GvwwfJv8rj00vRQ9pD23Pit+MX5n/mA+7X7Cf4Z/if/9f5a/Vv9hPyv/Cf/Hf8tAAkA1v/m/wcAJgDQAboBYgNIA+UEAgWFBpUGMwcSB0IHPQc7BlsGiwWGBXoFYQURBBoEO/9P/zP7KPu6+6j72vvo+xP4H/iX9Ir07vXl9dX43fiD+Y75Qvk/+Z75h/mt/Lf8swDYAMIBmwEqAA0AWgCdAAQEAwTaBYwFYgWPBWgFpAWICDsI2AzEDAUQVRC3EqoSTBIFElgRfhE6E28TiRZTFskSqBIYCVYJoQSuBCAF3ARoAncCuvnx+Rbz9/Iu8Qfx9vAZ8bTv0O857RXt9uvh6yPuR+4b8jPyyvOU8zr1L/Xy9zb49Prj+pv8U/xf/pT+sv/o/2f/Ev+O/4L/hQDfAJABcAEhAdoA8QAyAXcBmQEIA78C+wT9BO8FKgZ4BWIFbQRBBKMFxgVOB2cHrQWKBSkBGwF3/p7+/v79/ln+Nf45+kj61Pbs9t72zPa/+Kv48/gL+T34Sfib+IL4w/q6+uX+CP9OAEsAMgAHAAABIwGWA68DCgXZBJoFmgWwBuUGYQdBB2EKPgolDlkO6hHuEXsQTRDKDdQNCRA3ELAUjhRtEk0SLQhcCEoEVwScBWgFmQSfBNf8Dv0j9gL2ePRV9Fr0hPTA89bzLPD+73buau5D73nvz/LL8vzzxPPd9PD0kffP90L5Efl2+kT6Uvyf/Ir/nv+//mL++v0M/h//e/9BAQEBbAEsARgAdgCMAKAArQFHAQoEKARbBKwEhwRKBKEEcwRkBawF3wXsBbAEbgTxA/4DagGbAZf+gv4m/QH9ffyb/Nr57vma9n/2xva69mn4fPgO+R359/jg+JL5hvkn/ED8Ov9J/08BJwHhAeEBqAHVAT4DKAN0BlUGbweKB2kGgAZqCEgIMQwmDPQPExDZEeARPRAcEBwOGA7/ECwR7hTdFIQPXg/rBgoH+QMVBIIFWQUmAhgC+vkr+rn0sfRs80Lz+PMN9P/xJPLK7qXuBe3w7GXwlvCH9IH0GfXx9CH2Ovbv+Aj5u/uW+6T8ovyT/rj+BwDv/6//nv8w/1L/IgAcACwBCwHK/+v/vf7M/q7/d/9NAWgBEQI7AoACRgKqAqAC2wIiA5gEeQTaBZ4FGAReBLYBygGXAEoAmQCqAHP+uf5D+xL7n/lv+Y742fg++Uf5BPq7+XX6i/qp+ef55/u3+4f/YP8kAGMA4ADoAPYBuAEnAzUDwAP6A9cFrQVxBkkGsAbyBlgIWgikDGAMOBFcEd0PDBDRDJEMrQ2jDS4TdBMjEgISbQo9CswDBgSHA5cDzQSMBJL+of6K9sz2pvJv8ov0ZvQv9Hz0JvEk8bXuZe7/7ynw9/M49Cz22fWO+H74TPmg+V76SvrR+4j72f4M/0UAewCv/l7+a/1k/Tv+hf6fAIsAp/9l/8P9+P3y/Rf+jABGAAcCDgJ+Aq0CNwMkA9YDsAP+BCMFsgW/BVkFNgWoA68DFgIqAjIAKwD+/en9zvvl+z/6P/rB96/3TPZX9vf3A/jl+dL52vnT+Ub6a/pX/UL90v+y/ysCWgKIA5YDrgNnA9UD8QNABocGvwdxB+kGyQa6BiQHLgkVCfIOkg4cEGkQUg2LDU4L6AoMDwAPzhI7E4sPZQ8mCM8H+wJEA/gELwXxA5MD7fzf/EP1qfU79BP0qPVm9YjzwvM18FnwAe/A7ujx4vHx8yr0RfYw9oL3Zffe+Ov4L/pM+vj73/u1/qj+t//N/9D+0f7J/MD8Mf8o/6wBvwE6ADMAAv3+/Fv+Wv7tAfABUQJUAjACKgKkAqkCDwQEBEAETwT/BAAFlQSBBLcCvAJMAWkBOQAmAJf+df4Y/En8RfpS+rj4efiS+Jz4lfne+Sj69PkB+sn5ivvi+/H9/P0fAMH/TwFxAbkCBAPYA5UDMAQMBC4FdAU2BjsGIgfpBk8GVQZ5CqgKkA+ID3YPQw9DDFoMKAxZDBER6xDsEcYR4g0UDiMGPwYPA80C7wPvAxgC'
      + 'VAJu+1/7vPSC9Jj0ufRr9aH1TPQM9O3w2/Au8WvxQ/M/8z31BfUC9x33C/gx+OX5u/lH+kT6n/u1+zT9N/3h/tH+q/2v/Vv8Xvz3/fj9uf/D/0H/Kf9w/Xb90v7r/uMA1wACA+ICdwOTA34DnANDBBMEGQUNBQEGNQb6BPwEKwPsAjIBRgETAFUAEf/i/r78iPzl+Sr6Rfhp+Lz4Zfje+dT5wvkh+sn5uPnW+nP6+v0q/uMASQG0AVMBXAIRAqQDMQS8Bc4FtgUZBaIG0QaABhIHDweaBtwKhQorDrsOUQ9pDyEMmwv5CwUMWQ/eDzES9RFDDdwMfwTUBMoCFQOqBEYEnwJpAiL6ovoL9Q31IfWq9Kj2w/a19Cf1F/Hb8LXwTfDx8lrzSfaK9oj2DfZH9yn3L/nA+RH79fqN+wX77/xD/d/+Qf8M/pb9IP3r/L79S/4cABQA4v9i/0f+gv5L/qn+tgFeAUwEGAReArsCBQIXAqUESwR7BoQGpwT4BOoCygJPAwoDvwLvAg8ASQB9/TL9zfyz/Nz7K/yP+Y75jvhC+DD5Svkx+nb6JPru+dn6qvqj/uj+/gAZAQ8BrwABAR0BMQR+BF8GHQYWBu4FOgaIBroFwgWwB1QHnAnUCRUNPg37Dr8ODA0ADXQLrAueDZsN7hGrEQ4OQw6HBpsGrwKDAksEQwT+Ay4E/vzw/A723/V/9K70oPen9032Lvau8anxk++570DyLfJP9Tf1sfXQ9cP2xPb19+P3hfmF+RX7LPv+/Ov8tv20/Xf9g/0+/Tr9k/2K/Yf/jv/6/wIAaP5V/qT+rf6XAqcCUwRCBCkCFgKvAd0BpQSXBBUH6QYaBUMFWwJ3AqwCbwLCA70D0gEhAsH9lf06/AT8ufz5/OH7BvwZ+b74x/fL98X5Ivqq+nz6Rvv8+hX9YP2z/+b/SwHbABIBIAHcAi8DYwVFBVUHBAf7BToGYgWcBTwH2gZvCHQIogveC74NwQ16DSsN/gooCwMMNAzaD6MPbg9mDwcKGgpXA3wDJwP0AhgFEwVqAYwBavh4+F30MvSz96X3D/hT+Ozy0/It7wDvW/Fs8S30bvSV9Vz1pvV79WX2rfYD+RX5HPvQ+tj71Pv1/Fb9zP6c/qT9Yf3W/BH9Zf+g/84BdQHE/6n/+f1g/uAA0gAmBMYDsAPaAwsBagE6AtgBlwRuBAoFcwWsA68DSwLeASwCWQKsAQcCZAAIAH7+W/7B/SD+VPxQ/PD5jvlt+av5GPtK+6T7V/tq+mD6jPrc+j/+HP5pASoBdADIAG0AaQA2A/gC/gUPBrwFDAbnBZYFHAb2BdsGVwdlCjUK5AyPDI0N1A2oCwAMwgsqC7sNvQ3vD40Q9g2eDVgG7wVUAskCNgSJBMIECwSs/Lz8hfUq9tT1hvVW+Mv3VPba9hPydfIL8UnwlPKW8gD2sPYS99n2kvfq9sr3Vfgx+Zf5kvve+i79Hf2a/Ub+Ffzq+3L80fvt/Wr+RACWANX/S//6/eD9Z/7z/pkBdgHVA2MDGwJwAtUBCQIHA7cCDAXwBNAELQVgA0UDCgPQAqoC1wKfAbUBY/86/1H+UP4t/VT9Xvs/+8r5yfkF+hr6W/tQ+wH75/o0+mL6q/yg/N7/r/9jAI8AdgCNAIICTwIcBQQFoAUFBuoFswWlBWkF+wZIB6EIuQh1CSkJ6AvaC1ANvQ10DDYMzQqYCroN9g0WEDwQoAtdCzUFHwU+A5UD8wTXBDEC/AGC+pj6IPVa9bb2hfZx+FL49/Qq9YDwjPDQ8KXwmvSP9Ej2fvaE9nL2x/as9k34UfhZ+n36Lvwh/Fn9N/0U/ST9qfzJ/I39fv3n/7T/fgCxAHb+kP51/UD9/f/m/20CuAI5AjICdwEnAYkBtAEoA2ADCwXaBCoF7wRNA6QD7AEAAlgC/AEXAiICzP8nAHP9SP0//Or7vvsU/Eb7c/uv+kz6K/oe+sj6PfuP/F38Pv3s/I7+3P68AOgAjwE3AcEBsQEIBHIEpQZwBkQFEQW6BOwEiAasBnsIQgjSCbwJmAroCoEMXwzMDKUM/AsYDCUMSwwHDtYNgQ1yDSMHYQdaAkAC5QLCAg4DLQPi/f39EPff9iX1KPWX98H3lPd+9wjz6vJM8G7wcPN/82n3PvfL9tb2S/Vn9ZL3g/fW+rv6f/uc+437lvu3/J38oP2d/WH9ef2//cL95f7F/gn/F/+A/pX+Uf5I/vD/z//AAd8B7AEBAlgBLQHaAdkB3AMABE4FTgVpBDcENwJUAtAB8AGyAo8COgIkAlr/gv9A/VD9GP3m/Mn8y/w9/Gz8Avz5+8z7kfuf+8v7nP2//W//O/8SAP//yAAAATICOQKSA0oDcwSXBH4GogZCBicGDQbpBZ0HvgejCcwJ9Qu1CyAMHQxDC3QL8gnzCQELxwr8DA8NqwrkCtYEpAStAJYAzgH4AX4CjgLy/Mb8W/ZV9lH2ffZF+UH5P/gY+PvzAfS/8u7y1fXC9Tr4C/jT9/n37vYV94b4T/gb+wX7AfxE/KH7nftl/CH8/vwd/ZT8yfxn/Tf9zP6q/tn+E/+G/Zb9Z/4n/oYAkgCVAccBuwGlAR8B9gCyAdEBswPWA8QEmAQQAwEDWQGCAewB9gGuAn8C/gACAe3+H//w/dn9If33/PH8GP3+/B39J/zx+2L7YfsQ/T39sP6m/nb/S//0/xAAPAFcAdQCqAI1BDYE+QUPBmYFbgXbBbsFsQa2BhYINgjFCaoJ6QnmCYcLjAuAC5QLDgr5CXAJZgmlC8ALgQt4C1YFTgVVAU4BFgIxAlQCSQI//Sj92/fx9+L28Pa/+KX4Lfgi+B30SvS38qLyLPUN9Q74Mvgt9zz3UvYj9jr5Q/mA+6/7YPs3+9P7wPt8/aj9UP1P/XP8R/xD/Vf9dP6X/g/+6/3w/N78/vwm/dv+3/7hALYAlwCiACMATADCAakBFQTwA84E/ASPA6AD8AK5Ar4DwwPwAyMEegJhAkQAFwDz/iH/XP5z/lv9Jf07/Dn8QPx2/G38V/wb/PT7pP3D/Yv/qP+VAGsAQwE1AcoC/QKZBIcEZwVPBZAGmwY5BVIFMQUfBacHkQd4CJgIpQieCAQJAQnRCsIK9gkICrcIwAjaCcEJcAp0CvgHBAjPAtoCkQFxAeoB9QFp/4H/iPp4+gT47vd4+I34yffg90n2IPYr9Cz0vvTg9H/2evY49w/3Z/eE9w34J/iv+oX6vfu7+yb7Rvv7+/b7FP7x/cH92f0H/Bj8RP0p/bj+sv6K/aH9+Pz2/E/+OP5V/2T/NQBAAH4BbwH3Ae8BLwJHAt4D0gMVBQgFRgRcBLwCtgIUAwQDPgNMAw0BGgFN/zD/CP4P/mH9ff3b/MH8pfyX/Ev8bvxk/GD8Kf4L/uD/7v/4ABQBewFiAdoCwQIBBC4E+AT3BGQFPwWVBZwF+wQmBS4EFgRwBkQG1gcPCNsI4wjXCaMJ6AnvCdEIBgkLCewI4wu4CwAKOArBBMwE0AGcAZAClgKfAdIBzfyt/I34bfhx95v3qfi2+KD3dPfT9Nj0V/OD88T1pPV4+Gf4hvel9/j2+/ae+YH5Lvw6/Ib7nPs6+yD70/zT/Lb9x/24/LD8XfxP/Jb9p/0h/iH+Nf0l/UX9TP0O/xr/5f/Y/2UAWwCMAacBowKaAm8DXQPOBN0EbwR9BBkDBAOeA5QDSQRqBLQCqAJD/yr/y/7h/hH/H//b/cT9kPyI/Ff8dfwS/Q39qP2K/V3/cf/Z/+v/TgA0APwB9QHHA+ED3wPeA6MDiAPPBOEEGQUoBR0FBwW7BLwEIQYvBsIHvQcFCfsIYApnCpIJlgliCFwI8wjzCHgLeguACX4JQwNHA9oA1ADzAvIC0AHXAVr7Vvs09zP3K/gq+HH5efko9yP3IPQb9Mrz0vP79vz24Pja+En3Rvf39gL3Ovo1+tf8zvwf+yb7z/rU+qH8mPw0/TP9Z/xx/PL87vww/iz+H/0e/fr8Av0l/iD+i/+E/+z/9f9cAFwAowGfAXICcAJ0A34DlASRBAMF+wTWA+EDqQOmA0sERwRAA0MDagBsAK3+rP71/vH+aP5t/i79Lf38+/r7I/wl/H39fP06/zr/kP+O/zL/Nf8eAR4BYwNgA60DsAN7A3wDygTEBPIE9QTJBMwE3QXXBYcGiQbHBsoGLAgrCHcKcgopCS8J9Qb1BosIhAj8CgMLfwh8CNIC0QJ6AXoBQgNDA9wB3QEi/B78E/gY+BH5Dvl++n366vft92n0a/R49HX0QvdA98X4zfhr92f3U/dO9wT6DPpY/Fz8ffty++L65fp9/If8Gv0T/eH83PwI/Q/9tv29/ez83/y6/Lr8b/58/lv/Vf9T/0r/wP/G/yYBMgHjAdMBXANXAwsFHgXiBN0EpwOaA+YD7gMuBTkF6gPeA8kAwwCd/qr+JP8m/wT/+P7+/AH9Vvtg+9f70/vM/cP9YP5m/sL+zf5Z/03/EAENAd4C6gKqA6kDDQQEBHYEdwRjBW0FcQVrBfQF7gVZBmAG+gb/BrAIqgiuCagJcwh9CBQHFgcuCSEJdgp7CjsHRQepAp8CQwJAArIDvAPaANkAwPu4+1n5Xvl7+n/6f/p4+oP3hff49Pn0KfYp9m/4b/jx9/D33fbf9h/4H/iR+pD6LPss+4z6jfrX+tX6TPxN/I38jfzn++X7v/zA/Mr9zP2x/a39WP1X/ar+sP5TAE4AeQB4AG0AcgCOAY4BJAMgA9QD1QM0BDcEWQRWBDUEMwR5BHsEBAQHBEQCQAK7ALkAmf+c/57+oP66/bP9+/z8/EL8Svzc+9f79vz0/CT+J/4Q/xX/rP+l/x8AHgCKAZEB3ALaArYDsgNuA24DggOLA4AEegQPBQsFxwXPBd0F3gXYBtEGQQlBCT8KSApwCGoIQgc/B8UJyAm/CsEKuQa1BtUB0wGrAbABhgOEA78AvAD8+vv6UPhW+H36e/pU+0/70ffW95z0nvQy9jD2ffl6+cv40Pjo9uf2x/fE97r6u/rH+8j7Q/pC+hz6Gvo+/ED8JP0l/f77/ft4/Hf8J/4p/jr+O/5N/Uv9d/53/jsAPAA8AD0A4P/e/9EA0QBmAmcCBgMEA/8D/gMXBBgEqgOsA9gD1QO8A7wDywLNAhgBFgE8ADsAcP9y/7b+tv6t/ar90fzT/B79Hv0Y/hb+sP6x/pL+lP4S/xD/ewB7ACECJAI6AjkCdgJ1AlkDWwOhBKIEwAS+BBEEEgTeBd4FpgenB/gI9wgWCRYJSQhKCLQHswcRCREJiQqICuoG7QZZAlcCoAGfAZUDlwOpAakBW/xZ/MX5xPlH+0v7f/x8/Kf5p/m89r72sPav9nP5cvnn+ej5k/eU94f3hfc0+jb65fvl+6D6n/oy+jL6xvvG+y/9L/1i/GD8D/wR/Hb9df3z/fL9Ef0R/UD9Qf0W/xT/jP+M/27/cP+u/67/AgEAAUoCSwJKA0wD1APSAy0DLQN4A3kD9gP3A1MDUQNUAVQBnACeAEkARwC8/rv+hf2G/Wf9aP24/bb9bv1v/dr93f1v/m3+iP+I/3EAcgAdAR0BkgGQAXUCdgLyA/QDigOIA5gDmAMwBDEEhwWHBYIGgQYYBxkH/gj/CGIJYAnvB+8HcQdzB34KfQqWCpYKvAS9BD8BPwGAA34DrgSuBH7/f/8n+iX6l/qY+of9h/0R/BH8OPc495L1kvV0+HT4D/sO+wz5DfmC9oL2rfit+BP8E/zW+9f7KPoo+sj6yPph/GH8H/wg/Kr7qPtj/GP81fzW/A38DPwH/Af8Xv5e/mL/Y/96/nj+dv54/m0AbgCYApcCFwMXA+wC7ALNAs0CnwOdA5YElwTyA/ED5AHkAcUAxgBNAUwB3gDfAPT+9P66/br9Iv4i/rP+s/7g/t/+uP64/tr+2v4kACQAfQF8AXQBdQEAAQABcQJwAnkDeQOzArMC9QL0AkUERAQ3BTcFjAWMBV0HXQfjCeMJFAkWCZkGlwa9B70HwwvEC7wJuglZAlkCagBqADMEMwRHBEUEZP1l/Zn4mfgc+xv7K/4s/vn6+Pq59bn1YPZg9tf62Prd+9z7Kfgp+Ev3S/c/+z77M/00/UL7Qvse+h761PvU+1/8YPxb+1r7WftZ+wz8Dfz1+/P7QvtD+zL8Mvwa/hr+Xv5e/uv96/3L/sz++QD3AOcC6AJWA1YDOgM5A0gDSQMlBCQE6wTsBOID4QPkAeMBuQC6ABYBFgGxALAAu/67/jj9Ov2D/YH9s/6z/hb/GP+N/o3+o/6i/pEAkgAgAiACtQGzAYgBiQFRA1EDHgQeBE8DTgO3A7cD2wTbBIgFiAUwBi8G/Af7B98I4ghYB1YHXQZbBr8IwQjECsQKUAZNBsUAxwDnAegBXAVZBTwCPALs+u76ifmI+a/9rv0w/jH+3vje+K31rPXz+PT4jvyO/Hn6efqt9q32Jfgl+Hj8efyO/I38Y/lj+TX5Nfng++D7jvyN/CL7Ivv/+gD7HPwa/Jb8l/yA/ID8Xv1c/TL+NP4g/h/+r/6v/vv/+/+kAaUBXwJeApACjwLsAu4CCwMJA7UDtQMgBCEEJwMnA04BTgG8ALoAUQFTAbgAuADI/sf+xP3E/XX+dv6J/4j/wv/B//n++v4c/xz/ygDJAFgCWALbAdwBWgFZAb4CvgKVA5YDVwNXA7EDsQOaBJoETwVPBQ4HDwf2CPYIlgiVCL8GvwaHB4cHswqzCsEJwQnYA9kDxgDGAM8DzgNoBGkEU/5T/jH5MfkN+wz7+f37/WP7ZPsn9yT3HPcd9+D64frS+9H7+vj5+LH3s/eh+qL6Hv0c/RX7F/tI+Un56vrq+tb81vyd+5z7dvp3+rj7uPuK/In83/vf+xH8Evx5/Xj9sv2x/Qr+DP5Y/1j/FAESAYYChwL5AvoCAwMCA3MDcwNWBFgEqQSoBKsDqQPsAe0BKwEsASMBIgGIAIgA5v7n/sn9yf3P/c79TP5N/tz+3P6r/qr+o/6j/o3/jf9pAWkBTgJNAq4BrgHxAfEBpwOoAzEEMQR4A3gD2QPaA4AEgATLBcwFzQfMB2wIbAirBqwGDgYNBv4I/gjSCtIKjgePB1kCVwIvAjACcQVyBbIDsAOc/Jz8g/mE+Tj9OP3j/uL+O/o8+gL2AvYn+Cb4Gvwa/DL7Mvuf95/3y/fL9177Xvup/Kr8avpr+nn5d/lK+0v7efx6/KL7oPsQ+w/7L/wx/DT8M/ya+5j7Zfxm/KD9of39/fv9U/5S/rb/uP9iAWIB1gLVAgMDBAP4AvkCbQNsA/0D/AMeBCAERQNFA8oByAGRAJIA5ADmANsA2gB4/3f//v0A/h/+Hv5l/2P/s/+1/xj/Gf/c/tr+KwArANsB3AE6AjkCLQEtAYoBiwF3A3cDqwOrA+UC5AJVA1UDowSkBB8GHgbNB80H/wcACJQGlAbTBtIGyQnJCZIKkwpXBlUG8QHyAdQC1AJEBUQFdgF1AZ/6n/pU+VT5O/06/Ub9Rv309/T3d/V29RT5FPnX/Nf87/rw+u/37veJ+Yr5rf2t/eb95v2m+qb6UPpQ+pf8l/wQ/RD9+fr6+p36nPrh++H7Wfta+5j6mPoI/Af84/3k/fP99P01/jT+DQAMAIACgQL3A/cDrAOrAxoDGwMCBAMEbAVrBd0E3AR7AnwCmgCZANMA0gCFAYUBHgAfAHv9e/3J/Mn8lf6V/rn/uv+l/qX+qv2q/eT+4/41ATYBKwIrAkwBTAHbANwAfwJ/AjcENwSZA5kDKgMrA2UEZAQ7BTsFQwZEBh8IHgiACIAIRQZFBgsGCwZ1CXUJSwpLClkFWQWIAIcASQJJAiYFJgU1ATUBN/o3+n35ffnz/fP96P3o/aT4pPgo9ij2zPnL+Sz9LP2B+4H7mPiX+Fv5W/mV/JX82/za/HT6dPr3+ff5gfuB+6b7pfuP+pD6AfsB+wP8A/xE+0P75vrn+gL9Av3V/tT+m/6b/pX+lf52AHYAqwKqAroDuwNYA1gD3QLdArYDtgPNBM0ETwRPBAwCDAKGAIYA3gDeAKgBpwFOAE8A3P3c/cX9xf1n/2f/+P/3//T+9P6z/rP+nf+d/woBCQG4AbkBdwF4AWoBagFxAnECpwOnA0YDRgO9A7wDugS5BO4E7wTVBdUF9gf2By4ILwg6BTsFSAVHBSEJIQl3CXgJmQOZA+L/4f8CAwMDHQUdBQMA'
      + 'AgAW+hb6SPtI+/z+/P50/XT9Q/hD+DX3NfcM+wz7M/0z/bD6sPou+C/4FvoW+iD9IP1Y/Fn8xfnF+Z76nvqP/I/8HPwc/Pv6+vq4+7j7gvyC/KT7o/vg++D7bv1u/Qn+Cf6m/ab9p/6n/jUANQA4ATgBKwIrAowCjAKNAo0CQANAA2gEaASKA4oD2QHZAUYBRgF3AXcBSgFKASwALAD6/vr+gf6B/iz/LP/w//D/x//H/+T+5P5o/2j/ZwFnAVYCVgKfAZ8BYwFjAfwC+wIiBCIEtAO0A9YD1gPFBMUESAVIBWAGYAaVB5UH4QbiBgsFCwUYBhgGrgiuCCUHJQeFAoUCnwCfADQDNAOMA4sDsv6y/rf6t/pY/Fj8Ev8S/6X8pfxe+F74cvhy+CD8IPyo/Kj8z/nP+fr4+viE+4T7J/0n/Sn7Kfvj+eP5vPu8+yT9JP2L+4v7iPqI+uv76/u//L/8xPvE+7H7sftb/Vv97v3u/er96v3W/tb+SgBKADIBMgH9Af0BigKKAoUChQI+Az4D+AP4AxoDGgN5AXkBLAEsAYcBhwEDAQMBnf+d//r++v6N/43/0//T/43/jf9g/2D/IgAiABUBFQFxAXEBQAFAAakBqQHFAsUCIgMiA70CvQK2ArYCKAQoBK4ErgRSBFIExwXHBWwHbAdRBlEGewR7BKUGpQb3CPcI9wX3BTkBOQFoAWgBvgS/BNUC1QLA/MD82frZ+pP+k/7T/9P/JPsk+633rfdA+kD6A/4D/lr8Wvzl+OX4vfm9+UP9Q/3M/cz9/Pr8+if6J/or/Cv8Cv0K/WX7ZfvQ+tD6t/u3+877zvtT+1P7P/w//MH9wf1c/Vz9Rf1F/ST/JP8vAS8BagFqAWUBZQErAisCygLKApUDlQOnA6cDUAJQArIAsgD+AP4A1wHXAeMA4wCj/qP+Ef4R/u3/7f/7APsA8P/w/43+jf7C/8L/IQIhApwCnALhAOEAegB6AKYCpgLOA84DywLLAroBugFBA0EDeQR5BJcElwTKBcoF0QbRBrIFsgWNBI0EOgc6B/AI8AiVBZUFNgE2AdIB0gH5BPkEFwMXA0r9Sv3U+tT6Gf4Z/v3//f8u/C781/fX90H5Qflx/XH9GP0Y/Zj5mPkh+SH5VvxW/OD94P0+/D78t/q3+kH7Qfss/Cz8Ifwh/Pv7+/tl+2X7z/rP+i/7L/vN/M38z/3P/RX9Ff34/Pj88v7y/lUBVQG2AbYBVQFVAfIB8gFJA0kDIAQgBI4DjgN8AnwC7gHuAfcB9wGmAaYB5gDmALf/t//1/vX+nv+e/5sAmwA3ADcA3/7f/k//T/8rASsB+QH5AbUAtQAuAC4AtwG3AegC6AKQApACpAGkAawCrALlA+UDVwRXBEcFRwVYBlgG6wXrBbYEtgRJBkkGKAgoCG4GbgZPAk8CdwF3ARoEGgSrA6sDrf6t/jj7OPuO/Y79AgACAFz9XP3i+OL4XPlc+UX9Rf3f/d/9vvq++nX5dfk1/DX8LP4s/vn8+fzO+s76G/sb+1b8VvxD/EP8ePt4+9b61vr/+v/6Pvs++w38Dfyf/J/8vfy9/Br9Gv3A/sD+jQCNAO8A7wA3ATcBKAIoAm4DbgOwA7ADbQNtA/sC+wKcApwCBwIHAn0BfQFcAVwBagBqADH/Mf8M/wz/YwBjAHAAcAAs/yz/1P7U/kMAQwC3AbcBGgEaAWMAYwD5APkAoAKgAiADIANKAkoCVAJUApQDlAOzBLMEeAV4BUEGQQbLBcsF0QTRBLQFtAXTB9MHqAaoBnwCfALWANYAOwM7A8gDyAMY/xj/Xftd+wn9Cf3/////J/4n/vf59/mx+bH5Jf0l/Z3+nf7V+9X72PnY+an7qfs4/jj+Xv1e/br6uvqQ+pD6JPwk/DL8Mvzj+uP6g/qD+hP7E/t1+3X7v/u/+3T8dPwC/QL9qv2q/QT/BP9aAFoAAgECAZABkAFsAmwCCQMJA4cDhwOfA58D7QLtAgwCDALOAc4BzgHOARUBFQHP/8//6/7r/lb/Vv8cABwAxv/G//f+9/4r/yv/aABoAD4BPwHzAPMApwCnAEsBSwFBAkECnwKfAkQCRAJ4AngCQwNDA7sDuwOnBKcE9QX1BSEGIQbYBNgE3gTeBAQHBAdfB18HIwQjBA0BDQEZAhkC+AP4A1oBWgGr/Kv8J/wn/GL/Yv/S/9L/9vv2+4j5iPkA/AD89f71/qH9of1u+m76dfp1+lL9Uv05/jn+1/vX+zL6MvpP+0/7VPxU/K77rvuy+rL60PrQ+mP7Y/vy+/L7qPyo/An9Cf1w/XD9bv5u/g8ADwASARIBWgFaAZwBnAFbAlsCagNqA4kDiQOzArMCzgHOAbsBuwGqAaoBKgEqATkAOQAT/xP/8f7x/r//v/8aABoASv9K/+n+6f7s/+z/UgFSAWMBYwGbAJsAzADMAA4CDgIAAwADVAJUAscBxwGdAp0CqgOqAxcEFwSmBKYEoAWgBYoFigWQBJAEJAUkBf8G/wZTBlMGhgKGApkAmQDpAukClgOWA2X/Zf/V+9X7k/2T/V4AXgBI/kj+U/pT+n76fvoY/hj+0f7R/on7ifu6+br5TvxO/Nr+2v7Z/Nn8CPoI+t/63/or/Sv9k/yT/H76fvqT+pP6LPws/LD8sPwR/BH8RfxF/IP9g/3D/sP+SP9I/7n/uf+9AL0A5QHlAWECYQJfAl8CpAKkAvoC+gLYAtgC7QHtASkBKQEkASQBGQEZAez/7P/W/tb+Uv9S/wsACwC1/7X/5v7m/nb/dv/ZANkAPwE/AYoAigCFAIUA0QHRAZ0CnQL6AfoBNwE3ATECMQJsA2wDhAOEA0kDSQNMBEwE9QX1BZUFlQVHBEcE0wTTBMsGywbBBcEF3wHfAc4AzgDmAuYC3ALcAtT+1P5Y/Fj8K/4r/uD/4P+k/aT9ifqJ+kv7S/sp/in+LP4s/gr7CvtC+kL6Pv0+/cb+xv5C/EL8N/o3+g78Dvz5/fn9oPyg/Ij6iPpX+1f7JP0k/e387fzf+9/7Xvxe/BT+FP7b/tv+3/7f/mn/af/eAN4ABwIHAi4CLgLtAe0BXgJeAmkDaQMSAxIDeQF5AbwAvACPAY8BSwFLAWz/bP9+/n7+R/9H/xUAFQBW/1b/rP6s/lr/Wv/LAMsAMQExAZgAmACtAK0AxQHFAZUClQLvAe8BswGzAZsCmwKWA5YDoQOhA8cDxwMvBS8FuQW5BbAEsAQ3BDcEzQXNBTUGNQZhA2ED9AD0AMIBwgEKAwoDCgEKAbT9tP0r/Sv9KP8o/2v/a//J/Mn87vru+oT8hPyc/pz+Wv1a/dr62vpF+0X7rP2s/cL9wv2j+6P73Prc+kH8Qfwn/Sf9I/wj/Db7NvvB+8H7xfzF/PX89fy8/Lz8Mv0y/UP+Q/79/v3+VP9U/xAAEAAwATABywHLAaMBowHLAcsBkQKRAs4CzgLrAesBIAEgATUBNQE+AT4BeQB5AHT/dP8i/yL/sf+x/xEAEQBs/2z/5P7k/rf/t/8IAQgBEgESAUAAQABkAGQAqQGpAUgCSAKfAZ8BOwE7AT0CPQLPA88D7wPvA3ADcAM/BD8EswWzBbsFuwV8BHwEhASEBEIFQgV3BHcELwIvAh8BHwHoAegBfAF8ASn/Kf95/Xn9Mf4x/v3+/f6x/bH99/v3+zb8Nvyy/bL9ov2i/Tj8OPzE+8T7+/z7/K/9r/2i/KL8pPuk+yz8LPzw/PD8ZPxk/J/7n/vM+8z7k/yT/L78vvx//H/84/zj/Nj92P26/rr+Df8N/5H/kf+VAJUAgwGDAaEBoQF1AXUB/AH8AaECoQJkAmQCXQFdAfAA8ABOAU4BSAFIATkAOQBz/3P/6v/q/3AAcAATABMAav9q/8v/y//PAM8AQAFAAb0AvQCHAIcAUwFTASQCJAIoAigCwwHDAVwCXAJdA10DzgPOA+QD5ANIBEgExwTHBJIEkgRQBFAEYwRjBDoEOgQPAw8DwQHBAaMBowG6AboBlwCXANX+1f5V/lX+Bv8G/+H+4f5y/XL9lvyW/GL9Yv0x/jH+df11/WH8Yfyg/KD8sf2x/Zn9mf1z/HP8FvwW/LT8tPzu/O78Pfw9/Mz7zPs5/Dn8xPzE/JL8kvxj/GP8Af0B/e797v1j/mP+i/6L/kD/QP8zADMAxwDHAMUAxQABAQEBqgGqARACEALHAccBLwEvATsBOwGJAYkBSQFJAWgAaAAaABoAfwB/AJgAmAADAAMAlP+U/ykAKQDQANAAuAC4AE8ATwC0ALQAeAF4AckByQGjAaMB4gHiAboCugIvAy8DZANkA70DvQOFBIUEtQS1BCoEKgQABAAEfQR9BGgEaATLAssCnAGcAdMB0wH+Af4BfQB9AKz+rP6b/pv+X/9f//D+8P5h/WH96/zr/M79zv1l/mX+s/2z/cT8xPwG/Qb96/3r/eL94v3O/M78K/wr/IT8hPzU/NT8RfxF/Kr7qvvM+8z7Mvwy/Ez8TPxj/GP85/zn/Kv9q/1P/k/+0/7T/ov/i/9wAHAAAgECASQBJAFtAW0BCQIJAlECUQK9Ab0BIwEjAVMBUwGSAZIB5ADkAOD/4P/U/9T/WABYADwAPAB4/3j/YP9g/y4ALgDCAMIAiwCLAFUAVQDnAOcAsgGyAc8BzwFnAWcBtgG2AYQChALuAu4CwQLBAv4C/gLnA+cDNwQ3BMIDwgOMA4wDPQQ9BEgESAQcAxwDFgIWAkQCRAJ4AngCNAE0Aaz/rP9v/2//BAAEAGD/YP/l/eX9Vf1V/Qj+CP5f/l/+XP1c/YX8hfz//P/80/3T/V39Xf1X/Ff8Kfwp/M38zfzg/OD8Mvwy/NP70/sa/Br8kPyQ/Ib8hvx1/HX81/zX/MH9wf1X/lf+jP6M/hr/Gv8jACMA+gD6AA4BDgEzATMBywHLAWACYAIJAgkCbgFuAWABYAGZAZkBPwE/AVwAXAD+//7/FwAXACkAKQC1/7X/eP94/7j/uP8oACgAUgBSAEcARwCmAKYAFgEWAU8BTwFkAWQBygHKAUECQQKeAp4CxALEAiADIAPgA+ADRwRHBP8D/wOnA6cDMgQyBIoEigSnA6cDMQIxAvMB8wGJAokC5gHmAfb/9v/a/tr+of+h/wcABwCP/o/+x/zH/EX9Rf2a/pr+Cv4K/lD8UPwX/Bf8fP18/bz9vP12/Hb8jfuN+0H8Qfz+/P78ivyK/Kn7qfut+637iPyI/Oz87PzL/Mv8y/zL/I/9j/1t/m3+Dv8O/3v/e/8CAAIAuQC5AFQBVAHTAdMB+QH5AQoCCgIEAgQCBgIGAscBxwFrAWsBHgEeAbEAsQBRAFEALAAsADMAMwC//7//Yv9i/67/rv86ADoAFwAXALX/tf8eAB4A1QDVACQBJAHbANsA2ADYAI4BjgF4AngClgKWAj4CPgK9Ar0C4QPhA2QEZATPA88DewN7AxIEEgSOBI4EwAPAA2cCZwIPAg8CZgJmAuwB7AFGAEYAJv8m/4D/gP/Q/9D/qf6p/jP9M/1J/Un9Rv5G/hH+Ef7A/MD8Yvxi/F39Xf2//b/92/zb/CP8I/x2/Hb89/z3/Kb8pvwE/AT85vvm+2P8Y/y4/Lj8n/yf/Lj8uPxk/WT9PP48/qv+q/4W/xb/yP/I/5EAkQAPAQ8BYAFgAa0BrQHfAd8B6AHoAakBqQGGAYYBZAFkASMBIwGqAKoAUABQAEcARwAtAC0A3f/d/5L/kv/Y/9j/MgAyAC4ALgDv/+//SQBJABgBGAFGAUYB/wD/ADQBNAEdAh0CogKiAqQCpAKRApECAwMDA/QD9ANiBGIE0gPSAzoDOgPOA84DVARUBIIDggP9Af0BpgGmASkCKQKZAZkB//////X+9f5L/0v/a/9r/3H+cf5B/UH9R/1H/f/9//3P/c/98/zz/Kv8q/xb/Vv9mP2Y/fD88Px1/HX8wfzB/Pz8/Pyb/Jv8YPxg/HT8dPyT/JP8svyy/BP9E/1p/Wn9s/2z/Ur+Sv4C/wL/jP+M//7//v+rAKsALwEvAWUBZQGeAZ4B1QHVAcwBzAGLAYsBVwFXATABMAH3APcAhQCFABUAFQD0//T/BAAEAM//z/9k/2T/e/97/wQABAAyADIA+P/4/xwAHAC2ALYAHQEdARIBEgERAREBkAGQASoCKgJYAlgCZQJlAtkC2QJ1A3UD2wPbA/8D/wPZA9kD0APQAxIEEgQPBA8EOQM5AzgCOAIEAgQCBAIEAhYBFgGO/47/5v7m/jr/Ov8E/wT/wf3B/dz83PyC/YL9VP5U/rH9sf2m/Kb8/vz+/An+Cf7T/dP9sfyx/GX8ZfwY/Rj9QP1A/Wv8a/zt++37Zfxl/Pv8+/zk/OT8z/zP/Fr9Wv0q/ir+vf69/h3/Hf+x/7H/ZABkAAkBCQFFAUUBUgFSAZYBlgHSAdIBjgGOAQUBBQHpAOkA5ADkAH8AfwDn/+f/t/+3/9H/0f/H/8f/lf+V/3b/dv/T/9P/VwBXAGUAZQAnACcAhgCGADMBMwFMAUwBEAEQATwBPAG6AboBDgIOAkMCQwJmAmYCxALEAl8DXwPqA+oD7QPtA6ADoAPOA84DPAQ8BPgD+APLAssCCQIJAhYCFgLMAcwBeAB4ADf/N/8Z/xn/O/87/5r+mv6a/Zr9c/1z/QD+AP4q/ir+oP2g/U/9T/3E/cT9Bf4F/oD9gP0D/QP9KP0o/TX9Nf24/Lj8X/xf/If8h/yv/K/8mvya/KX8pfwh/SH91f3V/VH+Uf6e/p7+MP8w/x8AHwDKAMoA9QD1ABYBFgGLAYsB1AHUAZYBlgElASUB4gDiAM4AzgCVAJUALwAvALz/vP+g/6D/0P/Q/+r/6v/Z/9n/1P/U/yIAIgCXAJcAxwDHAIwAjACKAIoA+AD4ADEBMQHhAOEAtQC1AAoBCgFkAWQBhQGFAacBpwEeAh4CpwKnAgwDDANUA1QDrAOsA9kD2QO3A7cDhgOGA1oDWgP1AvUCHgIeAl4BXgHuAO4AgQCBAJ3/nf+s/qz+X/5f/l3+Xf4H/gf+aP1o/Vf9V/23/bf94f3h/Zv9m/14/Xj9tv22/eX95f3D/cP9T/1P/RL9Ev0q/Sr9Pf09/eD84Pyd/J387vzu/FT9VP1u/W79gP2A/Qf+B/67/rv+Pv8+/4n/if/2//b/fwB/AOUA5QAGAQYB/gD+ABkBGQEtAS0BAAEAAakAqQChAKEApgCmAGkAaQA4ADgAZABkAKcApwCcAJwAkACQAMEAwQAtAS0BYwFjAWwBbAGLAYsB3gHeATECMQI7AjsCRAJEAnACcALNAs0C9wL3Av8C/wIQAxAD9gL2AsICwgLCAsIC1ALUAh8CHwIpASkB9QD1ABkBGQFiAGIALv8u/9/+3/5G/0b/JP8k/y7+Lv6x/bH9L/4v/pH+kf4N/g3+b/1v/bf9t/0u/i7+2P3Y/Tn9Of1B/UH9fP18/Tj9OP3b/Nv87vzu/DD9MP08/Tz9Pv0+/ZP9k/0s/iz+kv6S/sv+y/4+/z7/8//z/3UAdQCbAJsA2ADYAFUBVQGoAagBgwGDAU0BTQFOAU4BTQFNARQBFAGvAK8AZABkADwAPAArACsA9P/0/63/rf+i/6L/uf+5/9L/0v/L/8v/yv/K/9f/1/8GAAYAOQA5ACYAJgD7//v//////0kASQB3AHcAXgBeAFsAWwDMAMwAWAFYAXYBdgGBAYEB7QHtAYsCiwLEAsQCoQKhArcCtwIeAx4DRwNHA+YC5gKaApoCpQKlAnoCegLSAdIBOQE5AQgBCAGxALEA7//v/1n/Wf8v/y//6/7r/mH+Yf4A/gD+8/3z/ev96/26/br9h/2H/YT9hP2b/Zv9pv2m/Zb9lv2H/Yf9kv2S/Zz9nP2R/ZH9gv2C/Yb9hv2C/YL9kv2S/dj92P35/fn97P3s/TX+Nf7d/t3+O/87/z3/Pf+k/6T/YwBjANUA1QDlAOUABwEHAWwBbAHKAcoB5AHkAcQBxAHGAcYB9wH3AQ4CDgL9Af0B7wHvAf8B/wEOAg4CLgIuAlMCUwJfAl8CYwJjAqoCqgIOAw4DEQMRA+4C7gLWAtYCqAKoAmgCaAI1AjUCnQGdAZkAmQAMAAwACwALAKr/qv+N/o3+1/3X/Sz+LP6J/on+8f3x/TL9Mv2T/ZP9fP58/of+h/7Q/dD9yv3K/Zz+nP7W/tb+Fv4W/p79'
      + 'nv3n/ef9B/4H/oT9hP0L/Qv9Jv0m/WX9Zf1r/Wv9df11/d793v1T/lP+pv6m/hv/G/+r/6v/FgAWAE4ATgCeAJ4AAwEDAUgBSAFFAUUBHwEfASABIAE4ATgBHwEfAcIAwgB9AH0AeAB4AH0AfQBKAEoACAAIAPr/+v8YABgAKQApAAEAAQDU/9T/3P/c/wIAAgD2//b/xf/F/7D/sP+t/63/mf+Z/53/nf+0/7T/ov+i/53/nf/r/+v/OwA7AFMAUwCOAI4A8ADwADsBOwFpAWkBngGeAcYBxgHTAdMB7AHsAfAB8AHUAdQBnQGdAY0BjQGJAYkBUQFRARABEAHpAOkA4QDhAMcAxwCTAJMAYwBjAFoAWgBOAE4ACwALANv/2//R/9H/pP+k/0v/S/8a/xr/FP8U/+/+7/6e/p7+df51/oj+iP5//n/+VP5U/kn+Sf5i/mL+hP6E/pr+mv6h/qH+wP7A/gv/C/8//z//RP9E/2T/ZP+l/6X/2f/Z/+f/5//2//b/KAAoAGoAagCmAKYAxgDGANsA2wABAQEBWQFZAZUBlQF8AXwBeQF5AcUBxQENAg0C7AHsAbsBuwHdAd0BJQIlAi8CLwL5AfkB7wHvAS8CLwJiAmICPgI+Ag4CDgITAhMCAgICApABkAEOAQ4BwwDDAFwAXACY/5j/3v7e/qP+o/50/nT+0v3S/Sr9Kv01/TX9nf2d/Xn9ef30/PT8Hv0e/fL98v0m/ib+mP2Y/YL9gv00/jT+df51/tP90/1T/VP9oP2g/fb99v2Y/Zj9Nv02/WP9Y/3M/cz9B/4H/jD+MP5s/mz+xv7G/k7/Tv/I/8j/DgAOAEAAQACSAJIA4wDjAPQA9ADwAPAA9AD0AN0A3QCsAKwAnACcAJ8AnwBwAHAAQQBBAFgAWACXAJcAtgC2AJwAnACuAK4ADAEMAV0BXQFRAVEBNwE3AXABcAGsAawBsQGxAZIBkgGOAY4BqAGoAcYBxgHLAcsBrgGuAbYBtgHfAd8B8gHyAcYBxgGVAZUBnQGdAaIBogFhAWEB8ADwALkAuQC2ALYAfgB+AAIAAgCd/53/nv+e/5H/kf8g/yD/sv6y/rX+tf7S/tL+dP50/v/9//3+/f79Of45/gH+Af5+/X79fv1+/df91/3d/d39jP2M/aD9oP0Q/hD+S/5L/lT+VP6H/of++f75/kb/Rv9v/2//p/+n//X/9f8nACcAQQBBAGcAZwB8AHwAhQCFAKIAogDFAMUAvQC9AK0ArQDAAMAA5ADkAOYA5gDLAMsAvQC9AM0AzQDqAOoA5QDlAMUAxQCuAK4A2gDaAAwBDAECAQIB4wDjAAQBBAFlAWUBnAGcAaEBoQGiAaIB7QHtAUUCRQJWAlYCKQIpAvQB9AH2AfYB/QH9AbkBuQERAREBogCiAK8ArwCPAI8A9f/1/23/bf92/3b/mP+Y/0f/R//F/sX+rv6u/uj+6P7Q/tD+Y/5j/i7+Lv5D/kP+Ov46/vH98f2x/bH9pv2m/ZD9kP1o/Wj9av1q/Zb9lv2i/aL9of2h/er96v14/nj+6f7p/gD/AP8t/y3/x//H/1gAWABjAGMARwBHAIUAhQDrAOsA9AD0AKEAoQCFAIUAtQC1ALgAuABsAGwAOAA4ADIAMgAwADAAGAAYAO7/7v/c/9z/4P/g/93/3f/R/9H/xf/F/63/rf+g/6D/rP+s/6z/rP+c/5z/of+h/77/vv/l/+X/DwAPADkAOQBvAG8AsACwAP8A/wBOAU4BjwGPAcgByAEKAgoCUwJTAoYChgKYApgCjwKPApkCmQKzArMCkgKSAiACIALVAdUBzAHMAYQBhAHeAN4AXABcAD4APgACAAIAev96/wD/AP/0/vT++/77/pb+lv4o/ij+Jf4l/lz+XP4j/iP+sf2x/aD9oP3q/er99/33/Zv9m/18/Xz9v/2//er96v3G/cb9u/27/QL+Av5X/lf+cv5y/oH+gf7O/s7+Of85/3f/d/+O/47/vv++/w4ADgBkAGQAggCCAIsAiwDDAMMAFQEVAUABQAEwATABMwEzAVwBXAGAAYABbQFtAUcBRwFcAVwBhQGFAX4BfgFXAVcBbgFuAa0BrQG5AbkBqgGqAccBxwH2AfYBBAIEAgMCAwIFAgUC9wH3AdEB0QGvAa8BfwF/ARkBGQGeAJ4AXgBeADAAMAC5/7n/Lf8t/wD/AP8T/xP/5v7m/nj+eP5N/k3+lf6V/rv+u/5t/m3+Fv4W/j/+P/6M/oz+SP5I/sX9xf2//b/9GP4Y/vn9+f2K/Yr9iP2I/fb99v1K/kr+QP5A/lb+Vv7P/s/+XP9c/53/nf/E/8T/IQAhAHQAdACaAJoAwwDDAPcA9wDvAO8AvgC+AMYAxgDrAOsAvAC8AGEAYQBKAEoAbABsAGQAZAAnACcAAgACAAgACAAdAB0ACwALAND/0P+q/6r/tf+1/8D/wP+G/4b/Sf9J/0r/Sv9q/2r/Zf9l/zv/O/86/zr/cf9x/7P/s//F/8X/zv/O/xYAFgB7AHsAtAC0AMcAxwD7APsARQFFAWwBbAFrAWsBbQFtAYgBiAGLAYsBYgFiATwBPAFCAUIBRQFFARABEAHZANkA4QDhAPgA+ADUANQAnQCdAJ0AnQC0ALQAmQCZAFoAWgA5ADkAHwAfAO3/7f/E/8T/nf+d/1r/Wv8f/x//Kv8q/yr/Kv/y/vL+2v7a/gH/Af8f/x//Bv8G//z+/P4j/yP/Tf9N/1f/V/9D/0P/Tf9N/4b/hv+2/7b/oP+g/4T/hP/D/8P/DQANAAUABQDq/+r/CgAKAE8ATwBnAGcAVwBXAF8AXwCNAI0AsACwALQAtADAAMAA3gDeAA0BDQElASUBLAEsAVMBUwGAAYABiQGJAZABkAG8AbwB4AHgAfIB8gH0AfQB8wHzAQcCBwIHAgcCyAHIAWIBYgEhASEB/wD/AJYAlgDQ/9D/Sf9J/03/Tf8d/x3/W/5b/tD90P3+/f79Nf41/uD94P1q/Wr9h/2H/QH+Af4f/h/+vv2+/Y79jv3t/e39Nf41/uz97P2P/Y/9tf21/e397f3U/dT9v/2//fD98P0d/h3+K/4r/nf+d/7X/tf+Dv8O/y3/Lf97/3v/5//n/ycAJwA7ADsASABIAI0AjQDDAMMAtAC0AJMAkwCnAKcAzADMALQAtACYAJgApgCmAL0AvQC2ALYAvwC/AOUA5QDmAOYAxgDGAM4AzgACAQIB9wD3ALIAsgCpAKkA5QDlAP8A/wDcANwAzgDOAAMBAwFGAUYBVQFVAUsBSwFzAXMBswGzAcoBygHIAcgB1wHXAe4B7gHRAdEBiQGJAWABYAFKAUoB7ADsAFIAUgABAAEA+f/5/7f/t/8n/yf/zf7N/uv+6/79/v3+n/6f/kD+QP5e/l7+qf6p/ob+hv4u/i7+K/4r/mP+Y/5p/mn+P/4//i/+L/43/jf+Rv5G/ln+Wf5o/mj+eP54/pn+mf7V/tX+Ev8S/0j/SP9w/3D/qP+o//L/8v83ADcAYABgAGwAbACVAJUA1QDVAPYA9gDgAOAA1gDWAPsA+wAWARYBCgEKAe0A7QD4APgAHwEfASQBJAEYARgBLAEsAUIBQgE9AT0BPQE9AU4BTgFTAVMBSwFLAU0BTQFkAWQBfAF8AXQBdAFvAW8BhAGEAY8BjwFqAWoBOgE6ASIBIgH9AP0AsACwAEYARgAPAA8A9//3/6z/rP8x/zH/9/73/hT/FP/2/vb+mP6Y/nT+dP6m/qb+sv6y/m7+bv5Q/lD+f/5//pv+m/5q/mr+P/4//lX+Vf57/nv+bv5u/kr+Sv5W/lb+j/6P/qL+ov6S/pL+uf65/gf/B/8r/yv/Nv82/23/bf+7/7v/5v/m//D/8P8RABEAQgBCAFkAWQBSAFIATQBNAFUAVQBQAFAATwBPAEsASwBCAEIAPgA+AEwATABeAF4AWgBaAFkAWQBlAGUAeQB5AIgAiAB/AH8AdQB1AIoAigCtAK0ArgCuAKAAoAC9AL0A8wDzAAoBCgEQARABMgEyAWoBagGMAYwBowGjAb8BvwHaAdoB3QHdAdQB1AHRAdEBvAG8AY0BjQFBAUEBAwEDAdsA2wCaAJoAKQApAMn/yf+5/7n/mf+Z/zL/Mv/X/tf+2v7a/uz+7P6n/qf+U/5T/lL+Uv58/nz+X/5f/hX+Ff79/f39Hf4d/if+J/75/fn91/3X/e/97/0T/hP+E/4T/hD+EP40/jT+cf5x/qf+p/7U/tT+DP8M/1j/WP+c/5z/2f/Z/x8AHwBZAFkAegB6AKUApQDlAOUABwEHAQ0BDQEZARkBPQE9AV4BXgFiAWIBWwFbAV8BXwGEAYQBmwGbAYkBiQF5AXkBkQGRAagBqAGQAZABewF7AXgBeAF0AXQBawFrAWEBYQFXAVcBSQFJAUABQAFBAUEBLgEuAfkA+QDQANAAwgDCAJcAlwA8ADwA7f/t/8P/w/+e/57/Vv9W/wT/BP/f/t/+3P7c/sP+w/6K/or+dP50/or+iv6T/pP+af5p/lX+Vf5u/m7+a/5r/kT+RP4z/jP+Uv5S/lX+Vf41/jX+M/4z/mL+Yv6M/oz+jv6O/qP+o/7l/uX+JP8k/zr/Ov9S/1L/k/+T/9T/1P/n/+f/6P/o/xAAEABRAFEAZgBmAEsASwBXAFcAlACUAKYApgCDAIMAggCCAK8ArwC+AL4AowCjAKYApgDFAMUAwQDBAK4ArgCxALEAwwDDAMAAwACvAK8AsgCyAMkAyQDaANoA0wDTAOIA4gAIAQgBLQEtAT8BPwFMAUwBdwF3AaYBpgGtAa0BpwGnAb8BvwHCAcIBmgGaAXoBegFiAWIBHwEfAcEAwQCSAJIAdwB3ABYAFgCY/5j/cv9y/3z/fP84/zj/xf7F/qf+p/7N/s3+v/6//mb+Zv46/jr+af5p/oD+gP5C/kL+BP4E/iD+IP5H/kf+JP4k/vr9+v0b/hv+Tv5O/kX+Rf5L/kv+j/6P/sn+yf7S/tL++/77/l3/Xf+c/5z/rf+t/+D/4P86ADoAcgByAIkAiQCyALIA6gDqABQBFAEqASoBNwE3AU0BTQFvAW8BfQF9AW4BbgFuAW4BhQGFAYQBhAFsAWwBYQFhAWQBZAFTAVMBPgE+AT4BPgE7ATsBJwEnAR4BHgEqASoBHwEfAQ0BDQELAQsB9AD0AMYAxgCmAKYAjgCOAFAAUAAGAAYA0f/R/6P/o/9w/3D/N/83/wT/BP/b/tv+w/7D/rf+t/6j/qP+iP6I/ob+hv6T/pP+iP6I/nT+dP57/nv+iv6K/oL+gv53/nf+fP58/o7+jv6f/p/+p/6n/q3+rf7E/sT+6P7o/gT/BP8Q/xD/KP8o/1z/XP+D/4P/o/+j/8//z/8CAAIAJQAlAEUARQB2AHYAkwCTAJgAmACqAKoAyADIAMwAzADEAMQAzADMANMA0wDTANMA2gDaANsA2wDQANAA2ADYAO0A7QDpAOkA1QDVAN0A3QD7APsA/AD8AOoA6gDtAO0AAQEBAQ4BDgEVARUBFwEXARoBGgElASUBOAE4ATQBNAEbARsBDQENAQEBAQHkAOQAswCzAH4AfgBAAEAACQAJAN//3/+p/6n/Vv9W/wr/Cv/4/vj+9P70/rn+uf5p/mn+Xf5d/n/+f/56/nr+Q/5D/ib+Jv5R/lH+f/5//mv+a/5D/kP+Wv5a/pr+mv6w/rD+nP6c/qb+pv7g/uD+EP8Q/yH/If85/zn/Zv9m/5f/l//J/8n/9v/2/xkAGQA6ADoAbQBtALEAsQDgAOAA7gDuAAUBBQFLAUsBjgGOAZsBmwGXAZcBuwG7AfgB+AELAgsC7wHvAeAB4AH7AfsBBAIEAtgB2AGmAaYBmwGbAY8BjwFTAVMBCgEKAeUA5QDMAMwAiwCLADYANgAAAAAA3v/e/6b/pv9i/2L/K/8r/wH/Af/d/t3+vv6+/pr+mv5t/m3+V/5X/mb+Zv5g/mD+L/4v/h/+H/5L/kv+X/5f/jf+N/4j/iP+XP5c/pD+kP5//n/+b/5v/qr+qv71/vX+Cf8J/wv/C/80/zT/fP98/67/rv/B/8H/2//b/w8ADwBAAEAAVwBXAGgAaACLAIsAsgCyAL4AvgDOAM4A9wD3ABUBFQEaARoBLQEtAVgBWAFoAWgBVQFVAVcBVwFxAXEBZwFnATsBOwEnAScBMgEyARwBHAHpAOkA1gDWANsA2wDPAM8AsQCxAJ8AnwCYAJgAkACQAHwAfABWAFYANAA0ACcAJwARABEA3//f/7H/sf+f/5//jP+M/2b/Zv9N/03/Q/9D/zD/MP8f/x//Hv8e/xv/G/8E/wT/6/7r/u7+7v7w/vD+zv7O/rT+tP6//r/+yv7K/sL+wv7A/sD+1f7V/vj++P4a/xr/Mf8x/0//T/+B/4H/sf+x/9X/1f/z//P/FgAWADgAOABWAFYAcwBzAIkAiQCRAJEAoACgAMYAxgDiAOIA4QDhAOcA5wAFAQUBIQEhASsBKwEnAScBIgEiASoBKgEvAS8BHQEdAQgBCAEDAQMBAgECAfgA+ADiAOIA0gDSANMA0wDNAM0AqwCrAIoAigB4AHgAXABcADIAMgADAAMA1v/W/7X/tf+T/5P/YP9g/zb/Nv8q/yr/G/8b//f+9/7k/uT+7P7s/u3+7f7Z/tn+zf7N/t/+3/7t/u3+4f7h/tv+2/7r/uv+/P78/gL/Av8M/wz/IP8g/zL/Mv9F/0X/Xv9e/3r/ev+T/5P/pv+m/7//v//i/+L/9//3//////8PAA8ALQAtAEUARQBJAEkATQBNAGgAaACMAIwAmgCaAKIAogC9AL0A2ADYAO0A7QD8APwA+AD4AO8A7wD5APkA+AD4ANUA1QCyALIArQCtAKwArACQAJAAbABsAGcAZwB4AHgAcQBxAFIAUgBJAEkAVwBXAEsASwAqACoAEAAQAP3//f/j/+P/vv++/5v/m/+B/4H/Zv9m/0n/Sf85/zn/Mv8y/yb/Jv8Z/xn/Gf8Z/yb/Jv8o/yj/HP8c/x3/Hf8w/zD/OP84/y7/Lv80/zT/S/9L/1r/Wv9d/13/bP9s/4r/iv+p/6n/vv++/9L/0v/t/+3/DgAOACUAJQA1ADUARwBHAFUAVQBlAGUAcwBzAHsAewCIAIgAlgCWAKMAowCxALEAvAC8AMYAxgDRANEA1QDVANQA1ADQANAAzwDPAMgAyAC0ALQAogCiAJwAnACTAJMAegB6AGcAZwBnAGcAZwBnAFYAVgBEAEQAQABAAD8APwArACsAEQARAP/////q/+r/0v/S/7f/t/+W/5b/ev96/2v/a/9f/1//Rv9G/zT/NP88/zz/Rf9F/zn/Of8u/y7/Of85/0X/Rf89/z3/Nf81/0D/QP9M/0z/Uf9R/1n/Wf9o/2j/fv9+/5r/mv+v/6//wf/B/93/3f/8//z/EAAQABYAFgAkACQAPAA8AEcARwBBAEEASABIAGAAYABuAG4AcgByAH8AfwCUAJQAqACoALgAuAC8ALwAvQC9AMYAxgDMAMwAwQDBAKwArACjAKMAogCiAJUAlQB8AHwAcwBzAHcAdwBvAG8AXQBdAFcAVwBXAFcASgBKADgAOAAnACcAGQAZAP/////h/+H/zf/N/7r/uv+Y/5j/d/93/2//b/9q/2r/Tv9O/zT/NP86/zr/Sv9K/0P/Q/8u/y7/OP84/1j/WP9b/1v/UP9Q/1b/Vv9p/2n/df91/3X/df93/3f/i/+L/6T/pP+u/67/sv+y/8f/x//k/+T/9P/0//7//v8PAA8AIQAhACoAKgA2ADYARgBGAE8ATwBRAFEAXABcAHEAcQB+AH4AfgB+AIYAhgCYAJgApACkAKUApQCiAKIAnQCdAKAAoACgAKAAlgCWAIIAggB5AHkAfQB9AHcAdwBeAF4ATQBNAFIAUgBOAE4AOAA4ACIAIgAdAB0AFgAWAPv/+//g/+D/z//P/8H/wf+v/6//m/+b/4r/iv+E/4T/fP98/3T/dP9x/3H/b/9v/2v/a/9t/23/dP90/3H/cf9r/2v/cf9x/3//f/+D/4P/gf+B/4z/jP+f/5//pv+m/6r/qv+//7//1P/U/9n/2f/Y/9j/6//r//r/+v/2//b/9//3/wMAAwAQABAAFAAUABYAFgAgACAAMQAxAD0APQBLAEsAVwBXAGUA'
      + 'ZQB1AHUAfAB8AH4AfgCFAIUAjgCOAIYAhgB8AHwAfQB9AHwAfABuAG4AYwBjAGUAZQBdAF0ATwBPAEoASgBMAEwAQgBCADMAMwArACsAIwAjABYAFgAKAAoA/P/8/+T/5P/V/9X/0f/R/8H/wf+k/6T/mP+Y/57/nv+Y/5j/hP+E/37/fv+K/4r/h/+H/33/ff+C/4L/iv+K/4r/iv+O/47/mf+Z/6P/o/+q/6r/sP+w/7//v//O/87/1v/W/9v/2//n/+f/8//z//j/+P/7//v//v/+/wQABAAJAAkACQAJAAoACgAWABYAHQAdACEAIQArACsAMgAyADYANgA7ADsAQwBDAEkASQBKAEoARwBHAEsASwBVAFUAUgBSAEcARwBGAEYAUABQAFIAUgBKAEoAQABAAEUARQBKAEoAPgA+AC8ALwAqACoAKQApABwAHAANAA0AAQABAPn/+f/u/+7/3//f/9b/1v/V/9X/zv/O/8P/w//A/8D/vv++/7//v/+3/7f/r/+v/7D/sP+z/7P/rv+u/6v/q/+z/7P/vf+9/8H/wf/B/8H/zf/N/9z/3P/g/+D/4P/g/+n/6f/1//X/9v/2//L/8v/2//b/AQABAAAAAAD9//3/BQAFAA8ADwAPAA8ADQANABYAFgAcABwAHAAcABsAGwAfAB8AHwAfAB8AHwAgACAAIAAgACEAIQAlACUAKwArAC4ALgAwADAAMwAzADgAOAA4ADgAOAA4ADUANQAoACgAJQAlACQAJAAbABsAEgASABEAEQAOAA4ABQAFAP////8DAAMAAwADAPf/9//w//D/8f/x/+7/7v/f/9//1f/V/9P/0//T/9P/zf/N/8X/xf/H/8f/zf/N/9D/0P/N/83/0f/R/9r/2v/g/+D/2//b/9r/2v/h/+H/3//f/9f/1//Y/9j/4P/g/9v/2//a/9r/5v/m/+7/7v/s/+z/8v/y//z//P8DAAMABAAEAP////8DAAMACgAKAAkACQAGAAYACQAJABAAEAAXABcAFgAWABQAFAAdAB0AIgAiABsAGwAYABgAHwAfABwAHAATABMAEwATABgAGAAZABkAFQAVABUAFQAYABgAHwAfAB8AHwAbABsAHQAdAB0AHQAWABYAEAAQAAwADAAFAAUAAAAAAPv/+//4//j/8//z/+//7//s/+z/6//r/+3/7f/r/+v/6P/o/+f/5//r/+v/6v/q/+b/5v/n/+f/6//r/+3/7f/n/+f/5//n/+7/7v/u/+7/5v/m/+P/4//j/+P/5P/k/+P/4//j/+P/4//j/+P/4//o/+j/6//r/+//7//x//H/8v/y//b/9v/5//n/+f/5//n/+f/6//r/AAAAAAUABQAFAAUABgAGAA4ADgAVABUAEwATABUAFQAdAB0AHgAeABkAGQAYABgAGwAbABkAGQAVABUAFQAVABUAFQATABMAEgASABMAEwAUABQAEgASAA4ADgAPAA8AEAAQAA4ADgAKAAoABQAFAAMAAwAEAAQABAAEAP7//v/6//r//v/+/wAAAAD7//v/+f/5//3//f8AAAAA/f/9//3//f/+//7//f/9//7//v/7//v/9//3//b/9v/3//f/8P/w/+n/6f/r/+v/6v/q/+P/4//j/+P/5//n/+b/5v/n/+f/6v/q/+r/6v/p/+n/7f/t/+//7//t/+3/7v/u//H/8f/0//T/9P/0//b/9v/8//z/AQABAAIAAgAFAAUACgAKAA0ADQAOAA4AEAAQABEAEQAQABAAFQAVABUAFQASABIAFQAVABcAFwAYABgAGQAZABgAGAAUABQAEwATABQAFAARABEADAAMAAoACgAHAAcABgAGAAYABgADAAMABwAHAAsACwAIAAgABwAHAAoACgAIAAgAAQABAP3//f/7//v/9f/1/+3/7f/l/+X/5P/k/+n/6f/j/+P/3v/e/+P/4//o/+j/5P/k/+H/4f/m/+b/6//r/+n/6f/l/+X/5//n/+//7//y//L/7//v/+//7//1//X/+v/6//j/+P/4//j//P/8//3//f/6//r/+f/5//z//P///////////wIAAgAHAAcACwALAA4ADgAUABQAFgAWABYAFgAXABcAFwAXABIAEgAPAA8ADgAOAAkACQADAAMAAwADAAQABAABAAEAAwADAAUABQAIAAgACQAJAAQABAABAAEAAQABAP7//v/5//n/9P/0//L/8v/1//X/8//z/+//7//x//H/9v/2//f/9//z//P/9P/0//b/9v/4//j/9f/1//P/8//2//b/9//3//f/9//2//b/+P/4//z//P/9//3//f/9//7//v8BAAEA//////7//v8BAAEAAQABAP////8AAAAAAQABAAMAAwACAAIAAwADAAQABAAGAAYABgAGAAYABgAGAAYABQAFAAUABQAEAAQAAQABAAIAAgAFAAUABAAEAAMAAwAEAAQABQAFAAMAAwAAAAAAAAAAAP///////////f/9//z//P/+//7//v/+//3//f8AAAAAAgACAAMAAwADAAMAAgACAAIAAgACAAIAAQABAP7//v/9//3/AAAAAAAAAAD9//3//P/8//7//v/+//7//v/+//7//v/+//7/AQABAAAAAAD9//3//f/9/////////////f/9//z//P/7//v/+//7//z//P/3//f/9P/0//b/9v/2//b/8v/y/+//7//z//P/9f/1//L/8v/0//T/+v/6//z//P/8//z//P/8//7//v8AAAAAAAAAAP3//f/4//j/+f/5//n/+f/2//b/9P/0//X/9f/3//f/+P/4//j/+P/5//n/+//7//v/+//8//z//v/+//3//f/+//7/AAAAAAEAAQABAAEABAAEAAYABgAHAAcABwAHAAYABgAEAAQABAAEAAUABQAEAAQAAAAAAP3//f//////AgACAAEAAQD9//3//v/+/wIAAgABAAEA//////7//v////////////3//f/8//z//f/9//7//v8BAAEAAAAAAAIAAgAFAAUABwAHAAkACQAIAAgABQAFAAQABAADAAMAAQABAP3//f/7//v//P/8//3//f/9//3//P/8//z//P/9//3//f/9//z//P/7//v/+v/6//f/9//1//X/9f/1//T/9P/1//X/9v/2//f/9//6//r//f/9//7//v//////AQABAAAAAAD+//7///////7//v/8//z//v/+//7//v/9//3//////wMAAwAFAAUABQAFAAUABQAGAAYACAAIAAcABwAAAAAA/v/+///////9//3/+f/5//j/+P/7//v//v/+////////////AwADAAcABwAGAAYAAwADAAMAAwAFAAUABwAHAAYABgAGAAYACAAIAAkACQAIAAgACgAKAAoACgAIAAgABgAGAAcABwAFAAUAAAAAAP3//f/9//3//f/9//v/+//5//n/+f/5//v/+//8//z/+f/5//j/+P/5//n/9//3//P/8//x//H/7//v//D/8P/w//D/7//v/+//7//x//H/9P/0//f/9//5//n/+v/6//z//P/9//3//v/+//7//v/+//7//////wAAAAACAAIABAAEAAQABAAGAAYACQAJAAkACQAIAAgABQAFAAIAAgAAAAAA/f/9//v/+//5//n/+P/4//j/+P/5//n/+f/5//n/+f/7//v////////////8//z//f/9/wAAAAAAAAAA/////wAAAAABAAEAAwADAAYABgAIAAgACAAIAAoACgAMAAwADgAOAA8ADwAMAAwACwALAAwADAALAAsABwAHAAUABQAFAAUABgAGAAYABgACAAIAAAAAAAEAAQAAAAAA/f/9//r/+v/6//r/+f/5//j/+P/2//b/9//3//j/+P/3//f/9v/2//f/9//3//f/9P/0//T/9P/1//X/8//z//L/8v/y//L/8v/y//X/9f/3//f/9//3//f/9//6//r//f/9//z//P/5//n/+//7//3//f/8//z/+v/6//v/+//9//3//v/+////////////AAAAAAQABAAEAAQAAwADAAMAAwAEAAQABQAFAAUABQAEAAQABQAFAAYABgAGAAYACAAIAAkACQAJAAkACQAJAAoACgALAAsACAAIAAQABAAEAAQABAAEAAEAAQD+//7//f/9//7//v/8//z/+//7//v/+//7//v/+//7//r/+v/4//j/9//3//f/9//2//b/9P/0//P/8//1//X/9v/2//T/9P/0//T/9//3//f/9//1//X/9f/1//b/9v/3//f/9v/2//f/9//6//r/+//7//z//P/9//3/AQABAAMAAwAEAAQABAAEAAIAAgADAAMABAAEAAMAAwABAAEAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAAAAAP/////9//3//P/8//v/+//5//n/+P/4//n/+f/5//n/+f/5//n/+f/6//r//P/8//z//P/8//z///////////8AAAAAAQABAAMAAwAEAAQABQAFAAcABwAHAAcACAAIAAYABgAGAAYABwAHAAYABgAGAAYAAwADAAMAAwAGAAYABQAFAAQABAAEAAQABQAFAAUABQAEAAQAAQABAAEAAQACAAIA//////v/+//8//z//P/8//v/+//7//v//P/8//v/+//6//r/+//7//3//f/7//v/+P/4//r/+v/9//3//P/8//n/+f/4//j/+//7//v/+//5//n/+f/5//z//P/+//7//v/+//z//P/9//3/AQABAP///////////v/+/wAAAAACAAIAAAAAAP7//v//////AQABAAEAAQABAAEAAwADAAQABAAEAAQABAAEAAUABQAIAAgACgAKAAsACwAMAAwACwALAAsACwAMAAwACwALAAkACQAGAAYABAAEAAMAAwD+//7/+//7//v/+//7//v/+P/4//X/9f/1//X/9//3//j/+P/z//P/8//z//b/9v/3//f/9f/1//T/9P/2//b/9f/1//b/9v/3//f/9f/1//T/9P/2//b/+f/5//f/9//0//T/9f/1//n/+f/4//j/9v/2//j/+P/7//v//f/9//z//P/8//z//////wMAAwACAAIAAAAAAAAAAAADAAMAAQABAP////////////////////////////////7//v/+//7//////wAAAAD/////AAAAAAEAAQACAAIAAwADAAEAAQABAAEABAAEAAUABQAFAAUABQAFAAYABgAHAAcACQAJAAgACAAIAAgACQAJAAgACAAHAAcABgAGAAUABQAFAAUAAgACAP/////+//7//v/+//v/+//5//n/+f/5//j/+P/4//j/+P/4//j/+P/4//j/+f/5//n/+f/5//n/+v/6//r/+v/6//r/+f/5//b/9v/2//b/9//3//b/9v/z//P/8//z//X/9f/2//b/9//3//f/9//5//n/+//7//3//f/9//3//v/+//////8BAAEAAQABAP//////////AAAAAAAAAAABAAEAAAAAAAAAAAACAAIAAwADAAMAAwADAAMAAwADAAQABAAGAAYABwAHAAcABwAHAAcACAAIAAoACgALAAsACwALAAoACgALAAsADAAMAAoACgAIAAgABgAGAAYABgAFAAUAAQABAP///////////v/+//3//f/6//r/+f/5//r/+v/5//n/+P/4//f/9//5//n/+f/5//f/9//3//f/+P/4//j/+P/4//j/9//3//f/9//4//j/9//3//X/9f/2//b/9//3//f/9//3//f/9//3//r/+v/7//v/+P/4//n/+f/9//3//v/+//z//P/8//z//v/+/////////////v/+//3//f/9//3//f/9//3//f/8//z//P/8//7//v/+//7//f/9//////8AAAAAAAAAAAIAAgADAAMABAAEAAQABAAFAAUABQAFAAUABQAGAAYABgAGAAYABgAHAAcACAAIAAcABwAHAAcACAAIAAkACQAIAAgABwAHAAcABwAFAAUABAAEAAQABAADAAMAAgACAAIAAgABAAEA//////7//v/8//z/+//7//v/+//7//v/+v/6//v/+//6//r/+f/5//j/+P/3//f/9//3//b/9v/0//T/9P/0//T/9P/0//T/9P/0//P/8//y//L/8v/y//T/9P/3//f/9v/2//X/9f/2//b/+v/6//3//f/7//v//P/8//////////////////////8AAAAAAAAAAAEAAQABAAEAAgACAAQABAAFAAUABQAFAAYABgAHAAcABwAHAAcABwAJAAkACAAIAAcABwAHAAcABwAHAAcABwAGAAYABgAGAAUABQAEAAQABAAEAAUABQAEAAQABAAEAAIAAgACAAIAAgACAAEAAQAAAAAA//////7//v/+//7//v/+//3//f/6//r/+//7//v/+//6//r/+f/5//r/+v/6//r/+v/6//n/+f/3//f/9//3//f/9//2//b/8//z//H/8f/y//L/9f/1//T/9P/y//L/8//z//b/9v/6//r/+f/5//f/9//6//r//v/+//3//f/6//r//P/8//7//v/9//3//P/8//3//f/+//7////////////+//7//v/+//////8BAAEAAgACAAMAAwADAAMAAwADAAIAAgACAAIABAAEAAUABQAEAAQABAAEAAUABQAFAAUAAwADAAIAAgAEAAQABQAFAAQABAAFAAUABQAFAAUABQAFAAUABwAHAAgACAAIAAgACQAJAAgACAAIAAgABwAHAAYABgAEAAQAAwADAAIAAgD//////v/+//3//f/8//z/+v/6//j/+P/3//f/9v/2//f/9//2//b/9v/2//X/9f/1//X/9f/1//P/8//z//P/8//z//X/9f/1//X/9f/1//X/9f/2//b/9v/2//b/9v/2//b/+P/4//r/+v/7//v/+v/6//r/+v/9//3////////////+//7/AgACAAQABAAEAAQABQAFAAUABQAHAAcACQAJAAgACAAHAAcABwAHAAcABwAIAAgABwAHAAcABwAGAAYABAAEAAYABgAGAAYABQAFAAMAAwAFAAUABgAGAAQABAAEAAQABAAEAAMAAwADAAMAAwADAAEAAQD+//7//v/+//3//f/8//z/+v/6//n/+f/5//n/+f/5//n/+f/4//j/+P/4//f/9//1//X/9v/2//j/+P/3//f/9f/1//X/9f/4//j/+f/5//f/9//4//j/+v/6//r/+v/5//n/9//3//j/+P/5//n/+v/6//r/+v/5//n/+//7//3//f///////f/9//3//f8BAAEAAgACAAAAAAD/////AQABAAQABAAEAAQAAQABAAIAAgAFAAUABgAGAAIAAgABAAEABAAEAAYABgAFAAUABAAEAAQABAACAAIAAgACAAAAAAD/////AAAAAAIAAgADAAMAAQABAAEAAQACAAIABAAEAAMAAwADAAMABAAEAAMAAwADAAMAAQABAAEAAQAAAAAAAAAAAP7//v/8//z//P/8//z//P/7//v/+f/5//n/+f/5//n/+f/5//j/+P/3//f/9f/1//b/9v/5//n/+P/4//f/9//3//f/+f/5//v/+//7//v/+v/6//r/+v/7//v/+//7//v/+//6//r/+//7//3//f///////v/+//3//f/+//7//v/+//////8AAAAAAAAAAAAAAAACAAIABAAEAAYABgAHAAcACQAJAAsACwANAA0ACgAKAAcABwAIAAgACAAIAAgACAAFAAUAAwADAAIAAgACAAIAAQABAP///////////f/9//v/+//6//r//P/8//7//v/8//z/+//7//z//P/8//z/+//7//n/+f/4//j/9//3//n/+f/4//j/9//3//f/9//6//r/+v/6//b/9v/1//X/+P/4//j/+P/z//P/8//z//j/+P/7//v//P/8//z//P//////AwADAAUABQACAAIAAQABAAIAAgAAAAAA/f/9//7//v8AAAAA/v/+//3//f//////AQABAAIAAgADAAMABQAFAAUA'
      + 'BQADAAMAAgACAAMAAwAEAAQABQAFAAMAAwACAAIABAAEAAUABQACAAIAAAAAAP/////+//7//v/+//3//f/+//7//f/9//3//f/+//7//////wAAAAAAAAAAAAAAAAAAAAABAAEA//////3//f/+//7//f/9//z//P/6//r/+v/6//b/9v/0//T/9v/2//b/9v/1//X/9f/1//f/9//5//n//f/9///////9//3//f/9//7//v////////////7//v//////AQABAAIAAgABAAEAAwADAAQABAACAAIA//////3//f/8//z//f/9//z//P/5//n//P/8//////8BAAEAAwADAAYABgAJAAkADAAMAAwADAALAAsACQAJAAYABgACAAIA/v/+//z//P/6//r/+v/6//v/+//9//3//////wEAAQADAAMAAQABAP/////6//r/9v/2//f/9//4//j/+f/5//3//f8AAAAAAgACAAkACQAIAAgAAQABAP3//f/8//z/+f/5//L/8v/s/+z/7//v//n/+f/5//n/+P/4//n/+f/3//f/9v/2//X/9f/1//X/9//3//v/+///////BwAHAA0ADQALAAsACQAJAAcABwAHAAcABQAFAP/////7//v/AAAAAAUABQAJAAkACgAKAAIAAgD9//3//v/+//n/+f/w//D/7v/u//L/8v/7//v/AwADAAcABwAMAAwAEQARABIAEgANAA0ABQAFAP7//v///////v/+//z//P/8//z//////wIAAgACAAIAAAAAAPr/+v/2//b/8f/x/+v/6//n/+f/6v/q/+7/7v/y//L//P/8/wMAAwAGAAYACgAKABEAEQARABEACwALAAYABgAAAAAA+v/6//T/9P/y//L/9P/0//f/9//5//n/+v/6//f/9//0//T/8//z//H/8f/u/+7/8P/w//T/9P/7//v/BgAGAA8ADwAUABQAFgAWABgAGAAXABcADwAPAAQABAD+//7//////wAAAAAEAAQABwAHAAcABwD/////9//3//T/9P/v/+//6P/o/+L/4v/q/+r/+v/6/wcABwAJAAkACwALABUAFQAXABcABgAGAPf/9//6//r//f/9//n/+f/8//z/BwAHAA4ADgANAA0ACgAKAAgACAAAAAAA8//z/+r/6v/l/+X/5f/l/+v/6//2//b//////wQABAAFAAUAAwADAP/////y//L/5//n/+j/6P/v/+//7v/u//j/+P8LAAsAEQARABAAEAAYABgAHQAdAA0ADQD6//r/8//z//T/9P/x//H/7f/t//P/8//7//v/BAAEAAkACQAKAAoABQAFAP/////5//n/9P/0//P/8//1//X/+f/5/wUABQAZABkAJQAlACkAKQAnACcAIQAhABUAFQAIAAgA9v/2/+X/5f/d/93/3P/c/+f/5//y//L/8P/w/+j/6P/v/+////////v/+//l/+X/4P/g//z//P8RABEAFgAWAB8AHwA6ADoASwBLADkAOQAbABsABgAGAPX/9f/V/9X/v/+//77/vv/H/8f/1v/W//H/8f8HAAcAAgACAPT/9P/r/+v/5P/k/9n/2f/V/9X/5P/k/wMAAwAkACQAQgBCAFcAVwBWAFYARQBFACwALAAKAAoA6v/q/87/zv+6/7r/wv/C/+H/4f/3//f//P/8/wcABwAYABgAGQAZAAMAAwDt/+3/6P/o/+3/7f/2//b/AwADABIAEgAeAB4AKwArAC8ALwAbABsAAQABAO3/7f/j/+P/2v/a/9T/1P/Z/9n/7P/s//z//P/6//r/9P/0//H/8f/t/+3/4//j/+T/5P/6//r/EgASABsAGwAjACMANAA0ADcANwArACsAHAAcAAgACADx//H/3//f/9f/1//U/9T/2v/a/+n/6f/+//7/CAAIAAMAAwD5//n/9f/1/+//7//h/+H/1P/U/9//3//8//z/DgAOABUAFQAqACoAQABAADkAOQAgACAAEQARAAwADAD8//z/5//n/93/3f/X/9f/3//f//L/8v///////f/9//3//f8HAAcADgAOAAAAAADi/+L/1P/U/+L/4v/7//v/BQAFAAgACAAiACIASgBKAFMAUwBBAEEAOQA5ACoAKgACAAIA4f/h/97/3v/Y/9j/yf/J/8X/xf/V/9X/6//r//X/9f/w//D/6P/o/+//7//1//X/5f/l/8z/zP/e/97/DQANACAAIAAfAB8AMwAzAFAAUABLAEsALQAtAAoACgDy//L/3//f/8r/yv++/77/xf/F/9j/2P/f/9//6v/q/wMAAwASABIABgAGAP////8RABEAFgAWAAIAAgD2//b/CQAJAB4AHgAqACoAOgA6AEMAQwA1ADUAGwAbAA0ADQD/////4f/h/7v/u/+q/6r/vv++/9X/1f/b/9v/4P/g//3//f8aABoAHQAdABAAEAAOAA4AGgAaABsAGwAEAAQA9//3/wQABAAPAA8ABAAEAPr/+v8BAAEABgAGAPf/9//a/9r/zf/N/9X/1f/a/9r/2f/Z/+b/5v8HAAcAKgAqADgAOAAtAC0AGgAaAAkACQD8//z/7f/t/9T/1P/K/8r/8v/y/x0AHQAcABwAFAAUAB8AHwAfAB8A/v/+/93/3f/S/9L/0//T/9v/2//6//r/GgAaAB4AHgAgACAAJgAmAB4AHgAEAAQA7P/s/+H/4f/n/+f/9P/0/+7/7v/s/+z/BQAFACQAJAAXABcA/P/8/w4ADgArACsAFQAVAOb/5v/t/+3/DgAOAAUABQDj/+P/4//j//n/+f/w//D/2P/Y/9L/0v/m/+b/+P/4/wIAAgATABMAKAAoADQANAAqACoAGAAYABEAEQAHAAcA8P/w/+f/5//8//z/CgAKAP////8AAAAAGAAYABQAFADh/+H/wf/B/8z/zP/R/9H/vf+9/7v/u//m/+b/GAAYAC4ALgAmACYAJgAmADcANwA6ADoAHwAfAAYABgAIAAgA/////+3/7f/2//b/FwAXABIAEgDn/+f/3f/d/+v/6//X/9f/rv+u/6v/q//H/8f/4f/h//v/+/8XABcAMAAwADcANwA3ADcAOwA7AEEAQQAwADAADAAMAPj/+P8HAAcAEgASAPL/8v/Z/9n/6P/o//z//P/s/+z/0v/S/8//z//Z/9n/4P/g/+P/4//z//P/CAAIABkAGQAsACwAQgBCAEoASgA7ADsAKwArAB8AHwASABIA/P/8/+b/5v/Y/9j/1f/V/9f/1//T/9P/z//P/8//z//Q/9D/1v/W/+r/6v/1//X/6f/p/+v/6/8MAAwAJAAkABgAGAATABMALgAuAD4APgAkACQAAwADAP////8GAAYA9//3/93/3f/W/9b/4v/i/+P/4//X/9f/2v/a//X/9f8QABAAGQAZACkAKQA4ADgAKgAqABUAFQASABIAEwATAAUABQD2//b/8v/y//v/+/8EAAQABAAEAAEAAQDz//P/4f/h/9v/2//k/+T/4f/h/9D/0P/U/9T/9v/2/w4ADgACAAIA+f/5/w8ADwAtAC0AKwArABMAEwALAAsAFgAWABoAGgACAAIA7//v/wAAAAAWABYABQAFAOj/6P/s/+z/AgACAAMAAwD2//b/7//v/+v/6//t/+3/9//3//X/9f/g/+D/2v/a//T/9P8VABUAHgAeABsAGwAjACMAJgAmABkAGQALAAsAAQABAPH/8f/n/+f/7f/t//r/+v/8//z/9f/1//f/9//+//7//f/9/+3/7f/X/9f/yP/I/9D/0P/s/+z/+//7//j/+P8FAAUALgAuAEMAQwAvAC8ADgAOAAgACAAWABYAGAAYAAgACAD7//v/BQAFABYAFgAQABAA7P/s/8//z//N/83/0v/S/8v/y/+9/73/zP/M//n/+f8eAB4AJAAkAC4ALgA7ADsAMgAyACAAIAATABMAAgACAO3/7f/t/+3//////xMAEwAdAB0AGwAbAA0ADQDw//D/3v/e/9H/0f+y/7L/oP+g/8b/xv/3//f/BgAGAA8ADwAnACcANQA1ACoAKgAVABUACQAJAAcABwAOAA4AEwATAAIAAgD0//T/BgAGABsAGwAIAAgA5v/m/+j/6P/5//n/+P/4/+r/6v/e/97/zv/O/83/zf/b/9v/5v/m//D/8P/+//7/DgAOABoAGgApACkAMAAwACUAJQAWABYAHQAdACoAKgAXABcA9f/1/+b/5v/r/+v/6P/o/9z/3P/e/97/7f/t//v/+/8BAAEABAAEAAMAAwD6//r/6//r//D/8P8MAAwAGgAaAA8ADwAUABQAMQAxADsAOwAmACYAEAAQAAoACgD/////5v/m/8r/yv/A/8D/x//H/9X/1f/j/+P/6v/q/+7/7v/0//T/+//7//3//f/7//v/+f/5/wQABAAfAB8AKwArAB8AHwAQABAAFAAUABEAEQD1//X/4f/h/+r/6v/1//X/8v/y//v/+/8QABAAFQAVAAMAAwD0//T/9//3//z//P/6//r/+P/4/wcABwAiACIAMQAxACQAJAAOAA4AAgACAPL/8v/Y/9j/yP/I/8L/wv/A/8D/0P/Q//D/8P///////P/8/wkACQAjACMALgAuACsAKwAqACoAKgAqACgAKAAkACQAEgASAPX/9f/l/+X/3//f/9L/0v/F/8X/xv/G/9D/0P/g/+D/9f/1///////0//T/9//3/xoAGgAxADEAKgAqADEAMQBLAEsAUABQADcANwAcABwADwAPAPj/+P/K/8r/pP+k/63/rf+8/7z/sv+y/7L/sv/S/9L/9f/1//v/+/8FAAUAKgAqAEgASABAAEAAKgAqAC4ALgA/AD8APQA9AB4AHgADAAMA/f/9//n/+f/r/+v/1v/W/73/vf+n/6f/q/+r/8D/wP/H/8f/wP/A/87/zv8CAAIAMgAyAEIAQgA+AD4ARwBHAGMAYwBvAG8AUgBSACEAIQADAAMA7//v/9f/1//I/8j/wv/C/7P/s/+o/6j/wv/C/+f/5//v/+//4v/i/+r/6v8IAAgAHAAcAB4AHgAbABsAKQApAEAAQABMAEwARQBFADkAOQAwADAAFgAWAOz/7P/O/87/xf/F/77/vv+z/7P/r/+v/8D/wP/j/+P//f/9/wIAAgAJAAkAFwAXABwAHAAVABUAEAAQABoAGgAmACYAIwAjACAAIAAcABwADQANAPP/8//W/9b/w//D/7v/u/+6/7r/xf/F/9v/2//s/+z/+f/5/xQAFAAvAC8AMAAwACMAIwAmACYANwA3ADUANQAgACAAGQAZAB0AHQANAA0A8P/w/93/3f/f/9//4//j/9b/1v/M/8z/2f/Z/+n/6f/r/+v/7P/s//b/9v8FAAUAFAAUAB4AHgAmACYAKgAqADAAMAAtAC0AFAAUAPb/9v/p/+n/5f/l/+H/4f/f/9//3v/e/+X/5f/s/+z/5v/m/9z/3P/h/+H//P/8/wkACQAHAAcADwAPABwAHAAdAB0AIQAhACkAKQAfAB8ABgAGAPf/9//z//P/5v/m/9D/0P/M/8z/2f/Z/+r/6v8AAAAAFAAUABoAGgAXABcAEwATABEAEQAMAAwA+f/5/+v/6//0//T/EAAQACgAKAAgACAACAAIAAcABwAJAAkA6f/p/8D/wP+5/7n/xf/F/87/zv/g/+D/AAAAABUAFQAYABgAJAAkADAAMAAXABcA+f/5/wEAAQARABEACQAJAAYABgAYABgAIAAgABMAEwABAAEA7v/u/9j/2P/Q/9D/2v/a/+D/4P/n/+f/BgAGACEAIQAcABwAFgAWAB8AHwAdAB0ABQAFAPP/8//0//T/+v/6//////8FAAUABgAGAAQABAD+//7/8v/y/9z/3P/P/8//1v/W/+T/5P/6//r/DgAOAA8ADwAJAAkAFAAUACMAIwAYABgA+//7//H/8f////////////X/9f/7//v/CAAIAAAAAADq/+r/5P/k/+7/7v/3//f/+//7/wgACAARABEACwALAAoACgAVABUAHQAdABgAGAALAAsABAAEAAMAAwD8//z/7f/t/93/3f/g/+D/8P/w/+7/7v/a/9r/1//X/+7/7v8CAAIAAwADAP3//f8BAAEAEwATACQAJAAeAB4ABQAFAPr/+v8NAA0AIgAiABoAGgAKAAoAEAAQABYAFgAHAAcA8//z/+b/5v/W/9b/0P/Q/93/3f/y//L/AAAAAAkACQASABIADwAPAPz//P/s/+z/5f/l/+v/6//+//7/BgAGAAIAAgAPAA8AJQAlAB8AHwD+//7/7f/t//T/9P/t/+3/3v/e/+j/6P/8//z/AQABAAUABQAIAAgA/v/+//D/8P/r/+v/7v/u//f/9//+//7/BAAEAAoACgASABIAFQAVAAsACwAGAAYAEgASABEAEQD+//7//v/+/wkACQD4//j/3P/c/+H/4f/6//r//P/8/+z/7P/y//L/BgAGAAUABQD1//X/8v/y//7//v8GAAYAAAAAAAQABAAZABkAJwAnAB8AHwAPAA8AAgACAPX/9f/n/+f/5v/m//L/8v/y//L/5//n/+7/7v/9//3/9P/0/9n/2f/T/9P/6f/p//v/+//+//7/BQAFABUAFQAjACMALAAsAC4ALgAiACIAEgASAA0ADQAOAA4ABAAEAPT/9P/x//H//////wgACAABAAEA9P/0/+3/7f/n/+f/4P/g/9n/2f/a/9r/5f/l//j/+P8JAAkAEAAQABMAEwAfAB8AKAAoACAAIAAUABQADQANAAUABQD7//v/8//z/+X/5f/S/9L/0f/R/+7/7v8CAAIA+P/4//H/8f8BAAEAEQARAA4ADgD+//7/9f/1//v/+/8IAAgAFAAUABsAGwAgACAAJAAkAB8AHwASABIAAQABAO7/7v/Z/9n/z//P/9P/0//d/93/6f/p/+//7//2//b/AgACAAkACQAEAAQAAgACAAoACgARABEAFQAVAB0AHQAiACIAFwAXAAIAAgD3//f/7v/u/+P/4//g/+D/4v/i/+T/5P/w//D//v/+//3//f/t/+3/6P/o//T/9P/+//7/BAAEABAAEAAbABsAHQAdAB4AHgAdAB0AFgAWAA4ADgAIAAgA+f/5/+X/5f/e/97/4v/i/+P/4//e/97/5P/k//b/9v8DAAMABQAFAAAAAAD+//7/BAAEAAYABgAEAAQABgAGABYAFgAhACEAFwAXAAAAAADw//D/8P/w//X/9f/y//L/6v/q/+z/7P8AAAAAEAAQAAMAAwDu/+7/8//z/wMAAwAGAAYA/v/+//7//v8EAAQACAAIABMAEwAcABwAFgAWAAcABwD/////+f/5/+T/5P/W/9b/3f/d/+j/6P/s/+z/8v/y//////8KAAoADwAPAAwADAABAAEA+//7/wIAAgANAA0AEAAQAA0ADQAOAA4ACgAKAAQABAAEAAQA/P/8//T/9P/4//j/AAAAAAAAAAD3//f/9P/0//D/8P/l/+X/4P/g/+b/5v/s/+z/9//3/xEAEQAlACUAIwAjABwAHAAZABkACQAJAO7/7v/c/9z/2//b/+f/5//2//b/BAAEAA8ADwAZABkAIAAgABoAGgAKAAoA/f/9//r/+v/z//P/7//v//f/9//+//7//v/+/wMAAwAOAA4ACgAKAP3//f/3//f/9v/2/+//7//n/+f/5f/l/+X/5f/r/+v/+P/4/wYABgAJAAkABgAGAAYABgAGAAYADgAOABsAGwAfAB8AFgAWAAYABgABAAEA/v/+//D/8P/h/+H/4v/i//L/8v8DAAMAAgACAPn/+f/7//v/AAAAAPf/9//p/+n/7P/s//j/+P8DAAMADQANACAAIAAoACgAFgAWAAkACQALAAsAAgACAPD/8P/o/+j/5//n/+P/4//h/+H/6P/o/+r/6v/n/+f/7//v//f/9//+//7/BwAHAA8ADwAUABQAHQAdACoAKgAqACoAIAAgACAAIAAWABYA8//z/9P/0//N/83/2v/a/9//3//d/93/5v/m//X/9f//////AQABAAIAAgD6//r/8P/w//X/9f8DAAMACwALAAoACgALAAsAFgAWABsAGwAYABgAFAAUABIA'
      + 'EgAPAA8AAAAAAOn/6f/Y/9j/2P/Y/+P/4//t/+3/+f/5/xAAEAAfAB8AHQAdABcAFwAQABAABgAGAP7//v/+//7/+f/5/+7/7v/x//H/+f/5//n/+f/0//T/8//z//D/8P/n/+f/5P/k/+j/6P/s/+z/9P/0/wEAAQAOAA4AFAAUABMAEwAUABQAFgAWABgAGAAUABQACAAIAP////8CAAIAAwADAP3//f/8//z///////f/9//r/+v/7f/t//f/9//5//n/9v/2//b/9v/3//f/+P/4//////8JAAkADwAPAA0ADQAGAAYAAwADAP3//f/1//X/8f/x/+z/7P/w//D//f/9/wAAAAD7//v//f/9/wgACAANAA0ADAAMAAoACgD/////8P/w//H/8f/4//j/9f/1//D/8P/8//z/CwALAA8ADwAPAA8AEAAQABEAEQAGAAYA/P/8//v/+//8//z/+v/6//n/+f/3//f/8f/x/+z/7P/u/+7/9P/0//n/+f/7//v/+//7//3//f8DAAMAAgACAPv/+//5//n//v/+//////8BAAEACQAJAA4ADgAJAAkABQAFAAcABwAEAAQA+v/6//P/8//5//n///////7//v/+//7/AQABAAAAAAD3//f/+P/4/wMAAwAJAAkA/P/8/+7/7v/2//b/AAAAAPz//P/x//H/8v/y//z//P8JAAkAEgASAA4ADgAMAAwADQANAAYABgD7//v/9P/0//D/8P/w//D/9v/2//7//v8JAAkACgAKAAMAAwABAAEA9v/2/+P/4//h/+H/8v/y/wQABAALAAsADgAOABQAFAAIAAgA8//z/+//7//3//f/AAAAAAEAAQAEAAQAEAAQABMAEwADAAMA8P/w/+r/6v/q/+r/7f/t//T/9P8AAAAADQANAAkACQD7//v/8P/w/+z/7P/x//H/+P/4//7//v8IAAgAFgAWABkAGQANAA0A//////7//v8AAAAAAAAAAP////8CAAIACQAJAAsACwAHAAcA+f/5/+z/7P/k/+T/4//j/+z/7P/3//f/AQABABEAEQAdAB0AGwAbABAAEAD/////9f/1//j/+P/9//3//P/8//r/+v/8//z//f/9//3//f/5//n/8//z//H/8f/z//P/+v/6/wEAAQADAAMABAAEAAMAAwABAAEA9//3/+//7//7//v/CQAJAA4ADgAPAA8AEAAQABAAEAAEAAQA+f/5//P/8//y//L/7P/s/+n/6f/w//D/9v/2//n/+f/3//f/+f/5//////8GAAYABQAFAP3//f/7//v/AAAAAAMAAwADAAMABAAEAAYABgAJAAkADQANAAsACwAFAAUAAwADAAEAAQD9//3/9f/1//H/8f/v/+//7f/t/+r/6v/s/+z/+P/4/wAAAAAEAAQABwAHAAcABwAHAAcABgAGAAgACAAHAAcACAAIAAsACwALAAsABAAEAPv/+//0//T/6//r/+n/6f/v/+//9v/2//r/+v/9//3/AgACAAMAAwD4//j/7//v//b/9v/8//z/AAAAAAkACQAUABQAGQAZABcAFwAVABUADAAMAAAAAAD3//f/7//v/+j/6P/i/+L/6v/q//r/+v//////AQABAAAAAAD6//r/+P/4//z//P/7//v/8//z//P/8//6//r/AAAAAAUABQALAAsADwAPABEAEQAVABUAFAAUAAoACgD8//z/9v/2//T/9P/w//D/6v/q/+v/6//1//X//P/8/wIAAgABAAEA///////////+//7/AAAAAAMAAwAGAAYAAwADAAQABAAKAAoAEQARAA0ADQADAAMA+//7//n/+f/z//P/5v/m/+D/4P/n/+f/9v/2///////+//7////////////5//n/9v/2//z//P8BAAEABQAFAA0ADQAWABYAEwATAAoACgADAAMA/P/8//X/9f/y//L/8v/y/+3/7f/y//L//////wQABAACAAIABQAFAAgACAAEAAQAAAAAAAIAAgAEAAQAAAAAAAEAAQAFAAUAAAAAAPr/+v/5//n/9f/1//D/8P/w//D/9v/2/wIAAgAGAAYABAAEAAEAAQD6//r/8//z//L/8v/2//b/+//7/wIAAgAKAAoAEQARABQAFAAPAA8ABwAHAP3//f/2//b/9f/1//b/9v/0//T/9//3//////8DAAMAAQABAP////8CAAIAAwADAAAAAAD5//n/9P/0//b/9v/6//r/+P/4//n/+f8AAAAABwAHAAYABgD/////+f/5//L/8v/v/+//9P/0//v/+//6//r//f/9/woACgANAA0ACAAIAAAAAAD4//j/+//7/wIAAgAJAAkABQAFAAEAAQAEAAQABQAFAP/////6//r/+f/5//j/+P/4//j/+P/4//X/9f/z//P/+P/4//7//v/7//v/9//3//v/+/////////////3//f/4//j/9//3//////8NAA0AEAAQAAoACgAKAAoABwAHAP3//f/3//f/+f/5//j/+P/2//b//f/9/wYABgAGAAYAAwADAAQABAAFAAUAAwADAP3//f/2//b/7f/t/+7/7v/4//j//f/9//n/+f/9//3/BwAHAAgACAADAAMAAwADAAEAAQD7//v/9//3//f/9//0//T/9P/0//f/9///////BgAGAAcABwAFAAUAAAAAAP7//v8BAAEAAgACAAEAAQAFAAUADQANABEAEQAHAAcA/P/8//f/9//z//P/8f/x//T/9P/4//j//P/8/wIAAgADAAMA+//7//P/8//t/+3/6f/p/+v/6//3//f/BQAFAAoACgAFAAUABAAEAAcABwAFAAUAAAAAAAAAAAAGAAYACgAKAAwADAAHAAcA/f/9//b/9v/1//X/9v/2//T/9P/z//P/+P/4/wAAAAAGAAYAAwADAPz//P/6//r/+//7//v/+//6//r/+f/5/wAAAAAEAAQAAQABAP////8EAAQADQANAA0ADQAJAAkABgAGAP7//v/1//X/7//v/+j/6P/l/+X/7f/t//n/+f//////AgACAAUABQAKAAoADAAMAAIAAgD8//z//v/+/wQABAAHAAcABgAGAAQABAAHAAcABwAHAP/////2//b/8//z//b/9v/5//n//P/8/wMAAwAGAAYAAwADAPz//P/1//X/8//z//T/9P/2//b//P/8/woACgAQABAACwALAAEAAQD8//z/+f/5//P/8//0//T/+//7/////////////v/+//v/+//3//f/8v/y//L/8v/3//f/+//7/wAAAAAFAAUACgAKAA4ADgAMAAwABgAGAAcABwALAAsACgAKAAMAAwAAAAAAAAAAAP//////////+v/6//T/9P/y//L/+//7//v/+//x//H/7P/s//H/8f/4//j/9v/2//T/9P/1//X/+P/4/wEAAQALAAsAEgASABMAEwATABMAEgASAAgACAD7//v/8//z//L/8v/x//H/8v/y//T/9P/6//r/AQABAAQABAABAAEA/v/+//z//P/9//3//////wAAAAD+//7//////wMAAwAHAAcACAAIAAQABAD8//z/+f/5//r/+v/8//z/+v/6//n/+f/4//j/8f/x/+r/6v/n/+f/7v/u//v/+/8CAAIACAAIAA4ADgAUABQAEgASAAgACAD//////////wUABQAGAAYABgAGAAoACgALAAsABQAFAPz//P/0//T/8f/x//L/8v/2//b/+P/4//j/+P/8//z/AQABAAAAAAD7//v/9//3//T/9P/1//X/+//7/wAAAAAGAAYACQAJAAgACAAHAAcABQAFAAEAAQD8//z/+P/4//n/+f8BAAEABQAFAAQABAD9//3/9f/1//X/9f/3//f/9v/2//j/+P//////BwAHAAkACQAFAAUAAwADAAUABQAFAAUAAwADAAEAAQADAAMABAAEAAIAAgD8//z/9v/2//L/8v/x//H/8//z//X/9f/1//X/+P/4//3//f8CAAIAAQABAPz//P/8//z//////wEAAQACAAIAAwADAAUABQAJAAkACwALAAcABwAGAAYACwALAAwADAAHAAcA//////j/+P/y//L/7P/s/+f/5//o/+j/9P/0/wIAAgALAAsADAAMAAMAAwD7//v/8//z/+r/6v/o/+j/7v/u//f/9/8FAAUAFwAXABwAHAAXABcAEwATAA8ADwAIAAgA/v/+//b/9v/3//f//P/8//3//f/3//f/7f/t/+f/5//n/+f/7f/t//L/8v/5//n/AwADABEAEQAWABYADQANAAMAAwD2//b/9v/2//3//f8FAAUADAAMAA8ADwARABEACwALAAMAAwD3//f/7v/u/+j/6P/p/+n/9P/0//v/+//6//r/+f/5//v/+//7//v/+P/4//b/9v/9//3/BwAHABEAEQAWABYAEQARAA0ADQAOAA4ACgAKAPv/+//z//P/8//z//P/8//z//P/9f/1//X/9f/0//T/9//3//n/+f/6//r/9v/2//j/+P//////BAAEAAkACQALAAsACQAJAAYABgAMAAwADwAPAAkACQACAAIA/v/+//v/+//3//f/9P/0/+7/7v/q/+r/7//v//X/9f/4//j/+P/4//v/+/8CAAIACQAJABEAEQAWABYAFwAXABIAEgAJAAkA//////P/8//q/+r/6v/q/+7/7v/x//H/9P/0//r/+v/8//z//////wAAAAD6//r/+v/6/wQABAARABEAEwATAA8ADwAOAA4ADQANAAkACQACAAIA/f/9//v/+///////AgACAP7//v/1//X/7P/s/+X/5f/f/9//3v/e/+n/6f/1//X/AAAAAA0ADQAXABcAFgAWABAAEAAJAAkABgAGAAgACAAIAAgABAAEAAEAAQACAAIAAQABAPv/+//1//X/9P/0//f/9//4//j/8v/y/+z/7P/s/+z/8v/y//X/9f/2//b//P/8/wsACwAXABcAGAAYABUAFQATABMADgAOAAkACQAGAAYAAwADAP3//f/3//f/7//v/+f/5//i/+L/3v/e/97/3v/n/+f/9//3/wAAAAAFAAUACgAKAAsACwAJAAkABQAFAAYABgAJAAkADQANABEAEQASABIADwAPAAcABwABAAEA+//7/+7/7v/m/+b/5//n//D/8P/1//X/8//z//X/9f/9//3/BQAFAAUABQAEAAQAAQABAAEAAQAFAAUACQAJAAgACAADAAMABAAEAAQABAD/////9//3//L/8v/y//L/9v/2//3//f8AAAAAAAAAAAIAAgABAAEA+//7//X/9f/1//X/+v/6/wEAAQAKAAoAEQARAA0ADQAEAAQA/P/8//b/9v/y//L/8//z//n/+f//////AwADAAUABQAFAAUA/v/+//f/9//4//j//////wgACAALAAsACAAIAAUABQABAAEA/P/8//f/9//1//X/+f/5/wAAAAAAAAAA/P/8//f/9//x//H/8f/x//H/8f/4//j/BgAGAA8ADwATABMAEQARAAoACgADAAMA/////wAAAAABAAEAAQABAAMAAwADAAMA+//7//D/8P/p/+n/5v/m/+v/6//2//b/BAAEAA0ADQANAA0ACgAKAAYABgD//////f/9/wEAAQAEAAQACAAIABEAEQAQABAAAwADAO//7//l/+X/5f/l/+X/5f/s/+z/+f/5/wIAAgAHAAcACgAKAAIAAgD5//n/+P/4//v/+/8BAAEABgAGAAwADAAPAA8ACQAJAAMAAwD9//3/+f/5//n/+f/8//z//P/8//j/+P/3//f/9//3//L/8v/u/+7/9P/0/wAAAAAIAAgADgAOABEAEQAPAA8ACAAIAP/////5//n/9v/2//b/9v/5//n/+//7//r/+v/4//j/9v/2//T/9P/0//T/+f/5//////8CAAIABAAEAAgACAAJAAkAAgACAPz//P/8//z/AAAAAAQABAAEAAQABAAEAAQABAABAAEA+v/6//X/9f/y//L/8f/x//T/9P/4//j/+f/5//z//P8AAAAABQAFAAwADAAPAA8AEQARABEAEQAOAA4ABgAGAPv/+//2//b/9f/1//f/9//4//j/+//7//n/+f/y//L/6v/q/+f/5//r/+v/7//v//n/+f8DAAMADwAPABUAFQARABEACwALAAcABwANAA0AFAAUABkAGQAWABYACgAKAP/////0//T/5v/m/9v/2//d/93/6f/p//b/9v/8//z/+//7//r/+v/0//T/8v/y//f/9/8AAAAADgAOABoAGgAgACAAHgAeABYAFgALAAsAAQABAPv/+//1//X/8//z//P/8//2//b/9f/1/+r/6v/h/+H/4P/g/+j/6P/z//P/+f/5/wQABAAQABAAFQAVABUAFQATABMADwAPAAsACwAKAAoADAAMAA0ADQAJAAkAAwADAPr/+v/x//H/6f/p/+f/5//l/+X/5v/m/+3/7f/1//X/+v/6//3//f8DAAMABwAHAAsACwAPAA8AEQARABAAEAAOAA4ACgAKAAIAAgD8//z/+f/5//b/9v/z//P/8P/w//L/8v/3//f/+P/4//X/9f/2//b/9//3//f/9//5//n/+v/6//7//v8IAAgAEQARABUAFQAXABcAFAAUAA0ADQACAAIA9P/0//D/8P/0//T/9f/1//T/9P/3//f/+f/5//b/9v/1//X/9f/1//n/+f//////BQAFAAkACQAHAAcABAAEAAEAAQAAAAAAAAAAAAIAAgAKAAoAEgASAA0ADQAFAAUA+P/4/+3/7f/q/+r/6f/p/+r/6v/w//D/+f/5//3//f8AAAAA//////////8BAAEAAgACAAkACQAOAA4ADwAPAA4ADgAIAAgABAAEAP7//v/6//r/+v/6//r/+v/5//n/+v/6//v/+//6//r/+v/6//f/9//z//P/9P/0//b/9v/6//r/AgACAAcABwANAA0ADwAPAA4ADgALAAsACQAJAAUABQD+//7/+v/6//j/+P/4//j/9v/2//P/8//w//D/8f/x//j/+P/+//7/AAAAAP////8AAAAAAwADAAUABQAEAAQABQAFAAoACgAPAA8AEAAQAAoACgADAAMA/P/8//f/9//2//b/8v/y//L/8v/x//H/8v/y//H/8f/u/+7/7f/t//H/8f/5//n/AQABAAwADAASABIAEgASABAAEAALAAsABgAGAAEAAQAAAAAAAAAAAP7//v/9//3/+//7//T/9P/x//H/8//z//j/+P/6//r/+v/6//z//P//////AAAAAP7//v8AAAAAAgACAAcABwANAA0ADAAMAAoACgAFAAUAAQABAP/////+//7/+v/6//T/9P/x//H/8f/x//L/8v/y//L/9P/0//7//v8LAAsADgAOAAgACAAEAAQA//////7//v/9//3//f/9/wAAAAAEAAQABwAHAAUABQD+//7/9P/0//P/8//0//T/9v/2//v/+///////AQABAPr/+v/3//f/+P/4//v/+/8BAAEABgAGAAoACgAMAAwADQANAAgACAD/////9//3//X/9f/7//v//v/+//////8AAAAA/P/8//j/+P/1//X/9//3//r/+v//////BAAEAAYABgAGAAYAAgACAP3//f/6//r//f/9/wIAAgAGAAYACQAJAAcABwABAAEA+f/5//L/8v/w//D/8v/y//T/9P/3//f//f/9//3//f/6//r/9v/2//v/+/8FAAUADgAOABcAFwAbABsAGAAYABAAEAABAAEA8v/y/+3/7f/x//H/+v/6/wAAAAABAAEA//////j/+P/p/+n/4P/g/9//3//q/+r//////w8ADwAXABcAFQAVAA4ADgAGAAYA/f/9//v/+/8EAAQADgAOABUAFQAVABUABwAHAPj/+P/r/+v/4v/i/+L/4v/p/+n/8v/y//3//f8GAAYABQAFAAIAAgD/////AwADAAgACAAKAAoADwAPABEAEQAPAA8ABwAHAAEAAQD8//z/9//3//L/8v/v/+//9P/0//j/+P/5//n/9//3//f/9//2//b/9v/2//P/8//1//X//f/9/wUA'
      + 'BQALAAsADQANAAwADAAKAAoACgAKAAYABgADAAMAAAAAAPz//P/8//z/+v/6//b/9v/z//P/9//3//3//f///////P/8//b/9v/1//X/9//3//z//P8AAAAABAAEAAkACQAMAAwABQAFAPv/+//z//P/8v/y//3//f8GAAYACwALAAoACgAEAAQAAAAAAPz//P/1//X/8v/y//n/+f8BAAEABgAGAAIAAgD8//z/9//3//T/9P/3//f//f/9/wIAAgAGAAYABwAHAAMAAwD+//7/+P/4//z//P8BAAEAAwADAAYABgAHAAcABgAGAAMAAwAAAAAA+f/5//b/9v/1//X/9f/1//T/9P/y//L/9P/0//f/9//+//7/BAAEAAoACgAKAAoABgAGAAIAAgAAAAAAAAAAAAMAAwAJAAkADAAMAAwADAAFAAUA+v/6/+//7//q/+r/7P/s//P/8//5//n//f/9///////8//z/+f/5//f/9//5//n/AgACABAAEAAZABkAFQAVAAsACwAAAAAA+v/6//b/9v/1//X/+v/6/wIAAgAEAAQAAAAAAPj/+P/w//D/7P/s/+3/7f/y//L/+f/5/wEAAQAGAAYACAAIAAgACAAIAAgACQAJAAkACQAHAAcABQAFAAMAAwD+//7/+v/6//j/+P/3//f/9f/1//X/9f/5//n/+//7//3//f/8//z/9//3//b/9v/3//f/9//3//r/+v8CAAIADAAMABUAFQAXABcAEQARAAkACQAAAAAA+v/6//v/+//+//7/AgACAAIAAgD9//3/9//3/+v/6//h/+H/4f/h/+j/6P/2//b/AgACAAcABwANAA0AEAAQAA0ADQAHAAcABQAFAAUABQAKAAoACgAKAAYABgAGAAYAAQABAPr/+v/0//T/8f/x//D/8P/v/+//7f/t/+//7//3//f/+//7//z//P/8//z/AAAAAAcABwAMAAwAEgASABUAFQAUABQADwAPAAgACAAAAAAA+f/5//X/9f/0//T/9v/2//f/9//1//X/6//r/+X/5f/n/+f/7P/s//P/8///////CwALABIAEgATABMADAAMAAkACQAJAAkACgAKAAsACwAOAA4ADQANAAkACQAAAAAA9v/2/+3/7f/o/+j/6v/q/+3/7f/w//D/8f/x//H/8f/2//b/+v/6/wAAAAAHAAcADgAOABUAFQAaABoAGAAYAA8ADwAKAAoABAAEAP3//f/6//r/9v/2//T/9P/x//H/7//v/+v/6//n/+f/6//r//L/8v/4//j//f/9/wMAAwAKAAoADAAMAA0ADQALAAsACgAKAAgACAAGAAYACAAIAAgACAAJAAkABwAHAAEAAQD4//j/8v/y/+v/6//j/+P/4//j/+n/6f/z//P//P/8/wIAAgAHAAcACQAJAAgACAAIAAgACQAJAA0ADQARABEAEQARAA0ADQABAAEA9v/2//H/8f/v/+//7//v//X/9f/8//z/AAAAAAEAAQD6//r/9P/0//P/8//x//H/9v/2//////8KAAoAEwATABMAEwAQABAADwAPAAwADAADAAMA+v/6//X/9f/x//H/8v/y//T/9P/1//X/+P/4//3//f//////AAAAAP/////+//7/AAAAAAEAAQABAAEAAgACAAMAAwADAAMAAwADAAIAAgAAAAAA//////////////////////z//P/6//r/+f/5//r/+v/6//r/9v/2//f/9//9//3/AQABAAQABAAFAAUABQAFAAYABgABAAEA+P/4//X/9f/5//n//f/9/wEAAQAEAAQABwAHAAkACQAEAAQA/f/9//z//P/5//n/+f/5//r/+v/9//3///////v/+//3//f/+f/5//7//v/+//7//P/8//7//v8CAAIAAwADAAEAAQAAAAAA/////wEAAQABAAEAAQABAAAAAAABAAEAAQABAAEAAQADAAMAAwADAP/////5//n/9f/1//T/9P/2//b/9//3//v/+/8CAAIABAAEAAMAAwD+//7/+//7//z//P//////AgACAAQABAAIAAgACQAJAAUABQD/////+v/6//j/+P/3//f//P/8/wAAAAABAAEA/v/+//r/+v/4//j/9P/0//L/8v/0//T/+v/6/wAAAAAEAAQABgAGAAcABwAHAAcACAAIAAYABgAFAAUABQAFAAUABQAEAAQAAAAAAP3//f/6//r/9//3//P/8//0//T/9//3//n/+f/7//v//f/9///////+//7/+//7//n/+f/7//v/AQABAAYABgAJAAkACAAIAAgACAAGAAYAAwADAP3//f/6//r//P/8//3//f//////+v/6//b/9v/z//P/8//z//j/+P/8//z/AAAAAAQABAAFAAUAAwADAAEAAQD9//3/+//7//////8EAAQACAAIAAcABwADAAMAAAAAAPj/+P/0//T/9//3//r/+v8CAAIABwAHAAYABgADAAMA/f/9//f/9//2//b/9f/1//f/9//+//7/AgACAAIAAgAAAAAA/P/8//r/+v/6//r//v/+/wMAAwAJAAkADAAMAA4ADgAHAAcAAQABAP/////9//3//f/9//z//P/9//3/+v/6//b/9v/y//L/7//v/+7/7v/u/+7/9v/2//v/+/8FAAUADgAOAA8ADwAOAA4ADQANAA0ADQAKAAoABwAHAAIAAgD+//7//P/8//j/+P/0//T/8P/w/+7/7v/v/+//7//v//D/8P/2//b//f/9/wAAAAACAAIABgAGAAwADAAQABAAEAAQAA8ADwAOAA4ACgAKAAQABAD+//7/+//7//r/+v/7//v/+P/4//X/9f/x//H/6v/q/+f/5//p/+n/7//v//f/9/8AAAAACgAKAA8ADwAMAAwACAAIAAYABgAKAAoADgAOAA8ADwASABIAEQARAAwADAD/////8//z/+f/5//h/+H/4//j/+b/5v/w//D/9f/1//b/9v/2//b/+f/5//3//f8CAAIACwALABcAFwAiACIAIgAiAB4AHgASABIABQAFAPr/+v/v/+//7P/s//D/8P/z//P/8//z//H/8f/r/+v/5f/l/+P/4//l/+X/7//v//z//P8IAAgAFQAVAB0AHQAdAB0AGQAZABIAEgAQABAAEAAQAA0ADQAIAAgA/f/9//P/8//p/+n/3//f/9v/2//d/93/4//j//H/8f/8//z/AQABAAQABAAFAAUABgAGAAcABwALAAsADwAPABIAEgAUABQAEwATABAAEAAGAAYA/P/8//X/9f/z//P/8f/x/+3/7f/r/+v/6v/q/+v/6//s/+z/8P/w//j/+P8CAAIACgAKAA8ADwAUABQAFAAUABEAEQAOAA4ADAAMAAgACAACAAIA/f/9//n/+f/4//j/9f/1//L/8v/x//H/8//z//X/9f/2//b/+P/4//n/+f/8//z/AAAAAAUABQAGAAYABwAHAAYABgAFAAUABgAGAAMAAwAAAAAA/f/9//z//P/8//z/+P/4//f/9//8//z//////wAAAAD//////f/9//z//P/7//v/+f/5//n/+f/7//v//f/9/wEAAQACAAIA///////////8//z/AAAAAAIAAgAFAAUABgAGAAQABAACAAIAAAAAAP/////9//3//f/9//7//v8AAAAA/v/+//n/+f/2//b/8//z//b/9v/4//j/+v/6//3//f8AAAAAAQABAAAAAAAAAAAAAQABAAQABAAFAAUACAAIAAgACAAFAAUAAwADAAEAAQD7//v/9v/2//X/9f/y//L/8//z//T/9P/3//f/+//7/wEAAQAFAAUABwAHAAYABgABAAEAAAAAAAAAAAAAAAAAAwADAAUABQADAAMABAAEAAIAAgD9//3/+f/5//r/+v/5//n/9//3//X/9f/0//T/9P/0//X/9f/3//f/+v/6/wIAAgAJAAkADgAOAA0ADQAIAAgABAAEAAMAAwACAAIAAgACAAMAAwADAAMAAAAAAPr/+v/0//T/8P/w/+7/7v/w//D/8//z//r/+v8DAAMACAAIAAUABQAGAAYABAAEAAAAAAABAAEAAgACAAUABQAGAAYABAAEAAEAAQD/////+//7//j/+P/3//f/9v/2//j/+P/3//f/9//3//X/9f/1//X/9//3//r/+v8BAAEABwAHAAkACQALAAsADAAMAAkACQAGAAYAAwADAAAAAAACAAIAAQABAP/////8//z/+P/4//b/9v/z//P/8v/y//T/9P/1//X/9//3//f/9//4//j/+//7//////8EAAQACAAIAAsACwALAAsADAAMAAkACQAEAAQABAAEAAQABAAGAAYABAAEAAAAAAD7//v/8v/y/+3/7f/p/+n/6//r/+3/7f/w//D/9f/1//n/+f8AAAAABgAGAAsACwAQABAAEwATABMAEwATABMAEgASAA8ADwAIAAgAAgACAPr/+//0//T/7//v/+v/6//q/+r/6f/p/+n/6f/r/+v/8P/w//X/9f/4//j//f/9/wEAAQAKAAoAEwATABgAGAAbABsAGgAaABcAFwARABEACgAKAAEAAQD5//n/8v/y/+3/7f/s/+z/6P/o/+b/5v/l/+X/5v/m/+3/7f/z//P//P/8/wcABwAPAA8AFAAUABYAFgATABMAEQARAA8ADwAKAAoABwAHAAUABQACAAIA/v/+//n/+f/x//H/6//r/+n/6f/p/+n/7f/t//H/8f/2//b/+//7//////8BAAEAAQABAAIAAgAFAAUACAAIAA0ADQAQABAAEAAQAA4ADgAJAAkAAwADAPz//P/2//b/8f/x//P/8v/1//X/9//3//f/9//1//X/8//z//X/9f/2//b/9v/2//z//P8BAAEACAAIAAwADAALAAsACAAIAAYABgAJAAkACAAIAAYABgAEAAQAAgACAP/////5//n/9P/0//H/8f/w//D/8v/y//T/9P/1//X/+f/5//z//P8AAAAAAAAAAAIAAgAFAAUABwAHAAsACwANAA0ADgAOAA0ADQAJAAkAAwADAP/////3//f/8v/y//H/8f/w//D/8//z//P/8//1//X/9//3//z//P//////AQABAAUABQAHAAcACQAJAAcABwAGAAYABAAEAAMAAwADAAMABAAEAAIAAgD//////f/9//r/+v/4//j/9P/0//X/9f/1//X/9v/2//n/+f/5//n/+//7//v/+/8AAAAABAAEAAgACAAMAAwACgAKAAYABgAEAAQAAQABAP7//v/8//z/+v/6//v/+//6//r/+f/5//f/9//3//f//P/8//7//v8AAAAAAQABAAAAAAD+//7/+//7//v/+//+//7/AwADAAYABgAJAAkACQAJAAUABQABAAEA/P/8//f/9//4//j/+f/5//v/+//9//3/+f/5//j/+P/2//b/+P/4//3//f8CAAIACQAJAAsACwAIAAgABAAEAP/////6//r/+f/5//f/9//5//n//f/9//3//f/9//3//P/8//z//P/9//3//////wEAAQAAAAAAAAAAAAMAAwAFAAUABAAEAAIAAgACAAIAAQABAAAAAAD9//3/+//7//n/+f/3//f/9v/2//X/9f/z//P/9f/1//r/+v/9//3/BQAFAAoACgAMAAwACwALAAoACgAHAAcABAAEAAIAAgD/////+//7//n/+f/2//b/9f/1//T/9P/z//P/9f/1//b/9v/6//r//v/+/wAAAAABAAEAAgACAAYABgAHAAcACQAJAAgACAAHAAcABgAGAAIAAgD/////+//7//j/+P/1//X/9f/1//T/9P/z//P/9f/1//f/9//7//v//v/+/wIAAgAEAAQABgAGAAYABgAGAAYABAAEAAEAAQAAAAAA/////wAAAAABAAEAAAAAAAAAAAABAAAAAAAAAP7//v/9//3//P/8//z//P/8//z/+v/6//v/+//+//7//////wIAAgABAAEAAQABAAMAAwADAAMAAgACAAAAAAD//////f/9//3//f/8//z//P/8//z//P/8//z//v/+//////8BAAEAAAAAAP////8CAAIAAgABAP3//f/9//3//v/+/wEAAQADAAMAAQABAAEAAQAAAAAA/v/+//v/+//5//n/9//3//f/9//4//j/+P/4//j/+P/4//j/+//7//7//v8CAAIABwAHAAsACwAMAAwACgAKAAcABwAFAAUABQAFAAEAAQD7//v/+f/5//b/9v/0//T/8//z//H/8f/0//T/9v/2//f/9//5//n/+//7//7//v8BAAEABgAGAAkACQANAA0ADwAPAA4ADgALAAsABgAGAAIAAgABAAEA/f/9//r/+v/3//f/8//z//H/8f/r/+v/6v/q/+//7//y//L/+P/4//z//P8AAAAABAAEAAUABQAJAAkADAAMAA4ADgAPAA8ACwALAAgACAAEAAQAAAAAAPr/+v/1//X/8//z//L/8v/z//P/8v/y//P/8//1//X/9//3//r/+v/9//3/AQABAAMAAwAGAAYACAAIAAwADAAMAAwACgAKAAcABwAEAAQAAwADAP/////8//z/+v/6//j/+P/5//n/+P/4//n/+f/3//f/9v/2//n/+f/6//r//P/8/wAAAAAFAAUACAAHAAQABAADAAMAAgACAAEAAQACAAIAAAAAAAEAAQD///////////7//v/7//v//P/8//7//v8BAAEAAQABAAMAAwACAAIAAQABAP/////6//r/+f/5//r/+v/7//v//P/8//z//P/+//7/AAAAAP///////////v/+//7//v/8//z//////wAAAAACAAIABAAEAAMAAwACAAIAAAAAAAAAAAD+//7//P/8//v/+//6//r//P/8//v/+//7//v/+v/6//n/+f/8//z//P/8/wAAAAACAAIAAQABAAEAAQD/////AAABAAAAAAAAAAAAAAAAAP////8AAAAA/f/9//7//v/9//3//P/8//z//P/9//z//v/+//3//f/8//z//P/8//7//v/+//7///////7//v/8//z//f/9//3//f/+//3//P/8//3//f/9//3//f/9//7//v8AAAAAAAAAAAEAAQAGAAYABwAHAAUABQAEAAQAAQABAP/////9//3/+v/6//r/+v/7//v/+v/6//r/+v/4//j/+P/4//n/+f/4//j/9//3//r/+v//////AgACAAUABQAIAAgACgAKAAkACQAIAAcABgAGAAUABQAEAAQAAQABAP7//v/7//v/+P/4//P/8//w//D/7//v//D/8P/1//X/9//3//r/+v/+//7/AQABAAQABAAHAAcACQAJAAwADAAMAAwADAAMAAkACQAHAAcABAAEAP/////8//z/+P/4//X/9f/y//L/8P/w//P/8//z//P/9f/1//X/9f/3//f//f/9/wAAAAAGAAYACQAJAAwACwAOAA4ADwAPAAwADAAHAAcABAAEAAIAAgAAAAAA/P/8//n/+f/2//b/9f/1//P/8//y//L/9P/0//b/9v/3//f/+f/5//7//v8BAAEAAgADAAQABAAFAAUACAAIAAgACAAIAAgABwAHAAYABgAEAAQAAgACAP7//v/7//v/+f/5//f/9//2//b/9f/1//b/9v/4//j/+//7//r/+v/6//r//P/8//7//v8AAAAAAgACAAQABAAGAAYABwAHAAYABgAFAAYABAAEAAIAAgAAAAAA///////////9//3/+//7//j/+P/3//f/9//3//f/9v/2//b/+f/5//3//f/9//3//v/+//7//v//////AgACAAQABAAGAAYACAAIAAgACAAGAAcAAwADAP7//v/9//3/+//7//r/+v/8//z/+v/6//r/+v/3//f/9//3//n/+f/5//n//P/9//7//v//////AAAAAAIAAgADAAMAAwADAAMAAwADAAMABQAFAAUABQADAAMAAgACAAAAAAD+//7/+v/6//f/9//2//b/9//3//b/9v/2//b/+f/5//v/+//9//3//////wAAAAAAAAAAAQABAAMAAwAEAAQABQAFAAUA'
      + 'BQAFAAUABAAEAAEAAQD//////v/+//z//P/7//v/+//7//r/+v/4//j/+f/5//n/+f/5//n/+//7//3//f8AAAAAAwADAAQABAAEAAQAAwAEAAQABAADAAMAAgACAAEAAQABAAEA//////z//P/7//v/+f/5//j/+P/4//j/+P/4//r/+v/8//z//P/8///////+//7//////wEAAQACAAIAAgACAAMAAwAEAAQAAwADAAIAAgABAAEAAAAAAP7//v/8//z//P/9//z//P/7//v/+v/6//r/+v/6//r/+//7//z//f/+////AAAAAAEAAQADAAMAAgACAAIAAgABAAEA/////wEAAQACAAIAAQABAP/////9//3//f/9//z//P/6//r/+v/6//r/+v/6//r/+//7//z//P/+//7//////wIAAQABAAEAAAAAAAIAAgACAAEAAQABAAEAAQACAAIAAQABAP7////+//7//v/+//3//f/8//z/+v/7//z//P/8//z//P/8//z//P/8//z//f/9//7//v//////AQABAAEAAQACAAIAAQACAAIAAgACAAIAAAAAAP/////9//7//v/+//7//v/8//z//P/8//3//f/9//3/+//7//r/+v/7//v//f/9//3//f/+//7//v/+//////8AAAAAAAAAAAIAAgAAAAAAAAAAAP////8AAAAAAAAAAP7//v/9//3/+//7//z//P/9//3//P/8//3//f/8//z//f/9//z//P/9//3//////wAAAAABAAEAAQABAAAAAAACAAIAAQABAAAAAAABAAEAAQABAAEAAQAAAAAA//////7//v/+//7//f/9//r/+v/7//v/+//7//z//P/9//3//P/8//3//P/+//7/AAAAAAAAAAABAAEAAQABAAIAAgACAAIAAgACAAMAAwACAAIAAQABAAAAAAD//////v/+//z//P/7//v/+v/6//r/+v/5//r/+f/5//n/+f/6//r//P/8//z//P//////AQABAAAAAAACAAIAAQABAAMAAwAFAAUABAAEAAUABQADAAMAAQABAAAAAAD+//7//f/9//v/+//8//z/+P/4//b/9v/3//f/+P/4//n/+f/5//n//P/8//7//v8AAAAAAgACAAIAAgAEAAQABQAFAAMAAwADAAMAAwADAAEAAQAAAAAAAAAAAP7//v/+//7//f/8//v/+//5//n/+f/5//v/+//6//r/+v/6//3//f///////f/9//7//v8AAAAAAQABAAEAAQACAAIAAwADAAMAAwACAAIAAgACAAEAAQAAAAAA//8AAP7//v/9//3//f/9//3//f/8//z/+//6//r/+v/7//v//P/8//v/+//8//z//f/9//7//v/+//7//////wAAAAABAAEAAAAAAAIAAgADAAMAAgACAAMAAwACAAIAAAAAAP/////+//7//P/8//z//P/7//v/+//7//z//P/7//v//P/8//z//P/7//v//f/9//3//f/9//3/AAAAAAEAAQACAAIAAwADAAIAAgACAAIAAgACAAEAAQAAAAAAAAAAAP7//v/9//3//f/9//z//P/8//z/+v/6//r/+v/8//z/+//7//7//f/9//3//v/+//////8AAAAAAAAAAAAAAAABAAEAAgACAAIAAgABAAEAAQABAAIAAgAAAP///v/+/////v/9//3//P/8//z//P/8//z//f/9//v/+//7//v//P/8//z//P/9//3//v/+///////+//7/AAAAAAEAAQAAAAAAAAAAAAEAAQABAAEAAAAAAAAAAAD+//7//f/9//z//P/7//z/+//7//r/+v/6//v/+//7//3//f/8//z//f/9//7//v///////////wAAAAABAAEAAgACAAIAAgACAAIAAgACAAEAAQAAAAAA'
    const PRESET_SOUNDS = Object.freeze([
      Object.freeze({ mode: 'preset:manbo', name: '曼波', dataUrl: MANBO_SOUND_DATA_URL }),
    ])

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
