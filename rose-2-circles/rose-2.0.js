/* Rose 2.0: reusable interface shell. Character media and providers are replaceable. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const defaults = Object.freeze({ name: 'Rose', imageUrl: './assets/fox.png', imageDescription: 'Rose character', greeting: "Ask a question or think out loud." });
  let character = { ...defaults, ...(window.ROSE_2_CONFIG || {}) };
  let adapters = {}, session = null, connecting = false, busy = false, mode = 'voice', microphoneMuted = false, muteBusy = false;
  const history = [];
  const report = message => { $('status').textContent = message; $('status').hidden = !message; };
  const dispatch = (name, detail) => window.dispatchEvent(new CustomEvent('rose2:' + name, { detail }));
  function frameMedia() {
    const image = $('idle-avatar'), video = $('live-avatar'), stage = image.parentElement;
    const w = image.naturalWidth, h = image.naturalHeight, sw = stage.clientWidth, sh = stage.clientHeight;
    if (!w || !h || !sw || !sh) return;
    const scale = Math.max(sw / w, sh / h), width = w * scale, height = h * scale;
    const styles = { width: width + 'px', height: height + 'px', left: (sw - width) / 2 + 'px', top: (sh - height) * .39 + 'px', right: 'auto', bottom: 'auto', objectFit: 'fill', objectPosition: 'center' };
    Object.assign(image.style, styles); Object.assign(video.style, styles);
  }
  $('idle-avatar').addEventListener('load', frameMedia);
  new ResizeObserver(frameMedia).observe($('idle-avatar').parentElement);
  function update() {
    const active = !!session;
    $('start').hidden = active; $('start').disabled = connecting;
    $('start').setAttribute('aria-label', connecting ? 'Connecting to ' + character.name : 'Call ' + character.name);
    $('mic').hidden = false; $('mic').disabled = connecting || muteBusy; $('mic').classList.toggle('muted', microphoneMuted); $('mic').setAttribute('aria-pressed', String(microphoneMuted)); $('mic').setAttribute('aria-label', microphoneMuted ? 'Unmute microphone' : 'Mute microphone'); $('mic').title = microphoneMuted ? 'Unmute microphone' : 'Mute microphone'; $('hangup').hidden = !active;
    $('chat-send').disabled = busy || !adapters.onMessage || !$('chat-input').value.trim();
    $('companion').classList.toggle('in-call', active);
  }
  function setCharacter(next = {}) {
    character = { ...character, ...next };
    $('agent-display-name').textContent = character.name; $('chat-name').textContent = character.name;
    document.querySelector('h1.screen-reader').textContent = 'Talk to ' + character.name + ', your AI assistant';
    $('idle-avatar').alt = character.imageDescription || character.name + ' character';
    $('live-avatar').setAttribute('aria-label', 'Live video of ' + character.name + ' speaking');
    $('start').title = 'Call ' + character.name; $('chat-call').title = 'Call ' + character.name;
    $('chat-call').setAttribute('aria-label', 'Call ' + character.name);
    $('start-label').textContent = 'Call ' + character.name;
    $('chat-input').placeholder = 'Message ' + character.name + '…';
    $('chat-empty').querySelector('p').textContent = character.greeting;
    if (next.imageUrl || !$('idle-avatar').getAttribute('src')) $('idle-avatar').src = character.imageUrl;
    if (Object.hasOwn(next, 'videoUrl')) { $('live-avatar').srcObject = null; if (next.videoUrl) $('live-avatar').src = next.videoUrl; else $('live-avatar').removeAttribute('src'); }
    update(); dispatch('characterchange', { name: character.name, imageUrl: character.imageUrl });
  }
  function setStatus(text, speaking = false) {
    $('call-state').textContent = text;
    $('companion').classList.toggle('is-speaking', speaking);
  }
  function showLive(stream) {
    if (stream) $('live-avatar').srcObject = stream;
    $('live-avatar').hidden = false; $('idle-avatar').hidden = true;
    void $('live-avatar').play().catch(() => {});
  }
  function transcript(text) {
    const item = document.createElement('li'); item.textContent = String(text); $('transcript').append(item);
    while ($('transcript').children.length > 16) $('transcript').firstElementChild.remove();
  }
  async function endCall() {
    const owned = session; session = null;
    try { await owned?.end?.(); } catch { report('The voice connection could not confirm hang-up.'); }
    $('live-avatar').pause(); $('live-avatar').srcObject = null;
    $('live-avatar').hidden = true; $('idle-avatar').hidden = false;
    setStatus('Ready to talk'); update(); dispatch('callend', {});
  }
  async function startCall() {
    if (connecting || session) return;
    if (!adapters.onCall) { report('Voice is not connected in this saved interface.'); dispatch('callrequest', {}); return; }
    connecting = true; update(); report(''); setStatus('Connecting');
    let next;
    try {
      next = await adapters.onCall({ setStatus, showLive, transcript, onEnd: endCall, muted: microphoneMuted });
      if (!next || typeof next.end !== 'function') throw Error('The voice adapter must return an end() function.');
      if (microphoneMuted && typeof next.setMuted !== 'function') throw Error('The connected voice provider does not support microphone muting.');
      if (typeof next.setMuted === 'function') await next.setMuted(microphoneMuted);
      session = next; if (next.stream) showLive(next.stream);
      setStatus('Listening'); dispatch('callstart', {});
    } catch (error) { if (next && session !== next) { try { await next.end?.(); } catch {} } report(error.message || 'Voice could not connect.'); setStatus('Ready to talk'); }
    finally { connecting = false; update(); }
  }
  async function changeMode(next) {
    if (connecting) return;
    mode = next;
    if (mode === 'chat' && session) await endCall();
    $('companion').classList.toggle('chat-mode', mode === 'chat');
    $('captions').setAttribute('aria-expanded', String(mode === 'chat'));
    $('call-info').hidden = true; $('info').setAttribute('aria-expanded', 'false');
    if (mode === 'chat') $('chat-input').focus();
    dispatch('modechange', { mode });
  }
  $('start').onclick = startCall; $('hangup').onclick = endCall;
  $('captions').onclick = () => void changeMode('chat');
  $('back-to-voice').onclick = () => void changeMode('voice');
  $('chat-call').onclick = async () => { await changeMode('voice'); await startCall(); };
  async function setMicrophoneMuted(muted) {
    if (typeof muted !== 'boolean') throw new TypeError('Microphone mute must be true or false.');
    if (connecting || muteBusy) return false;
    const owned = session;
    muteBusy = true; update();
    try {
      if (owned) {
        if (typeof owned.setMuted !== 'function') throw Error('This voice connection does not support microphone muting.');
        await owned.setMuted(muted);
        if (session !== owned) return false;
      }
      microphoneMuted = muted;
      report(owned ? '' : muted ? 'Microphone will start muted.' : 'Microphone will start unmuted.');
      dispatch('mutechange', { muted, connected: !!owned });
      return true;
    } catch (error) { report(error.message || 'The microphone could not be changed.'); return false; }
    finally { muteBusy = false; update(); }
  }
  $('mic').onclick = () => void setMicrophoneMuted(!microphoneMuted);
  $('info').onclick = () => { const open = $('call-info').hidden; $('call-info').hidden = !open; $('info').setAttribute('aria-expanded', String(open)); };
  $('sound').onclick = () => void $('assistant-audio').play();
  $('chat-input').oninput = update;
  $('chat-input').onkeydown = event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); $('chat-form').requestSubmit(); } };
  function message(role, text) { const item = document.createElement('li'); item.className = role; item.textContent = text; $('chat-messages').append(item); $('chat-empty').hidden = true; return item; }
  $('chat-form').onsubmit = async event => {
    event.preventDefault(); const text = $('chat-input').value.trim();
    if (!text || busy || !adapters.onMessage) return;
    const context = history.slice(-12).map(item => ({ ...item }));
    message('user', text); const answer = message('assistant pending', 'Thinking…');
    $('chat-input').value = ''; $('chat-error').hidden = true; busy = true; update();
    try {
      const reply = await adapters.onMessage({ message: text, history: context });
      if (typeof reply !== 'string' || !reply.trim()) throw Error('No reply was received.');
      answer.textContent = reply; answer.classList.remove('pending');
      history.push({ role: 'user', content: text }, { role: 'assistant', content: reply });
      if (history.length > 12) history.splice(0, history.length - 12);
    } catch (error) { answer.remove(); $('chat-error').textContent = error.message || 'The message could not be sent.'; $('chat-error').hidden = false; }
    finally { busy = false; update(); $('chat-messages').parentElement.scrollTop = $('chat-messages').parentElement.scrollHeight; }
  };
  window.Rose2 = Object.freeze({
    version: '2.0.1', setCharacter, setStatus, showLive, endCall, setMicrophoneMuted, getMicrophoneMuted: () => microphoneMuted,
    showChat: () => changeMode('chat'), showVoice: () => changeMode('voice'),
    bind: next => { adapters = { ...adapters, ...next }; update(); },
    getCharacter: () => ({ ...character }),
  });
  $('budget-note').textContent = 'Rose 2.0 · Saved interface';
  $('trial-info').textContent = 'Voice and chat use whichever providers you connect to this shell.';
  report(''); setCharacter(character);
})();
