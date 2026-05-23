/* ══════════════════════════════════════════════════════════════════
   LIU Smart Campus Kiosk — ai-assistant.js
   AI Assistant Frontend Module (v3.3 — Groq / Supabase Live)
   Voice input: MediaRecorder → Supabase ai-transcribe → Whisper
   ══════════════════════════════════════════════════════════════════ */

/* ── CONFIG ───────────────────────────────────────────────────── */
const AI_EDGE_URL       = 'https://vyvnfdifrztsfgmeuidf.supabase.co/functions/v1/ai-chat';
const AI_TRANSCRIBE_URL = 'https://vyvnfdifrztsfgmeuidf.supabase.co/functions/v1/ai-transcribe';
const AI_ANON_KEY       = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5dm5mZGlmcnp0c2ZnbWV1aWRmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwMzYwNDksImV4cCI6MjA4NzYxMjA0OX0.aJE9tsMUHULvR8hyqBXoqJ60LmXBxeVlU4CUzfOsOrU';

/* ── Guard: prevent double-init if script is included twice ────── */
if (window.AIA) {
  console.warn('[AIA] Already initialised — skipping.');
}

(function (global) {
  'use strict';

  /* ════════════════════════════════════════════════════════════════
     PRIVATE STATE
  ════════════════════════════════════════════════════════════════ */
  const _aia = {
    history:        [],
    isTyping:       false,
    speakerOn:      false,
    isRecording:    false,
    isTranscribing: false,
    currentMode:    'text',
    mediaRecorder:  null,
    audioChunks:    [],
    activeStream:   null,   // ← keep a ref so we can force-release on error
    dom: {
      page:          null,
      chatContainer: null,
      welcomeState:  null,
      typingRow:     null,
      textInput:     null,
      charCount:     null,
      sendBtn:       null,
      micBtn:        null,
      speakerBtn:    null,
      clearBtn:      null,
      statusBarMid:  null,
    },
    currentUtterance: null,
    context:          null,
  };

  /* ════════════════════════════════════════════════════════════════
     DOM RESOLUTION
  ════════════════════════════════════════════════════════════════ */
  function _resolveDOM() {
    const d = _aia.dom;
    d.page          = document.getElementById('page-assistant');
    d.chatContainer = document.getElementById('ai-chat-container');
    d.welcomeState  = document.getElementById('ai-welcome-state');
    d.typingRow     = document.getElementById('ai-typing-row');
    d.textInput     = document.getElementById('ai-text-input');
    d.charCount     = document.getElementById('ai-char-count');
    d.sendBtn       = document.getElementById('ai-send-btn');
    d.micBtn        = document.getElementById('ai-mic-btn');
    d.speakerBtn    = document.getElementById('ai-speaker-btn');
    d.clearBtn      = document.getElementById('ai-clear-btn');
    d.statusBarMid  = document.getElementById('ai-status-bar-mid');
    return !!d.chatContainer;
  }

  /* ════════════════════════════════════════════════════════════════
     INITIALISATION
  ════════════════════════════════════════════════════════════════ */
  function _init() {
    if (!_resolveDOM()) return;

    _aia.dom.textInput.addEventListener('input', () => {
      const len = _aia.dom.textInput.value.length;
      _aia.dom.charCount.textContent = len > 240 ? `${len}/300` : '';
    });

    loadAssistantContext();
    _updateStatusDots();
    _initModeSlider();
  }

  /* ════════════════════════════════════════════════════════════════
     MODE SLIDER
  ════════════════════════════════════════════════════════════════ */
  function _initModeSlider() {
    const slider  = document.getElementById('ai-mode-slider');
    const textBtn = document.getElementById('ai-mode-text-btn');
    if (!slider || !textBtn) return;
    requestAnimationFrame(() => {
      slider.style.left  = textBtn.offsetLeft + 'px';
      slider.style.width = textBtn.offsetWidth + 'px';
    });
  }

  /* ════════════════════════════════════════════════════════════════
     PUBLIC API  (window.AIA)
  ════════════════════════════════════════════════════════════════ */
  const AIA = {

    sendMessage() {
      const input = _aia.dom.textInput;
      if (!input) return;
      const text = input.value.trim();
      if (!text || _aia.isTyping) return;
      input.value = '';
      _aia.dom.charCount.textContent = '';
      _sendUserMessage(text);
    },

    sendSuggestion(text) {
      if (_aia.isTyping) return;
      if (_aia.dom.textInput) _aia.dom.textInput.value = '';
      _sendUserMessage(text);
    },

    toggleSpeaker() {
      _aia.speakerOn = !_aia.speakerOn;
      const btn = _aia.dom.speakerBtn;
      if (!btn) return;
      if (_aia.speakerOn) {
        btn.classList.add('ai-speaker-on');
        btn.classList.remove('ai-speaker-off');
        btn.setAttribute('aria-pressed', 'true');
        btn.title = 'Voice output: ON';
        _showToast('🔊 Voice output enabled');
      } else {
        btn.classList.remove('ai-speaker-on');
        btn.classList.add('ai-speaker-off');
        btn.setAttribute('aria-pressed', 'false');
        btn.title = 'Voice output: OFF';
        if (_aia.currentUtterance) {
          speechSynthesis.cancel();
          _aia.currentUtterance = null;
        }
        _showToast('🔇 Voice output disabled');
      }
    },

    switchMode(mode) {
      if (mode !== 'text' && mode !== 'voice') return;
      _aia.currentMode = mode;

      const track    = document.getElementById('ai-panels-track');
      const slider   = document.getElementById('ai-mode-slider');
      const textBtn  = document.getElementById('ai-mode-text-btn');
      const voiceBtn = document.getElementById('ai-mode-voice-btn');
      if (!track || !slider || !textBtn || !voiceBtn) return;

      const isVoice = mode === 'voice';

      track.style.transform = isVoice ? 'translateX(-50%)' : 'translateX(0)';

      textBtn.classList.toggle('active', !isVoice);
      voiceBtn.classList.toggle('active', isVoice);
      textBtn.setAttribute('aria-pressed', String(!isVoice));
      voiceBtn.setAttribute('aria-pressed', String(isVoice));

      const activeBtn = isVoice ? voiceBtn : textBtn;
      slider.style.left  = activeBtn.offsetLeft + 'px';
      slider.style.width = activeBtn.offsetWidth + 'px';
    },

    startVoiceInput() {
      startVoiceInput();
    },

    clearChat() {
      _aia.history = [];
      const c = _aia.dom.chatContainer;
      if (!c) return;
      c.querySelectorAll('.ai-msg-row').forEach(el => el.remove());
      const ws = _aia.dom.welcomeState;
      if (ws) ws.style.display = '';
      _showToast('🗑️ Conversation cleared');
    },

    onPageEnter() {
      _init();
    },
  };

  /* ════════════════════════════════════════════════════════════════
     SEND / RECEIVE FLOW
  ════════════════════════════════════════════════════════════════ */

  function _sendUserMessage(text) {
    const ws = _aia.dom.welcomeState;
    if (ws) ws.style.display = 'none';

    _aia.history.push({ role: 'user', content: text });
    _appendMessageBubble('user', text);
    _setTyping(true);

    callAIBackend(text, _aia.history)
      .then(_onAssistantResponse)
      .catch((err) => {
        _setTyping(false);
        _appendMessageBubble('bot',
          '⚠️ Sorry, I could not reach the assistant. Please try again in a moment.',
          { intent: 'error', actions: [] }
        );
        console.error('[AIA] Backend error:', err);
      });
  }

  function _onAssistantResponse(responseObj) {
    _setTyping(false);
    _aia.history.push({ role: 'assistant', content: responseObj.text });
    _appendMessageBubble('bot', responseObj.text, responseObj);
    if (_aia.speakerOn) speakResponse(responseObj.text);
  }

  /* ════════════════════════════════════════════════════════════════
     LIVE BACKEND — Supabase Edge Function → Groq chat
  ════════════════════════════════════════════════════════════════ */

  function loadAssistantContext() {
    _aia.context = {
      campusName: 'LIU Bekaa Campus',
      student:    global.loggedInStudent || null,
    };
    _updateStatusDot('ai-status-dot-knowledge', 'active');
    _updateStatusDot('ai-status-dot-news',      'active');
    _updateStatusDot('ai-status-dot-map',       'active');
    _updateStatusDot('ai-status-dot-ai',        'active');
  }

  async function callAIBackend(userText, history) {
    const res = await fetch(AI_EDGE_URL, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'apikey':        AI_ANON_KEY,
        'Authorization': `Bearer ${AI_ANON_KEY}`,
      },
      body: JSON.stringify({
        messages:   history,
        student_id: global.loggedInStudent?.id ?? null,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Edge function returned ${res.status}`);
    }

    const data = await res.json();
    return {
      text:    data.reply,
      intent:  'knowledge',
      actions: [],
    };
  }

  /* ════════════════════════════════════════════════════════════════
     VOICE INPUT — MediaRecorder → Supabase ai-transcribe → Whisper
     ─────────────────────────────────────────────────────────────
     Flow:
       1. Tap mic  → getUserMedia → MediaRecorder.start(stream)  ← FIX
       2. Tap mic again → MediaRecorder.stop()
       3. ondataavailable collects chunks into _aia.audioChunks[]
       4. onstop → build Blob → POST to ai-transcribe edge function
       5. Get { text } back from Whisper → fill input → sendMessage()
       6. Stay in voice mode (no switchMode call)
  ════════════════════════════════════════════════════════════════ */

  async function startVoiceInput() {
    // If transcribing, ignore extra taps
    if (_aia.isTranscribing) return;

    // If already recording → stop and send
    if (_aia.isRecording) {
      _aia.mediaRecorder?.stop();
      return;
    }

    // ── 1. Request microphone ─────────────────────────────────────
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      _showToast('⚠️ Microphone access denied');
      console.warn('[AIA Voice] getUserMedia error:', err);
      return;
    }

    // Keep a reference so we can force-stop it if something goes wrong
    _aia.activeStream = stream;

    // ── 2. Pick best audio format for Whisper ─────────────────────
    // Whisper accepts: webm, ogg, wav, mp4, m4a, flac, mp3
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')
        ? 'audio/ogg;codecs=opus'
        : '';

    // ── 3. Create MediaRecorder — STREAM MUST BE FIRST ARG ────────
    let recorder;
    try {
      // ✅ Correct: new MediaRecorder(stream, options)
      // ❌ Previous bug: new MediaRecorder(options)  ← crashed here,
      //    leaving the mic open with zero UI feedback
      recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
    } catch (err) {
      _releaseStream();
      _showToast('⚠️ Could not start recorder');
      console.error('[AIA Voice] MediaRecorder init error:', err);
      return;
    }

    _aia.mediaRecorder = recorder;
    _aia.audioChunks   = [];

    // ── 4. Collect audio chunks ───────────────────────────────────
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) _aia.audioChunks.push(e.data);
    };

    // ── 5. On stop → transcribe via Whisper ───────────────────────
    recorder.onstop = async () => {
      _releaseStream();   // release mic immediately — browser indicator goes away

      _setMicState('transcribing');
      _aia.isTranscribing = true;
      _showToast('⏳ Transcribing…');

      try {
        const audioBlob = new Blob(_aia.audioChunks, {
          type: mimeType || 'audio/webm',
        });

        const ext      = mimeType.includes('ogg') ? 'ogg' : 'webm';
        const fileName = `recording.${ext}`;

        const form = new FormData();
        form.append('file',     new File([audioBlob], fileName, { type: audioBlob.type }));
        form.append('language', 'en');

        // ⚠️ Do NOT set Content-Type — browser sets it with the correct
        //    multipart boundary automatically. Setting it manually breaks upload.
        const res = await fetch(AI_TRANSCRIBE_URL, {
          method:  'POST',
          headers: {
            'apikey':        AI_ANON_KEY,
            'Authorization': `Bearer ${AI_ANON_KEY}`,
          },
          body: form,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Transcribe returned ${res.status}`);
        }

        const { text } = await res.json();

        if (text && text.trim()) {
          if (_aia.dom.textInput) _aia.dom.textInput.value = text.trim();
          AIA.sendMessage();
          // Stay in voice mode — no switchMode('text') here
        } else {
          _showToast('🤔 Nothing detected — try again');
        }

      } catch (err) {
        console.error('[AIA Whisper]', err);
        _showToast(`⚠️ Transcription failed: ${err.message}`);
      } finally {
        _aia.isTranscribing = false;
        _setMicState('idle');
      }
    };

    // ── 6. Start recording ────────────────────────────────────────
    recorder.start();
    _aia.isRecording = true;
    _setMicState('recording');
    _showToast('🎙️ Recording… tap mic to send');
  }

  /* ── Release the mic stream (stops the browser indicator) ────── */
  function _releaseStream() {
    if (_aia.activeStream) {
      _aia.activeStream.getTracks().forEach(t => t.stop());
      _aia.activeStream = null;
    }
  }

  /* ── Mic button visual states ───────────────────────────────── */
  function _setMicState(state) {
    const btn  = _aia.dom.micBtn;
    const hint = document.getElementById('ai-voice-hint');
    if (!btn) return;

    btn.classList.remove('ai-recording', 'ai-transcribing');
    _aia.isRecording = false;

    switch (state) {
      case 'recording':
        _aia.isRecording = true;
        btn.classList.add('ai-recording');
        btn.setAttribute('aria-pressed', 'true');
        btn.title = 'Recording… tap to send';
        if (hint) hint.textContent = 'Tap again to send';
        break;

      case 'transcribing':
        btn.classList.add('ai-transcribing');
        btn.setAttribute('aria-pressed', 'false');
        btn.title = 'Transcribing…';
        if (hint) hint.textContent = 'Transcribing…';
        break;

      default: // 'idle'
        btn.setAttribute('aria-pressed', 'false');
        btn.title = 'Tap to speak';
        if (hint) hint.textContent = 'Tap the mic to speak';
    }
  }

  /* ════════════════════════════════════════════════════════════════
     SPEECH OUTPUT (TTS)
  ════════════════════════════════════════════════════════════════ */

  function speakResponse(text) {
    if (!('speechSynthesis' in window)) return;
    if (_aia.currentUtterance) speechSynthesis.cancel();

    const clean = text.replace(/\*\*(.*?)\*\*/g, '$1').replace(/•/g, '').trim();
    const utt   = new SpeechSynthesisUtterance(clean);
    utt.lang    = 'en-US';
    utt.rate    = 1.0;
    utt.pitch   = 1.0;
    utt.volume  = 1.0;

    const voices    = speechSynthesis.getVoices();
    const preferred = voices.find(v => v.lang === 'en-US' && v.name.includes('Google'));
    if (preferred) utt.voice = preferred;

    _aia.currentUtterance = utt;
    speechSynthesis.speak(utt);
  }

  /* ════════════════════════════════════════════════════════════════
     NAVIGATION HELPERS
  ════════════════════════════════════════════════════════════════ */

  function connectToMap(locationId) {
    const frame = document.getElementById('campus-map-frame');
    if (frame && locationId) {
      frame.contentWindow?.postMessage({ type: 'HIGHLIGHT_LOCATION', id: locationId }, '*');
    }
    global.navigateTo('map');
  }

  function connectToSchedule() { global.navigateTo('schedule'); }
  function connectToNews()     { global.navigateTo('news');     }

  function renderSuggestions(suggestions) {
    const list = document.getElementById('ai-sidebar-chips');
    if (!list || !Array.isArray(suggestions)) return;
    list.innerHTML = suggestions
      .map(s => `<button class="ai-chip" onclick="AIA.sendSuggestion('${s.text.replace(/'/g,"\\'")}')"><span class="ai-chip-icon">${s.icon}</span> ${s.label}</button>`)
      .join('');
  }

  /* ════════════════════════════════════════════════════════════════
     DOM HELPERS
  ════════════════════════════════════════════════════════════════ */

  function _setTyping(on) {
    _aia.isTyping = on;
    const row = _aia.dom.typingRow;
    if (!row) return;
    row.style.display = on ? 'flex' : 'none';
    row.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (on) _scrollToBottom();
  }

  function _appendMessageBubble(role, text, responseObj = {}) {
    const c = _aia.dom.chatContainer;
    if (!c) return;

    const isUser        = role === 'user';
    const now           = new Date();
    const timeStr       = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    const avatarContent = isUser ? _getStudentInitials() : '🤖';
    const htmlText      = _renderText(text);

    const actionsHTML = (responseObj.actions || []).length
      ? `<div class="ai-msg-actions">${
          responseObj.actions.map(a =>
            `<button class="ai-msg-action-btn" onclick="AIA._runAction(${_storeAction(a.fn)})">${a.label}</button>`
          ).join('')
        }</div>`
      : '';

    const intentHTML = (!isUser && responseObj.intent && responseObj.intent !== 'fallback' && responseObj.intent !== 'error')
      ? `<span class="ai-intent-tag">${_intentLabel(responseObj.intent)}</span>`
      : '';

    const row = document.createElement('div');
    row.className = `ai-msg-row ${isUser ? 'ai-msg-user' : 'ai-msg-bot'}`;
    row.setAttribute('role', 'listitem');
    row.innerHTML = `
      <div class="ai-msg-avatar">${avatarContent}</div>
      <div>
        <div class="ai-msg-bubble">${htmlText}${actionsHTML}</div>
        <div class="ai-msg-meta">
          <span class="ai-msg-time">${timeStr}</span>
          ${intentHTML}
        </div>
      </div>
    `;

    c.appendChild(row);
    _scrollToBottom();
  }

  function _scrollToBottom() {
    const c = _aia.dom.chatContainer;
    if (c) requestAnimationFrame(() => { c.scrollTop = c.scrollHeight; });
  }

  function _getStudentInitials() {
    const s = global.loggedInStudent;
    if (!s) return '?';
    return s.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  function _renderText(raw) {
    return raw
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function _intentLabel(id) {
    const map = {
      navigation: '🗺️ Navigation',
      schedule:   '📅 Schedule',
      news:       '📢 News',
      greeting:   '👋 Greeting',
      help:       '🛠️ Support',
      knowledge:  'ℹ️ Knowledge',
    };
    return map[id] || id;
  }

  const _actionRegistry = [];
  function _storeAction(fn) {
    _actionRegistry.push(fn);
    return _actionRegistry.length - 1;
  }
  AIA._runAction = (idx) => {
    if (typeof _actionRegistry[idx] === 'function') _actionRegistry[idx]();
  };

  function _updateStatusDots() {
    const student = global.loggedInStudent;
    if (student) _updateStatusDot('ai-status-dot-schedule', 'active');
    _updateStatusDot('ai-status-dot-ai',    'active');
    _updateStatusDot('ai-status-dot-voice', 'active');
  }

  function _updateStatusDot(id, state) {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = 'ai-status-dot';
    if (state === 'active')  el.classList.add('ai-dot-active');
    if (state === 'pending') el.classList.add('ai-dot-pending');
    if (state === 'error')   el.classList.add('ai-dot-error');
  }

  function _showToast(msg) {
    const existing = document.getElementById('ai-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id    = 'ai-toast';
    Object.assign(toast.style, {
      position:       'fixed',
      bottom:         '60px',
      left:           '50%',
      transform:      'translateX(-50%)',
      background:     'rgba(4,18,36,0.96)',
      border:         '1px solid rgba(0,120,212,0.40)',
      borderRadius:   '100px',
      color:          '#90c8f0',
      fontFamily:     "'DM Sans', sans-serif",
      fontSize:       '13px',
      padding:        '9px 20px',
      zIndex:         '9999',
      backdropFilter: 'blur(16px)',
      boxShadow:      '0 4px 20px rgba(0,0,0,0.4)',
      animation:      'ai-fade-in 0.25s ease',
      pointerEvents:  'none',
      whiteSpace:     'nowrap',
    });
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.4s'; }, 2400);
    setTimeout(() => toast.remove(), 2900);
  }

  /* ════════════════════════════════════════════════════════════════
     CLOCK PATCH
  ════════════════════════════════════════════════════════════════ */
  window.addEventListener('load', () => {
    const baseUpdateClocks = window.updateClocks;
    if (!baseUpdateClocks) return;
    window.updateClocks = function () {
      baseUpdateClocks();
      const now    = new Date();
      const hh     = String(now.getHours()).padStart(2, '0');
      const mm     = String(now.getMinutes()).padStart(2, '0');
      const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const timeStr = `${hh}:${mm}`;
      const dateStr = `${days[now.getDay()]}, ${String(now.getDate()).padStart(2,'0')} ${months[now.getMonth()]} ${now.getFullYear()}`;
      const t = document.getElementById('ai-time-big');
      const d = document.getElementById('ai-date');
      const s = document.getElementById('ai-status-time');
      if (t) t.textContent = timeStr;
      if (d) d.textContent = dateStr;
      if (s) s.textContent = timeStr;
    };
  });

  /* ════════════════════════════════════════════════════════════════
     NAVIGATION PATCH
  ════════════════════════════════════════════════════════════════ */
  window.addEventListener('load', () => {
    const baseNavigateTo = window.navigateTo;
    if (!baseNavigateTo) return;
    window.navigateTo = function (pageId) {
      baseNavigateTo(pageId);
      if (pageId === 'assistant') {
        setTimeout(() => AIA.onPageEnter(), 80);
      }
    };
  });

  /* ════════════════════════════════════════════════════════════════
     EXPORT
  ════════════════════════════════════════════════════════════════ */
  global.AIA = AIA;

}(window));
