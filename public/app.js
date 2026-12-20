(() => {
  'use strict';

  const STEPS = 16;
  const TRACK_DEFS = [
    { id: 'lead',  label: 'LEAD',  short: 'LD' },
    { id: 'bass',  label: 'BASS',  short: 'BS' },
    { id: 'hat',   label: 'HIHAT', short: 'HH' },
    { id: 'snare', label: 'SNARE', short: 'SN' },
    { id: 'kick',  label: 'KICK',  short: 'KK' }
  ];

  const VIZ_MODES = ['SPECTRUM', 'WAVEFORM', 'AURORA'];

  const PIANO_KEYS = [
    { note: 'C4',  midi: 60, sharp: false, kbd: 'a' },
    { note: 'C#4', midi: 61, sharp: true,  kbd: 'w' },
    { note: 'D4',  midi: 62, sharp: false, kbd: 's' },
    { note: 'D#4', midi: 63, sharp: true,  kbd: 'e' },
    { note: 'E4',  midi: 64, sharp: false, kbd: 'd' },
    { note: 'F4',  midi: 65, sharp: false, kbd: 'f' },
    { note: 'F#4', midi: 66, sharp: true,  kbd: 't' },
    { note: 'G4',  midi: 67, sharp: false, kbd: 'g' },
    { note: 'G#4', midi: 68, sharp: true,  kbd: 'y' },
    { note: 'A4',  midi: 69, sharp: false, kbd: 'h' },
    { note: 'A#4', midi: 70, sharp: true,  kbd: 'u' },
    { note: 'B4',  midi: 71, sharp: false, kbd: 'j' },
    { note: 'C5',  midi: 72, sharp: false, kbd: 'k' },
    { note: 'C#5', midi: 73, sharp: true,  kbd: 'o' },
    { note: 'D5',  midi: 74, sharp: false, kbd: 'l' },
    { note: 'D#5', midi: 75, sharp: true,  kbd: 'p' },
    { note: 'E5',  midi: 76, sharp: false, kbd: ';' }
  ];

  const BUILTIN_TRACKS = [
    {
      name: 'Audion 1999',
      subtitle: 'Panic Tribute · 128 kbps Synth',
      bpm: 118,
      skin: 'audion',
      synth: { wave: 'sawtooth', cutoff: 2600, res: 4.5, delay: 28 },
      leadNotes: [72, 75, 79, 75, 72, 79, 82, 79, 75, 72, 70, 72, 75, 79, 84, 79],
      bassNotes: [48, 48, 48, 51, 48, 48, 46, 48, 44, 44, 46, 46, 48, 48, 55, 51],
      pattern: {
        lead:  [1,0,1,0, 0,1,0,1, 1,0,0,1, 0,1,1,0],
        bass:  [1,0,0,1, 0,0,1,0, 1,0,1,0, 0,1,0,1],
        hat:   [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,1],
        kick:  [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,1,0]
      }
    },
    {
      name: 'Platinum Drift',
      subtitle: 'OS 9 Ambient · Warm Triangle',
      bpm: 102,
      skin: 'audion',
      synth: { wave: 'triangle', cutoff: 1850, res: 3.0, delay: 46 },
      leadNotes: [65, 68, 72, 75, 72, 68, 70, 72, 65, 68, 72, 77, 75, 72, 68, 70],
      bassNotes: [41, 41, 44, 41, 46, 46, 44, 41, 41, 41, 48, 46, 44, 44, 46, 41],
      pattern: {
        lead:  [1,0,0,1, 0,0,1,0, 0,1,0,0, 1,0,1,0],
        bass:  [1,0,0,0, 0,0,1,0, 1,0,0,0, 0,1,0,0],
        hat:   [0,0,1,0, 0,1,1,0, 0,0,1,0, 0,1,0,1],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        kick:  [1,0,0,0, 0,0,0,1, 1,0,0,0, 0,0,1,0]
      }
    },
    {
      name: 'Neon Cassette',
      subtitle: 'Cyberdeck Pulse · Square Arp',
      bpm: 128,
      skin: 'cyber',
      synth: { wave: 'square', cutoff: 3400, res: 6.5, delay: 34 },
      leadNotes: [69, 72, 76, 81, 76, 72, 79, 76, 69, 72, 76, 83, 81, 76, 72, 74],
      bassNotes: [45, 45, 57, 45, 45, 45, 55, 45, 41, 41, 53, 41, 43, 43, 55, 43],
      pattern: {
        lead:  [1,1,0,1, 1,0,1,0, 1,1,0,1, 0,1,1,0],
        bass:  [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
        hat:   [0,1,1,1, 0,1,1,1, 0,1,1,1, 0,1,1,1],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
        kick:  [1,0,0,0, 1,0,0,0, 1,0,1,0, 1,0,0,0]
      }
    },
    {
      name: 'Midnight Rain',
      subtitle: 'Hi-Fi Nocturne · Deep Sine',
      bpm: 94,
      skin: 'hifi',
      synth: { wave: 'sine', cutoff: 1450, res: 2.5, delay: 54 },
      leadNotes: [62, 65, 69, 74, 72, 69, 65, 69, 62, 67, 69, 72, 74, 72, 69, 65],
      bassNotes: [38, 38, 38, 41, 43, 43, 45, 41, 38, 38, 45, 43, 41, 41, 43, 38],
      pattern: {
        lead:  [1,0,0,0, 1,0,1,0, 0,0,1,0, 1,0,0,1],
        bass:  [1,0,0,0, 0,0,0,1, 1,0,0,0, 0,0,1,0],
        hat:   [1,0,1,0, 1,0,1,1, 1,0,1,0, 1,0,1,0],
        snare: [0,0,0,0, 1,0,0,0, 0,0,0,1, 1,0,0,0],
        kick:  [1,0,0,1, 0,0,0,0, 1,0,0,0, 0,1,0,0]
      }
    }
  ];

  const state = {
    trackIdx: 0,
    trackName: BUILTIN_TRACKS[0].name,
    trackSub: BUILTIN_TRACKS[0].subtitle,
    skin: 'audion',
    backdrop: 'mac99',
    bpm: 118,
    volume: 0.72,
    muted: false,
    isPlaying: false,
    currentStep: -1,
    elapsedSec: 0,
    vizModeIdx: 0,
    synth: { wave: 'sawtooth', cutoff: 2400, res: 4.5, delay: 28 },
    leadNotes: [...BUILTIN_TRACKS[0].leadNotes],
    bassNotes: [...BUILTIN_TRACKS[0].bassNotes],
    pattern: {},
    mutedTracks: { lead: false, bass: false, hat: false, snare: false, kick: false },
    presets: []
  };

  // DOM references
  const $ = (id) => document.getElementById(id);
  const bodyEl = document.body;
  const stageEl = $('desktop-stage');
  const playerWrapper = $('player-wrapper');
  const dragHandle = $('drag-handle');
  const menuClock = $('menu-clock');
  const btnCenter = $('btn-center');
  const btnToggleDrawer = $('btn-toggle-drawer');
  const synthDrawer = $('synth-drawer');
  const drawerStatus = $('drawer-status');
  const badgeBpm = $('badge-bpm');
  const badgeMode = $('badge-mode');
  const lcdTime = $('lcd-time');
  const reflectTime = $('reflect-time');
  const lcdTrack = $('lcd-track');
  const lcdSub = $('lcd-sub');
  const lcdVizMode = $('lcd-viz-mode');
  const vizCanvas = $('viz-canvas');
  const vizCtx = vizCanvas.getContext('2d');
  const stepLedBar = $('step-led-bar');
  const btnPrev = $('btn-prev');
  const btnPlay = $('btn-play');
  const btnStop = $('btn-stop');
  const btnNext = $('btn-next');
  const btnMute = $('btn-mute');
  const volSlider = $('vol-slider');
  const btnRand = $('btn-rand');
  const btnClear = $('btn-clear');
  const seqGrid = $('sequencer-grid');
  const miniKeys = $('mini-keys');
  const ctrlWave = $('ctrl-wave');
  const ctrlBpm = $('ctrl-bpm');
  const valBpm = $('val-bpm');
  const ctrlCutoff = $('ctrl-cutoff');
  const valCutoff = $('val-cutoff');
  const ctrlRes = $('ctrl-res');
  const valRes = $('val-res');
  const ctrlDelay = $('ctrl-delay');
  const valDelay = $('val-delay');
  const presetNameInput = $('preset-name');
  const btnSavePreset = $('btn-save-preset');
  const presetList = $('preset-list');

  const skinBtns = Array.from(document.querySelectorAll('[data-skin-btn]'));
  const bgBtns = Array.from(document.querySelectorAll('[data-bg-btn]'));
  const deskIcons = Array.from(document.querySelectorAll('.desk-icon[data-track-idx]'));

  let stepLedEls = [];
  let seqPadEls = {};
  let seqTrackBtns = {};
  let pianoKeyEls = new Map();

  // Web Audio Engine
  let audioCtx = null;
  let masterGain = null;
  let filterNode = null;
  let delayNode = null;
  let delayFeedback = null;
  let delayWet = null;
  let analyser = null;
  let noiseBuffer = null;
  let freqData = null;
  let timeData = null;

  // Scheduler
  let nextNoteTime = 0;
  let schedStep = 0;
  let schedTimer = null;
  let playStartTime = 0;
  let vizPhase = 0;

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function clonePattern(pat) {
    const out = {};
    for (const t of TRACK_DEFS) {
      const src = pat && Array.isArray(pat[t.id]) ? pat[t.id] : [];
      out[t.id] = Array.from({ length: STEPS }, (_, i) => (src[i] ? 1 : 0));
    }
    return out;
  }

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();

      masterGain = audioCtx.createGain();
      masterGain.gain.value = state.muted ? 0 : state.volume;

      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = state.synth.cutoff;
      filterNode.Q.value = state.synth.res;

      delayNode = audioCtx.createDelay(1.0);
      delayNode.delayTime.value = (60 / state.bpm) * 0.75;

      delayFeedback = audioCtx.createGain();
      delayFeedback.gain.value = 0.32;

      delayWet = audioCtx.createGain();
      delayWet.gain.value = (state.synth.delay / 100) * 0.65;

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      freqData = new Uint8Array(analyser.frequencyBinCount);
      timeData = new Uint8Array(analyser.frequencyBinCount);

      filterNode.connect(masterGain);
      filterNode.connect(delayNode);
      delayNode.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayNode.connect(delayWet);
      delayWet.connect(masterGain);

      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);

      const len = audioCtx.sampleRate * 0.5;
      noiseBuffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function updateAudioParams() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    masterGain.gain.setTargetAtTime(state.muted ? 0 : state.volume, now, 0.015);
    filterNode.frequency.setTargetAtTime(state.synth.cutoff, now, 0.02);
    filterNode.Q.setTargetAtTime(state.synth.res, now, 0.02);
    delayNode.delayTime.setTargetAtTime(Math.min(0.85, (60 / state.bpm) * 0.75), now, 0.03);
    delayWet.gain.setTargetAtTime((state.synth.delay / 100) * 0.65, now, 0.02);
  }

  function triggerKick(time) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(40, time + 0.12);
    gain.gain.setValueAtTime(0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(time);
    osc.stop(time + 0.25);
  }

  function triggerSnare(time) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1100, time);
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.38, time);
    nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
    src.connect(hp);
    hp.connect(nGain);
    nGain.connect(masterGain);
    src.start(time);
    src.stop(time + 0.17);

    const osc = audioCtx.createOscillator();
    const oGain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(210, time);
    osc.frequency.exponentialRampToValueAtTime(105, time + 0.08);
    oGain.gain.setValueAtTime(0.32, time);
    oGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
    osc.connect(oGain);
    oGain.connect(masterGain);
    osc.start(time);
    osc.stop(time + 0.11);
  }

  function triggerHat(time) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6800, time);
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.18, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(masterGain);
    src.start(time);
    src.stop(time + 0.06);
  }

  function triggerSynthNote(midi, time, duration, amp, waveOverride) {
    const osc = audioCtx.createOscillator();
    const sub = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const freq = midiToFreq(midi);
    osc.type = waveOverride || state.synth.wave;
    osc.frequency.setValueAtTime(freq, time);
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(freq * 0.5, time);
    sub.detune.setValueAtTime(4, time);

    const subGain = audioCtx.createGain();
    subGain.gain.value = 0.25;

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(amp, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    sub.connect(subGain);
    subGain.connect(gain);
    gain.connect(filterNode);

    osc.start(time);
    sub.start(time);
    osc.stop(time + duration + 0.02);
    sub.stop(time + duration + 0.02);
  }

  function playLiveKey(midi) {
    ensureAudio();
    updateAudioParams();
    triggerSynthNote(midi, audioCtx.currentTime, 0.38, 0.34);
    const btn = pianoKeyEls.get(midi);
    if (btn) {
      btn.classList.add('pressed');
      setTimeout(() => btn.classList.remove('pressed'), 160);
    }
  }

  function scheduleStep(step, time) {
    const pat = state.pattern;
    if (pat.kick[step] && !state.mutedTracks.kick) triggerKick(time);
    if (pat.snare[step] && !state.mutedTracks.snare) triggerSnare(time);
    if (pat.hat[step] && !state.mutedTracks.hat) triggerHat(time);
    if (pat.bass[step] && !state.mutedTracks.bass) {
      triggerSynthNote(state.bassNotes[step % state.bassNotes.length], time, 0.22, 0.30, 'sawtooth');
    }
    if (pat.lead[step] && !state.mutedTracks.lead) {
      triggerSynthNote(state.leadNotes[step % state.leadNotes.length], time, 0.26, 0.24);
    }

    const delayMs = Math.max(0, (time - audioCtx.currentTime) * 1000);
    setTimeout(() => {
      if (state.isPlaying) highlightStep(step);
    }, delayMs);
  }

  function schedulerTick() {
    if (!state.isPlaying || !audioCtx) return;
    const stepDur = (60 / state.bpm) / 4;
    while (nextNoteTime < audioCtx.currentTime + 0.12) {
      scheduleStep(schedStep, nextNoteTime);
      nextNoteTime += stepDur;
      schedStep = (schedStep + 1) % STEPS;
    }
  }

  function startPlayback() {
    ensureAudio();
    updateAudioParams();
    state.isPlaying = true;
    playStartTime = performance.now() - state.elapsedSec * 1000;
    nextNoteTime = audioCtx.currentTime + 0.04;
    if (schedTimer) clearInterval(schedTimer);
    schedTimer = setInterval(schedulerTick, 25);
    updateTransportUI();
  }

  function pausePlayback() {
    state.isPlaying = false;
    if (schedTimer) {
      clearInterval(schedTimer);
      schedTimer = null;
    }
    updateTransportUI();
  }

  function stopPlayback() {
    pausePlayback();
    state.elapsedSec = 0;
    schedStep = 0;
    highlightStep(-1);
    updateTimeReadout(0);
  }

  function highlightStep(step) {
    state.currentStep = step;
    for (let i = 0; i < STEPS; i++) {
      if (stepLedEls[i]) stepLedEls[i].classList.toggle('current', i === step);
    }
    for (const t of TRACK_DEFS) {
      const rowPads = seqPadEls[t.id] || [];
      for (let i = 0; i < STEPS; i++) {
        if (rowPads[i]) rowPads[i].classList.toggle('playing', i === step);
      }
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mins = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function updateTimeReadout(sec) {
    const str = formatTime(sec);
    lcdTime.textContent = str;
    reflectTime.textContent = str;
  }

  function updateTransportUI() {
    btnPlay.innerHTML = state.isPlaying ? '&#10074;&#10074;' : '&#9654;';
    btnPlay.classList.toggle('active', state.isPlaying);
    badgeMode.textContent = state.isPlaying ? 'PLAYING' : 'PAUSED';
    lcdSub.textContent = state.isPlaying
      ? `${state.trackSub}`
      : `Ready · 16-Step WebAudio`;
  }

  function setSkin(skin) {
    state.skin = skin;
    playerWrapper.setAttribute('data-skin', skin);
    skinBtns.forEach((b) => b.classList.toggle('active', b.dataset.skinBtn === skin));
  }

  function setBackdrop(bg) {
    state.backdrop = bg;
    bodyEl.setAttribute('data-backdrop', bg);
    bgBtns.forEach((b) => b.classList.toggle('active', b.dataset.bgBtn === bg));
  }

  function syncControlsToState() {
    ctrlWave.value = state.synth.wave;
    ctrlBpm.value = state.bpm;
    valBpm.textContent = `${state.bpm}`; 
    badgeBpm.textContent = `${state.bpm} BPM`;
    ctrlCutoff.value = state.synth.cutoff;
    valCutoff.textContent = `${state.synth.cutoff} Hz`;
    ctrlRes.value = state.synth.res;
    valRes.textContent = `${Number(state.synth.res).toFixed(1)}`;
    ctrlDelay.value = state.synth.delay;
    valDelay.textContent = `${state.synth.delay}%`;
    lcdTrack.textContent = state.trackName;
    drawerStatus.textContent = `Editing: ${state.trackName}`;
    updateAudioParams();
  }

  function syncGridToState() {
    for (const t of TRACK_DEFS) {
      const pads = seqPadEls[t.id] || [];
      const arr = state.pattern[t.id] || [];
      for (let i = 0; i < STEPS; i++) {
        if (pads[i]) pads[i].classList.toggle('active', !!arr[i]);
      }
      if (seqTrackBtns[t.id]) {
        seqTrackBtns[t.id].classList.toggle('muted', !!state.mutedTracks[t.id]);
      }
    }
  }

  function loadTrack(idx, autoPlay = false) {
    const safeIdx = ((idx % BUILTIN_TRACKS.length) + BUILTIN_TRACKS.length) % BUILTIN_TRACKS.length;
    const tr = BUILTIN_TRACKS[safeIdx];
    state.trackIdx = safeIdx;
    state.trackName = tr.name;
    state.trackSub = tr.subtitle;
    state.bpm = tr.bpm;
    state.synth = { ...tr.synth };
    state.leadNotes = [...tr.leadNotes];
    state.bassNotes = [...tr.bassNotes];
    state.pattern = clonePattern(tr.pattern);
    state.elapsedSec = 0;
    schedStep = 0;
    if (state.isPlaying) playStartTime = performance.now();
    else updateTimeReadout(0);

    deskIcons.forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.trackIdx) === safeIdx);
    });
    syncControlsToState();
    syncGridToState();
    updateTransportUI();
    if (autoPlay && !state.isPlaying) startPlayback();
  }

  function buildStepLeds() {
    stepLedBar.innerHTML = '';
    stepLedEls = [];
    for (let i = 0; i < STEPS; i++) {
      const led = document.createElement('span');
      led.className = 'step-led' + (i % 4 === 0 ? ' beat' : '');
      stepLedBar.appendChild(led);
      stepLedEls.push(led);
    }
  }

  function buildSequencerGrid() {
    seqGrid.innerHTML = '';
    seqPadEls = {};
    seqTrackBtns = {};
    for (const t of TRACK_DEFS) {
      const row = document.createElement('div');
      row.className = 'seq-row';

      const tBtn = document.createElement('button');
      tBtn.type = 'button';
      tBtn.className = 'seq-track-btn';
      tBtn.textContent = t.label;
      tBtn.title = `Toggle mute for ${t.label}`;
      tBtn.addEventListener('click', () => {
        state.mutedTracks[t.id] = !state.mutedTracks[t.id];
        tBtn.classList.toggle('muted', state.mutedTracks[t.id]);
      });
      row.appendChild(tBtn);
      seqTrackBtns[t.id] = tBtn;

      const pads = [];
      for (let i = 0; i < STEPS; i++) {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = 'seq-pad' + (Math.floor(i / 4) % 2 === 1 ? ' group-alt' : '');
        pad.setAttribute('aria-label', `${t.label} step ${i + 1}`);
        pad.addEventListener('click', () => {
          const cur = state.pattern[t.id][i];
          state.pattern[t.id][i] = cur ? 0 : 1;
          pad.classList.toggle('active', !cur);
          if (!cur) {
            ensureAudio();
            updateAudioParams();
            const now = audioCtx.currentTime;
            if (t.id === 'kick') triggerKick(now);
            else if (t.id === 'snare') triggerSnare(now);
            else if (t.id === 'hat') triggerHat(now);
            else if (t.id === 'bass') triggerSynthNote(state.bassNotes[i], now, 0.2, 0.28, 'sawtooth');
            else if (t.id === 'lead') triggerSynthNote(state.leadNotes[i], now, 0.24, 0.24);
          }
        });
        row.appendChild(pad);
        pads.push(pad);
      }
      seqPadEls[t.id] = pads;
      seqGrid.appendChild(row);
    }
  }

  function buildMiniKeyboard() {
    miniKeys.innerHTML = '';
    pianoKeyEls.clear();
    for (const k of PIANO_KEYS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key' + (k.sharp ? ' sharp' : '');
      btn.textContent = k.sharp ? '' : k.note.replace(/[0-9]/g, '');
      btn.title = `${k.note} (Key: ${k.kbd.toUpperCase()})`;
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        playLiveKey(k.midi);
      });
      miniKeys.appendChild(btn);
      pianoKeyEls.set(k.midi, btn);
    }
  }

  // Presets API
  async function fetchPresets() {
    try {
      const res = await fetch('/api/presets');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      state.presets = Array.isArray(data.presets) ? data.presets : [];
      renderPresets();
    } catch (err) {
      presetList.innerHTML = '<div class="preset-empty">Could not load presets.</div>';
    }
  }

  function renderPresets() {
    presetList.innerHTML = '';
    if (!state.presets.length) {
      presetList.innerHTML = '<div class="preset-empty">No saved presets yet. Craft a beat and save!</div>';
      return;
    }
    for (const p of state.presets) {
      const item = document.createElement('div');
      item.className = 'preset-item';

      const meta = document.createElement('div');
      meta.className = 'preset-meta';
      const nameEl = document.createElement('div');
      nameEl.className = 'preset-name';
      nameEl.textContent = p.name;
      const subEl = document.createElement('div');
      subEl.className = 'preset-sub';
      const wave = (p.synth && p.synth.wave) || 'sawtooth';
      subEl.textContent = `${p.bpm || 118} BPM · ${p.skin || 'audion'} · ${wave}`;
      meta.appendChild(nameEl);
      meta.appendChild(subEl);

      const actions = document.createElement('div');
      actions.className = 'preset-actions';

      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'preset-btn';
      loadBtn.textContent = 'Load';
      loadBtn.addEventListener('click', () => applyPreset(p));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'preset-btn del';
      delBtn.textContent = '×';
      delBtn.title = 'Delete preset';
      delBtn.addEventListener('click', () => deletePreset(p.id));

      actions.appendChild(loadBtn);
      actions.appendChild(delBtn);
      item.appendChild(meta);
      item.appendChild(actions);
      presetList.appendChild(item);
    }
  }

  function applyPreset(p) {
    state.trackName = p.name;
    state.trackSub = `Saved Preset · ${p.bpm || 118} BPM`;
    state.bpm = Number(p.bpm) || 118;
    if (p.skin) setSkin(p.skin);
    if (p.synth) {
      state.synth = {
        wave: p.synth.wave || 'sawtooth',
        cutoff: Number(p.synth.cutoff) || 2400,
        res: Number(p.synth.res) || 4.5,
        delay: Number(p.synth.delay) || 28
      };
    }
    if (p.pattern) {
      state.pattern = clonePattern(p.pattern);
    }
    syncControlsToState();
    syncGridToState();
    updateTransportUI();
  }

  async function savePreset() {
    const name = presetNameInput.value.trim() || `${state.trackName} Mix`;
    btnSavePreset.disabled = true;
    try {
      const res = await fetch('/api/presets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          bpm: state.bpm,
          skin: state.skin,
          synth: { ...state.synth },
          pattern: state.pattern
        })
      });
      if (res.ok) {
        presetNameInput.value = '';
        drawerStatus.textContent = `Saved preset: ${name}`;
        await fetchPresets();
      }
    } finally {
      btnSavePreset.disabled = false;
    }
  }

  async function deletePreset(id) {
    try {
      const res = await fetch(`/api/presets/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) await fetchPresets();
    } catch (_) {}
  }

  // Draggable floating player
  function initDragging() {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    dragHandle.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const cs = getComputedStyle(playerWrapper);
      const stage = playerWrapper.offsetParent || document.body;
      origLeft = Number.isFinite(parseFloat(cs.left)) ? parseFloat(cs.left) : stage.clientWidth / 2;
      origTop = Number.isFinite(parseFloat(cs.top)) ? parseFloat(cs.top) : 230;
      startX = e.clientX;
      startY = e.clientY;
      dragging = true;
      playerWrapper.classList.add('dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const stage = playerWrapper.offsetParent || document.body;
      const halfW = playerWrapper.offsetWidth / 2;
      const halfH = playerWrapper.offsetHeight / 2;
      const minX = halfW + 12;
      const maxX = Math.max(minX, stage.clientWidth - halfW - 12);
      const minY = halfH + 12;
      const maxY = Math.max(minY, stage.clientHeight - halfH - 12);
      const nx = Math.max(minX, Math.min(maxX, origLeft + dx));
      const ny = Math.max(minY, Math.min(maxY, origTop + dy));
      playerWrapper.style.left = `${nx}px`;
      playerWrapper.style.top = `${ny}px`;
    });

    window.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      playerWrapper.classList.remove('dragging');
    });

    btnCenter.addEventListener('click', () => {
      playerWrapper.style.left = '';
      playerWrapper.style.top = '';
    });
  }

  // Visualizer loop
  function getSkinColors() {
    if (state.skin === 'cyber') return { a: '#00ffd5', b: '#ff2e97', glow: 'rgba(0,255,213,0.4)' };
    if (state.skin === 'hifi')  return { a: '#ffb347', b: '#ff6b35', glow: 'rgba(255,179,71,0.35)' };
    return { a: '#ff70e0', b: '#8e6cff', glow: 'rgba(255,112,224,0.45)' };
  }

  function drawVisualizer() {
    requestAnimationFrame(drawVisualizer);
    const w = vizCanvas.width;
    const h = vizCanvas.height;
    vizCtx.clearRect(0, 0, w, h);
    vizPhase += state.isPlaying ? 0.08 : 0.025;

    if (state.isPlaying) {
      state.elapsedSec = (performance.now() - playStartTime) / 1000;
      updateTimeReadout(state.elapsedSec);
    }

    const mode = VIZ_MODES[state.vizModeIdx];
    const colors = getSkinColors();
    const hasAudio = analyser && state.isPlaying;

    if (mode === 'SPECTRUM') {
      const bars = 32;
      const barW = (w - 16) / bars;
      if (hasAudio) analyser.getByteFrequencyData(freqData);
      for (let i = 0; i < bars; i++) {
        let val;
        if (hasAudio) {
          val = freqData[Math.floor((i * freqData.length) / (bars * 1.6))] / 255;
        } else {
          val = 0.12 + 0.1 * Math.sin(vizPhase + i * 0.35) * Math.sin(vizPhase * 0.6 + i * 0.12);
        }
        const bh = Math.max(3, val * (h - 10));
        const x = 8 + i * barW;
        const grad = vizCtx.createLinearGradient(0, h, 0, h - bh);
        grad.addColorStop(0, colors.b);
        grad.addColorStop(1, colors.a);
        vizCtx.fillStyle = grad;
        vizCtx.fillRect(x + 1, h - bh - 3, Math.max(2, barW - 3), bh);
      }
    } else if (mode === 'WAVEFORM') {
      if (hasAudio) analyser.getByteTimeDomainData(timeData);
      vizCtx.lineWidth = 2;
      vizCtx.strokeStyle = colors.a;
      vizCtx.shadowBlur = 8;
      vizCtx.shadowColor = colors.glow;
      vizCtx.beginPath();
      const len = hasAudio ? timeData.length : 64;
      for (let i = 0; i < len; i++) {
        const x = (i / (len - 1)) * w;
        const y = hasAudio
          ? (timeData[i] / 255) * h
          : h * 0.5 + Math.sin(vizPhase * 1.6 + i * 0.25) * 9 * Math.cos(i * 0.08 + vizPhase * 0.5);
        if (i === 0) vizCtx.moveTo(x, y);
        else vizCtx.lineTo(x, y);
      }
      vizCtx.stroke();
      vizCtx.shadowBlur = 0;
    } else {
      if (hasAudio) analyser.getByteFrequencyData(freqData);
      for (let layer = 0; layer < 2; layer++) {
        vizCtx.beginPath();
        vizCtx.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          const idx = Math.floor((x / w) * 48);
          const amp = hasAudio ? (freqData[idx] / 255) * 26 : 6;
          const y = h * (0.62 - layer * 0.1) - Math.sin(vizPhase + x * 0.025 + layer * 1.4) * (6 + amp);
          vizCtx.lineTo(x, y);
        }
        vizCtx.lineTo(w, h);
        vizCtx.closePath();
        vizCtx.fillStyle = layer === 0 ? colors.glow : 'rgba(255,255,255,0.12)';
        vizCtx.fill();
      }
    }
  }

  function updateClock() {
    const d = new Date();
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    const ss = String(d.getUTCSeconds()).padStart(2, '0');
    menuClock.textContent = `${hh}:${mm}:${ss} UTC`;
  }

  function wireEvents() {
    skinBtns.forEach((b) => b.addEventListener('click', () => setSkin(b.dataset.skinBtn)));
    bgBtns.forEach((b) => b.addEventListener('click', () => setBackdrop(b.dataset.bgBtn)));
    deskIcons.forEach((b) => b.addEventListener('click', () => loadTrack(Number(b.dataset.trackIdx), true)));

    btnToggleDrawer.addEventListener('click', () => {
      const open = synthDrawer.classList.toggle('drawer-open');
      btnToggleDrawer.classList.toggle('active', open);
    });

    btnPlay.addEventListener('click', () => {
      if (state.isPlaying) pausePlayback();
      else startPlayback();
    });
    btnStop.addEventListener('click', stopPlayback);
    btnPrev.addEventListener('click', () => loadTrack(state.trackIdx - 1, state.isPlaying));
    btnNext.addEventListener('click', () => loadTrack(state.trackIdx + 1, state.isPlaying));

    btnMute.addEventListener('click', () => {
      state.muted = !state.muted;
      btnMute.innerHTML = state.muted ? '&#128263;' : '&#128266;';
      btnMute.classList.toggle('muted', state.muted);
      updateAudioParams();
    });

    volSlider.addEventListener('input', () => {
      state.volume = Number(volSlider.value) / 100;
      if (state.muted && state.volume > 0) {
        state.muted = false;
        btnMute.innerHTML = '&#128266;';
        btnMute.classList.remove('muted');
      }
      updateAudioParams();
    });

    vizCanvas.addEventListener('click', () => {
      state.vizModeIdx = (state.vizModeIdx + 1) % VIZ_MODES.length;
      lcdVizMode.textContent = VIZ_MODES[state.vizModeIdx];
    });

    ctrlWave.addEventListener('change', () => {
      state.synth.wave = ctrlWave.value;
      updateAudioParams();
    });
    ctrlBpm.addEventListener('input', () => {
      state.bpm = Number(ctrlBpm.value);
      valBpm.textContent = `${state.bpm}`;
      badgeBpm.textContent = `${state.bpm} BPM`;
      updateAudioParams();
    });
    ctrlCutoff.addEventListener('input', () => {
      state.synth.cutoff = Number(ctrlCutoff.value);
      valCutoff.textContent = `${state.synth.cutoff} Hz`;
      updateAudioParams();
    });
    ctrlRes.addEventListener('input', () => {
      state.synth.res = Number(ctrlRes.value);
      valRes.textContent = `${state.synth.res.toFixed(1)}`;
      updateAudioParams();
    });
    ctrlDelay.addEventListener('input', () => {
      state.synth.delay = Number(ctrlDelay.value);
      valDelay.textContent = `${state.synth.delay}%`;
      updateAudioParams();
    });

    btnRand.addEventListener('click', () => {
      const probs = { kick: 0.28, snare: 0.18, hat: 0.6, bass: 0.38, lead: 0.35 };
      for (const t of TRACK_DEFS) {
        state.pattern[t.id] = Array.from({ length: STEPS }, (_, i) => {
          if (t.id === 'kick' && i % 4 === 0) return Math.random() < 0.85 ? 1 : 0;
          if (t.id === 'snare' && (i === 4 || i === 12)) return 1;
          return Math.random() < probs[t.id] ? 1 : 0;
        });
      }
      drawerStatus.textContent = 'Generated randomized groove';
      syncGridToState();
    });

    btnClear.addEventListener('click', () => {
      for (const t of TRACK_DEFS) {
        state.pattern[t.id] = new Array(STEPS).fill(0);
      }
      drawerStatus.textContent = 'Pattern cleared';
      syncGridToState();
    });

    btnSavePreset.addEventListener('click', savePreset);
    presetNameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') savePreset();
    });

    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (state.isPlaying) pausePlayback();
        else startPlayback();
        return;
      }
      const k = PIANO_KEYS.find((x) => x.kbd === e.key.toLowerCase());
      if (k) playLiveKey(k.midi);
    });
  }

  // Initialize
  buildStepLeds();
  buildSequencerGrid();
  buildMiniKeyboard();
  initDragging();
  wireEvents();
  setSkin('audion');
  setBackdrop('mac99');
  loadTrack(0, false);
  fetchPresets();
  updateClock();
  setInterval(updateClock, 1000);
  requestAnimationFrame(drawVisualizer);
})();
