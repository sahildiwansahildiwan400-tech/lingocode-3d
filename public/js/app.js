// LingoCode 3D — Dedicated Academy Controller
// Track A: Complete 10-Level Language Academy (Beginner -> Mastery)
// Track B: Complete 8-Level Coding Academy (JS / Python -> 3D Robot Boss)
import {
  LANGUAGES, NATIVE_LANGUAGES, CODING_TRACKS, SHOP_ITEMS, ROBOT_GRIDS,
  getVocabMeaning, getVocabSpeech
} from './data.js';
import {
  LANGUAGE_TRACK_LEVELS, CODING_TRACK_LEVELS, SCRIPT_TIPS,
  GRAMMAR_SETS, SPEAKING_DRILLS, FLUENT_SENTENCES, DIALOGUE_SETS, EXTRA_CODING_TASKS
} from './curriculum.js';
import { TECH_TRACKS, EXTRA_TECH_LEVELS } from './tech-tracks.js';
import {
  EXTRA_LANGUAGE_LEVELS, EXTRA_DIALOGUES, EXTRA_SPEAKING_MASTER, EXTRA_TECH_EXPANSIONS
} from './extra-levels.js';
import { sound } from './audio.js';
import { askARIA } from './ai-tutor.js';
import { renderCertificate, downloadCertificatePNG } from './certificate.js';
import { World3D } from './world3d.js';

const SAVE_KEY = 'lingocode3d_save_v3';

const defaultState = {
  playerName: 'Explorer',
  nativeLang: 'hinglish',
  activeAcademy: 'language', // 'language' | 'coding'
  targetLang: 'en',
  codingTrack: 'js',
  coins: 0,
  totalCoinsEarned: 0,
  score: 0,
  progressByTrack: {}, // e.g. { 'lang_en': { completed: ['lang-1'], stars: { 'lang-1': 3 } } }
  ownedItems: ['hat_none', 'back_none', 'aura_none', 'suit_blue', 'pet_none'],
  equipped: { hat: 'hat_none', back: 'back_none', aura: 'aura_none', suit: 'suit_blue', pet: 'pet_none' },
  discoveredVocab: [],
  certId: 'LC3D-' + Math.random().toString(36).slice(2, 8).toUpperCase()
};

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();
let started = false;
let activeLevel = null;
let activeChallengeContext = null;
let robotProgram = [];
let activeRobotGridId = 'basic';

function saveState() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function getTrackKey() {
  return state.activeAcademy === 'language'
    ? `lang_${state.targetLang}`
    : `code_${state.codingTrack}`;
}

function getTrackMeta() {
  return TECH_TRACKS[state.codingTrack] || TECH_TRACKS.js;
}

function getTrackLevels() {
  if (state.activeAcademy === 'language') {
    return [...LANGUAGE_TRACK_LEVELS, ...EXTRA_LANGUAGE_LEVELS];
  }
  const base = EXTRA_TECH_LEVELS[state.codingTrack] || CODING_TRACK_LEVELS;
  const extra = EXTRA_TECH_EXPANSIONS[state.codingTrack] || [];
  return [...base, ...extra];
}

function getTrackProgress() {
  const key = getTrackKey();
  if (!state.progressByTrack[key]) {
    state.progressByTrack[key] = { completed: [], stars: {} };
  }
  return state.progressByTrack[key];
}

function getUnlockedMax() {
  const prog = getTrackProgress();
  const levels = getTrackLevels();
  let max = 1;
  for (const lvl of levels) {
    if (prog.completed.includes(lvl.id)) {
      max = Math.max(max, lvl.num + 1);
    }
  }
  return Math.min(levels.length, max);
}

function syncWorldPortals() {
  const levels = getTrackLevels();
  const prog = getTrackProgress();
  world.setTrackPortals(levels, prog.completed, getUnlockedMax());
  world.setVocabVisible(state.activeAcademy === 'language');
}

const $ = id => document.getElementById(id);

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('toast-container').appendChild(el);
  setTimeout(() => el.remove(), 2700);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatBotMarkdown(text) {
  let html = escapeHtml(text);
  html = html.replace(/```[a-z]*\n([\s\S]*?)```/g, '<pre>$1</pre>');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return html;
}

function populateNativeSelect(sel, value) {
  sel.innerHTML = '';
  NATIVE_LANGUAGES.forEach(n => {
    const o = document.createElement('option');
    o.value = n.code;
    o.textContent = `${n.name} (${n.nativeName})`;
    sel.appendChild(o);
  });
  sel.value = value;
}

function populateCompareSelect(sel, excludeCode = null) {
  sel.innerHTML = '';
  Object.values(LANGUAGES).forEach(l => {
    if (l.code === excludeCode) return;
    const o = document.createElement('option');
    o.value = l.code;
    o.textContent = `${l.name} (${l.nativeName})`;
    sel.appendChild(o);
  });
}

// ===== 3D World =====
const world = new World3D($('game-canvas'), {
  onCoinCollect: () => {
    sound.coin();
    state.coins += 10;
    state.totalCoinsEarned += 10;
    state.score += 20;
    saveState();
    updateHUD();
    showToast('🪙 +10 Coins  •  +20 Score!');
  },
  onJump: () => sound.jump(),
  onNearbyChange: target => {
    const prompt = $('interact-prompt');
    const anyModalOpen =
      !$('challenge-modal').classList.contains('hidden') ||
      !$('robot-panel').classList.contains('hidden') ||
      !$('levels-modal').classList.contains('hidden') ||
      !$('shop-modal').classList.contains('hidden') ||
      !$('certificate-modal').classList.contains('hidden');
    if (target && !anyModalOpen) {
      prompt.textContent = target.text;
      prompt.classList.remove('hidden');
      prompt.onclick = () => handleWorldInteract(target);
    } else {
      prompt.classList.add('hidden');
    }
  },
  onInteract: target => handleWorldInteract(target),
  onRobotSound: kind => {
    if (kind === 'step') sound.robotStep();
    else if (kind === 'star') sound.coin();
    else if (kind === 'bump') sound.wrong();
    else sound.click();
  }
});

let lastTime = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  world.update(dt);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ===== Start Screen Setup =====
function renderStartPickers() {
  const nativeSel = $('native-lang-select');
  populateNativeSelect(nativeSel, state.nativeLang);
  nativeSel.onchange = () => { state.nativeLang = nativeSel.value; sound.click(); };

  document.querySelectorAll('.academy-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.academy === state.activeAcademy);
    btn.onclick = () => {
      sound.click();
      state.activeAcademy = btn.dataset.academy;
      renderStartPickers();
syncWorldPortals();
    };
  });

  $('start-lang-row').classList.toggle('hidden', state.activeAcademy !== 'language');
  $('start-code-row').classList.toggle('hidden', state.activeAcademy !== 'coding');

  const langPicker = $('lang-picker');
  langPicker.innerHTML = '';
  Object.values(LANGUAGES).forEach(lang => {
    const btn = document.createElement('button');
    btn.className = `lang-card ${state.targetLang === lang.code ? 'active' : ''}`;
    btn.innerHTML = `<span class="flag">${lang.code.toUpperCase()}</span><strong>${lang.name}</strong><small>${lang.nativeName}</small>`;
    btn.onclick = () => { sound.click(); state.targetLang = lang.code; renderStartPickers();
syncWorldPortals(); };
    langPicker.appendChild(btn);
  });

  const codePicker = $('code-picker');
  codePicker.innerHTML = '';
  Object.values(TECH_TRACKS).forEach(tr => {
    const btn = document.createElement('button');
    btn.className = `tech-card ${state.codingTrack === tr.id ? 'active' : ''}`;
    btn.innerHTML = `<span class="tbadge" style="background:${tr.color};color:${tr.textDark ? '#422006' : '#fff'}">${tr.badge}</span><strong>${tr.name}</strong><small>${tr.desc}</small>`;
    btn.onclick = () => {
      sound.click();
      state.codingTrack = tr.id;
      renderStartPickers();
      syncWorldPortals();
    };
    codePicker.appendChild(btn);
  });

  $('player-name-input').value = state.playerName === 'Explorer' ? '' : state.playerName;
  $('player-name-input').oninput = e => { state.playerName = e.target.value.trim() || 'Explorer'; };
}
renderStartPickers();
syncWorldPortals();

$('start-game-btn').onclick = () => {
  sound.portal();
  const entered = $('player-name-input').value.trim();
  if (entered) state.playerName = entered;
  saveState();
  started = true;
  $('start-screen').classList.add('hidden');
  $('hud').classList.remove('hidden');
  world.setMode('explore');
  world.setCosmetics(state.equipped);
  syncWorldPortals();
  updateHUD();
  welcomeAriaMessage();
  const label = state.activeAcademy === 'language'
    ? `${LANGUAGES[state.targetLang].name} Academy (${getTrackLevels().length} Levels)`
    : `${getTrackMeta().name} Academy (${getTrackLevels().length} Levels)`;
  showToast(`Welcome! Starting ${label} from Level 1!`);
};

// ===== HUD =====
function updateHUD() {
  const lang = LANGUAGES[state.targetLang] || LANGUAGES.en;
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === state.nativeLang) || NATIVE_LANGUAGES[0];
  const track = getTrackMeta();
  const levels = getTrackLevels();
  const prog = getTrackProgress();

  $('hud-lang-flag').textContent = state.activeAcademy === 'language'
    ? `${nativeMeta.code.toUpperCase()}→${lang.code.toUpperCase()}`
    : `${track.badge}`;
  $('hud-player-name').textContent = state.playerName;
  $('hud-track-badge').textContent = state.activeAcademy === 'language' ? `${lang.name} Only` : `${track.name} Only`;
  $('hud-coins').textContent = state.coins;
  $('hud-score').textContent = state.score;
  $('hud-progress').textContent = `${prog.completed.length}/${levels.length}`;
  $('shop-coins').textContent = state.coins;

  const hasKey = Boolean((localStorage.getItem('lingocode_ai_key') || '').trim());
  $('ai-mode-badge').textContent = hasKey ? 'Live AI Connected' : `Smart Tutor (${nativeMeta.name})`;
}

// ===== World Interactions =====
function handleWorldInteract(target) {
  if (!started) return;
  if (target.type === 'portal') {
    const levels = getTrackLevels();
    const lvl = levels.find(l => l.id === target.levelId);
    if (!lvl) return;
    const prog = getTrackProgress();
    if (lvl.num > getUnlockedMax() && !prog.completed.includes(lvl.id)) {
      sound.wrong();
      showToast(`🔒 Complete Level ${lvl.num - 1} first to unlock Level ${lvl.num}!`);
      return;
    }
    sound.portal();
    openLevel(lvl.id);
  } else if (target.type === 'vocab') {
    openVocabPopup(target.vocabKey);
  }
}

function openVocabPopup(vocabKey) {
  const lang = LANGUAGES[state.targetLang] || LANGUAGES.en;
  const item = lang.vocab[vocabKey];
  if (!item) return;
  sound.speak(item.word, lang.tts);

  $('vp-word').textContent = item.word;
  $('vp-phonetic').textContent = item.phonetic;
  $('vp-meaning').textContent = getVocabMeaning(vocabKey, state.nativeLang);
  $('vp-example').textContent = `"${item.example}"`;
  $('vp-speak').onclick = () => sound.speak(item.word, lang.tts);

  $('vp-speak-en').onclick = () => { const en = getVocabSpeech(vocabKey, 'en'); sound.speak(en.text, en.tts); };
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === state.nativeLang) || NATIVE_LANGUAGES[0];
  $('vp-speak-native').textContent = `🔊 ${nativeMeta.name}`;
  $('vp-speak-native').onclick = () => { const nv = getVocabSpeech(vocabKey, state.nativeLang); sound.speak(nv.text, nv.tts); };

  const cmpSel = $('vp-compare-select');
  populateCompareSelect(cmpSel, state.targetLang);
  const updateCmp = () => {
    const c = getVocabSpeech(vocabKey, cmpSel.value);
    const lName = LANGUAGES[cmpSel.value]?.name || cmpSel.value;
    $('vp-compare-text').textContent = `${lName}: ${c.label}${c.phonetic ? ` (${c.phonetic})` : ''}`;
  };
  cmpSel.onchange = updateCmp;
  $('vp-compare-speak').onclick = () => { const c = getVocabSpeech(vocabKey, cmpSel.value); sound.speak(c.text, c.tts); };
  updateCmp();

  const key = `${state.targetLang}:${vocabKey}`;
  if (!state.discoveredVocab.includes(key)) {
    state.discoveredVocab.push(key);
    state.coins += 15;
    state.totalCoinsEarned += 15;
    state.score += 35;
    saveState();
    updateHUD();
    sound.coin();
    $('vp-bonus').textContent = '+15 Bonus Coins & +35 Score!';
  } else {
    $('vp-bonus').textContent = 'Already discovered ✓';
  }
  $('vocab-popup').classList.remove('hidden');
}

// ===== Progressive Roadmap Modal =====
function openLevelsModal() {
  sound.click();
  $('interact-prompt').classList.add('hidden');
  const levels = getTrackLevels();
  const prog = getTrackProgress();
  const unlocked = getUnlockedMax();
  const trackLabel = state.activeAcademy === 'language'
    ? `${LANGUAGES[state.targetLang].name} Academy — Beginner to Mastery`
    : `${getTrackMeta().name} Academy — Beginner to Mastery`;

  $('levels-modal').querySelector('.badge-chip').textContent = state.activeAcademy === 'language' ? 'COMPLETE LANGUAGE ROADMAP' : 'COMPLETE CODING ROADMAP';
  $('levels-modal').querySelector('h2').textContent = trackLabel;

  const grid = $('levels-grid');
  grid.innerHTML = '';
  levels.forEach(lvl => {
    const done = prog.completed.includes(lvl.id);
    const locked = lvl.num > unlocked && !done;
    const stars = prog.stars[lvl.id] || 0;
    const tile = document.createElement('button');
    tile.className = `level-tile ${done ? 'done' : ''} ${locked ? 'locked' : ''}`;
    tile.innerHTML = `
      <span class="lvl-icon">${locked ? '🔒' : lvl.icon}</span>
      <span class="badge-chip" style="background:${lvl.color}22;color:${lvl.color}">LEVEL ${lvl.num}</span>
      <h3>${lvl.title}</h3>
      <small>${lvl.subtitle}</small>
      <div class="builds-on">↳ ${lvl.buildsOn}</div>
      <div class="lvl-reward">${done ? `${'⭐'.repeat(stars)} Completed!` : locked ? `Unlock by clearing Level ${lvl.num - 1}` : `🪙 +${lvl.coinsReward} • ⭐ +${lvl.scoreReward}`}</div>
    `;
    tile.onclick = () => {
      if (locked) {
        sound.wrong();
        showToast(`Complete Level ${lvl.num - 1} first so each lesson builds step-by-step!`);
        return;
      }
      $('levels-modal').classList.add('hidden');
      world.teleportToLevel(lvl.id);
      openLevel(lvl.id);
    };
    grid.appendChild(tile);
  });
  $('levels-modal').classList.remove('hidden');
}

// ===== Level Launcher =====
function openLevel(levelId) {
  const levels = getTrackLevels();
  const lvl = levels.find(l => l.id === levelId);
  if (!lvl) return;
  activeLevel = lvl;
  $('vocab-popup').classList.add('hidden');
  $('interact-prompt').classList.add('hidden');

  if (lvl.type === 'robot') {
    activeRobotGridId = lvl.gridId || 'basic';
    world.buildRobotGrid(activeRobotGridId);
    world.setMode('robot');
    openRobotPanel(lvl);
    return;
  }

  $('robot-panel').classList.add('hidden');
  world.setMode('explore');
  $('ch-badge').textContent = `${state.activeAcademy === 'language' ? LANGUAGES[state.targetLang].name.toUpperCase() : getTrackMeta().name.toUpperCase()} • LEVEL ${lvl.num}`;
  $('ch-title').textContent = `${lvl.icon} ${lvl.title}`;
  $('challenge-modal').classList.remove('hidden');

  if (lvl.type === 'vocab') startVocabLevel(lvl);
  else if (lvl.type === 'grammar') startGrammarLevel(lvl);
  else if (lvl.type === 'sentence') startSentenceLevel(lvl);
  else if (lvl.type === 'speaking') startSpeakingLevel(lvl);
  else if (lvl.type === 'dialogue') startDialogueLevel(lvl);
  else if (lvl.type === 'listening') startListeningLevel(lvl);
  else if (lvl.type === 'lang-exam') startLanguageExam(lvl);
  else if (lvl.type === 'ai-quiz') startAIQuizLevel(lvl);
  else if (lvl.type === 'coding') startCodingLevel(lvl, lvl.tasks || getCodingTasks(lvl.taskKey));
}

function getCodingTasks(taskKey) {
  const track = CODING_TRACKS[state.codingTrack] || CODING_TRACKS.js;
  const extra = EXTRA_CODING_TASKS[state.codingTrack] || EXTRA_CODING_TASKS.js;
  if (extra[taskKey]) return extra[taskKey];
  if (taskKey === 'conditions') return track.level5;
  if (taskKey === 'arrays') return track.level8;
  if (taskKey === 'functions') return track.level10;
  return extra.output;
}

// ===== VOCABULARY LEVELS (L1–L4) =====
function startVocabLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === state.nativeLang) || NATIVE_LANGUAGES[0];
  const keys = lvl.vocabKeys.filter(k => lang.vocab[k]);
  let step = 0;
  let mistakes = 0;

  const render = () => {
    $('ch-step').textContent = `Word ${step + 1} of ${keys.length} — ${lvl.buildsOn}`;
    $('ch-progress-fill').style.width = `${(step / keys.length) * 100}%`;
    const key = keys[step];
    const item = lang.vocab[key];

    activeChallengeContext = {
      title: `${lvl.title} (Word ${step + 1})`,
      hint: `**${item.word}** (*${item.phonetic}*) means "${getVocabMeaning(key, state.nativeLang)}" in ${nativeMeta.name}.`,
      explain: `Example: "${item.example}"`,
      vocabKey: key
    };

    const otherKeys = Object.keys(lang.vocab).filter(k => k !== key);
    otherKeys.sort(() => Math.random() - 0.5);
    const choices = [key, ...otherKeys.slice(0, 3)].sort(() => Math.random() - 0.5);

    const tipHtml = (lvl.showScriptTip && step === 0)
      ? `<div class="script-tip">📖 ${escapeHtml(SCRIPT_TIPS[state.targetLang] || '')}</div>`
      : '';

    $('ch-body').innerHTML = `
      ${tipHtml}
      <div class="vocab-showcase">
        <div>
          <small style="font-weight:800;color:#2563eb;">LEARN &amp; LISTEN (${escapeHtml(lang.name.toUpperCase())})</small>
          <h3>${escapeHtml(item.word)}</h3>
          <div class="phonetic">Pronunciation: ${escapeHtml(item.phonetic)}</div>
          <div class="example">"${escapeHtml(item.example)}"</div>
        </div>
        <button class="speak-btn" id="lvl-speak-target" title="Listen in ${escapeHtml(lang.name)}">🔊</button>
      </div>

      <div class="compare-box">
        <div class="audio-compare-bar" style="margin-top:0;">
          ${state.targetLang !== 'en' ? `<button class="mini-audio-btn primary" id="cmp-listen-en">🔊 English: ${escapeHtml(LANGUAGES.en.vocab[key]?.word || '')}</button>` : ''}
          <button class="mini-audio-btn" id="cmp-listen-native">🔊 Hear in ${escapeHtml(nativeMeta.name)}</button>
        </div>
        <div class="audio-compare-bar" style="margin-top:0;">
          <select id="cmp-other-sel" class="text-input compact" style="width:auto;"></select>
          <button class="mini-audio-btn" id="cmp-other-btn">🔊 Hear</button>
        </div>
        <div id="cmp-other-label" style="width:100%;font-size:13px;font-weight:700;color:#1e3a8a;"></div>
      </div>

      <p style="font-weight:700;">What does <strong>"${escapeHtml(item.word)}"</strong> mean in <strong>${escapeHtml(nativeMeta.name)}</strong>?</p>
      <div class="options-grid" id="lvl-opts"></div>
      <div id="lvl-fb" class="feedback-box hidden"></div>
    `;

    $('lvl-speak-target').onclick = () => sound.speak(item.word, lang.tts);
    if ($('cmp-listen-en')) {
      $('cmp-listen-en').onclick = () => { const en = getVocabSpeech(key, 'en'); sound.speak(en.text, en.tts); };
    }
    $('cmp-listen-native').onclick = () => { const nv = getVocabSpeech(key, state.nativeLang); sound.speak(nv.text, nv.tts); };

    const otherSel = $('cmp-other-sel');
    populateCompareSelect(otherSel, state.targetLang);
    const updateOther = () => {
      const sp = getVocabSpeech(key, otherSel.value);
      const ln = LANGUAGES[otherSel.value]?.name || otherSel.value;
      $('cmp-other-label').textContent = `Also in ${ln}: ${sp.label}${sp.phonetic ? ` (${sp.phonetic})` : ''}`;
    };
    otherSel.onchange = updateOther;
    $('cmp-other-btn').onclick = () => { const sp = getVocabSpeech(key, otherSel.value); sound.speak(sp.text, sp.tts); };
    updateOther();

    sound.speak(item.word, lang.tts);

    const optsWrap = $('lvl-opts');
    choices.forEach(ck => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = getVocabMeaning(ck, state.nativeLang);
      btn.onclick = () => {
        if (ck === key) {
          btn.classList.add('correct');
          sound.correct();
          $('lvl-fb').className = 'feedback-box ok';
          $('lvl-fb').textContent = `✅ Correct! "${item.word}" = "${getVocabMeaning(key, state.nativeLang)}".`;
          $('lvl-fb').classList.remove('hidden');
          Array.from(optsWrap.children).forEach(b => b.disabled = true);
          if (document.activeElement) document.activeElement.blur();
          setTimeout(() => {
            step++;
            if (step >= keys.length) completeLevel(lvl, mistakes <= 1 ? 3 : 2, `You learned ${keys.length} essential ${lang.name} words & unlocked the next step!`);
            else render();
          }, 800);
        } else {
          mistakes++;
          btn.classList.add('wrong');
          sound.wrong();
          $('lvl-fb').className = 'feedback-box err';
          $('lvl-fb').textContent = 'Not quite! Tap 🔊 English or Ask AI for a quick clue.';
          $('lvl-fb').classList.remove('hidden');
        }
      };
      optsWrap.appendChild(btn);
    });
  };
  render();
}

// ===== GRAMMAR LESSONS (Basics, Tenses, Connectors) =====
function startGrammarLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const setObj = GRAMMAR_SETS[lvl.set || 'basics'] || GRAMMAR_SETS.basics;
  const lessons = setObj[state.targetLang] || setObj.en;
  let step = 0;
  let mistakes = 0;

  const render = () => {
    const g = lessons[step];
    $('ch-step').textContent = `Grammar Rule ${step + 1} of ${lessons.length} — ${lang.name}`;
    $('ch-progress-fill').style.width = `${(step / lessons.length) * 100}%`;
    activeChallengeContext = { title: `${lvl.title} (Rule ${step + 1})`, hint: g.rule, explain: `Example: ${g.example}` };

    $('ch-body').innerHTML = `
      <div class="grammar-rule-card">
        <span class="badge-chip">📘 GRAMMAR RULE ${step + 1}</span>
        <p style="font-weight:700;margin:6px 0;">${escapeHtml(g.rule)}</p>
        <small style="color:#1e3a8a;font-weight:700;">Example: "${escapeHtml(g.example)}"</small>
      </div>
      <p style="font-weight:800;">${escapeHtml(g.q)}</p>
      <div class="options-grid" id="gr-opts"></div>
      <div id="gr-fb" class="feedback-box hidden"></div>
    `;
    const wrap = $('gr-opts');
    g.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (i === g.correct) {
          b.classList.add('correct');
          sound.correct();
          sound.speak(opt, lang.tts);
          $('gr-fb').className = 'feedback-box ok';
          $('gr-fb').textContent = '✅ Spot on! You got this grammar rule!';
          $('gr-fb').classList.remove('hidden');
          Array.from(wrap.children).forEach(x => x.disabled = true);
          if (document.activeElement) document.activeElement.blur();
          setTimeout(() => {
            step++;
            if (step >= lessons.length) completeLevel(lvl, mistakes === 0 ? 3 : 2, `You mastered ${lang.name} core grammar rules! Now build real sentences!`);
            else render();
          }, 900);
        } else {
          mistakes++;
          b.classList.add('wrong');
          sound.wrong();
          $('gr-fb').className = 'feedback-box err';
          $('gr-fb').textContent = 'Check the grammar rule box above and try again!';
          $('gr-fb').classList.remove('hidden');
        }
      };
      wrap.appendChild(b);
    });
  };
  render();
}

// ===== SPEAKING STUDIO (Levels 9, 17 & 27 — Live Mic + Self-Check!) =====
function startSpeakingLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const drills = lvl.set === 'master'
    ? EXTRA_SPEAKING_MASTER
    : (SPEAKING_DRILLS[lvl.set || 'basics'] || SPEAKING_DRILLS.basics);
  let step = 0;

  const render = () => {
    const d = drills[step];
    $('ch-step').textContent = `Speak ${step + 1} of ${drills.length} — Live Voice Practice`;
    $('ch-progress-fill').style.width = `${(step / drills.length) * 100}%`;
    activeChallengeContext = { title: lvl.title, hint: `Say aloud: "${d.phrase}". ${d.tip}` };

    $('ch-body').innerHTML = `
      <div class="listen-hero">
        <span class="badge-chip cyan">🎤 SAY THIS ALOUD</span>
        <h3 style="font-size:26px;text-align:center;color:#0f172a;">"${escapeHtml(d.phrase)}"</h3>
        <small style="color:#1e3a8a;font-weight:700;">💡 ${escapeHtml(d.tip)}</small>
        <div class="audio-compare-bar" style="margin-top:8px;">
          <button class="secondary-btn" id="spk-listen">🔊 Listen First</button>
          <button class="primary-btn small" id="spk-mic">🎤 Tap &amp; Speak</button>
          <button class="gold-solid-btn" style="padding:9px 15px;font-size:13.5px;" id="spk-done">✓ I Spoke It Clearly!</button>
        </div>
      </div>
      <div id="spk-fb" class="feedback-box hidden"></div>
    `;

    $('spk-listen').onclick = () => sound.speak(d.phrase, lang.tts);
    sound.speak(d.phrase, lang.tts);

    const advance = msg => {
      sound.correct();
      $('spk-fb').className = 'feedback-box ok';
      $('spk-fb').textContent = msg;
      $('spk-fb').classList.remove('hidden');
      setTimeout(() => {
        step++;
        if (step >= drills.length) completeLevel(lvl, 3, `Awesome speaking confidence! You practiced ${drills.length} spoken phrases!`);
        else render();
      }, 750);
    };

    $('spk-done').onclick = () => advance('✅ Great speaking practice! Next phrase coming up!');

    $('spk-mic').onclick = () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        $('spk-fb').className = 'feedback-box info';
        $('spk-fb').textContent = 'Voice mic isn’t supported in this browser — listen 🔊, repeat aloud, and tap "✓ I Spoke It Clearly!"';
        $('spk-fb').classList.remove('hidden');
        return;
      }
      const rec = new SR();
      rec.lang = lang.tts;
      rec.interimResults = false;
      $('spk-mic').textContent = '🎙️ Listening...';
      rec.onresult = e => {
        const heard = e.results[0][0].transcript;
        $('spk-mic').textContent = '🎤 Tap & Speak';
        advance(`✅ Heard: "${heard}" — awesome pronunciation!`);
      };
      rec.onerror = () => {
        $('spk-mic').textContent = '🎤 Tap & Speak';
        $('spk-fb').className = 'feedback-box info';
        $('spk-fb').textContent = 'Could not catch mic audio — try again or tap "✓ I Spoke It Clearly!"';
        $('spk-fb').classList.remove('hidden');
      };
      rec.start();
    };
  };
  render();
}

// ===== SENTENCE BUILDER (Levels 6, 7, 16) =====
function startSentenceLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const sentences = lvl.set === 'fluentSentences' ? FLUENT_SENTENCES
    : lvl.set === 'travelSentences' ? lang.travelSentences
    : lang.sentences;
  let step = 0;
  let mistakes = 0;

  const render = () => {
    const s = sentences[step];
    $('ch-step').textContent = `Sentence ${step + 1} of ${sentences.length} — ${lang.name}`;
    $('ch-progress-fill').style.width = `${(step / sentences.length) * 100}%`;
    activeChallengeContext = { title: `${lvl.title} (${step + 1})`, hint: s.hint, explain: `Goal: "${s.tokens.join(' ')}"` };

    const allTokens = [...s.tokens, ...s.distractors].map((t, i) => ({ id: i, text: t }));
    allTokens.sort(() => Math.random() - 0.5);
    let selected = [];

    $('ch-body').innerHTML = `
      <div class="code-story"><strong>🗣️ ${escapeHtml(s.prompt)}</strong></div>
      <div><small style="font-weight:800;color:#475569;">Your Sentence:</small><div id="sent-tray" class="sentence-tray"></div></div>
      <div><small style="font-weight:800;color:#475569;">Word Bank:</small><div id="sent-bank" class="word-bank"></div></div>
      <div id="sent-fb" class="feedback-box hidden"></div>
      <div class="ch-actions">
        <button id="sent-check-btn" class="primary-btn small">✓ Check</button>
        <button id="sent-clear-btn" class="secondary-btn">↺ Clear</button>
        <button id="sent-speak-btn" class="ghost-btn">🔊 Hear ${escapeHtml(lang.name)}</button>
      </div>
    `;

    const draw = () => {
      $('sent-tray').innerHTML = '';
      $('sent-bank').innerHTML = '';
      selected.forEach(tok => {
        const b = document.createElement('button');
        b.className = 'token-chip selected';
        b.textContent = tok.text;
        b.onclick = () => { sound.click(); selected = selected.filter(x => x.id !== tok.id); draw(); };
        $('sent-tray').appendChild(b);
      });
      allTokens.forEach(tok => {
        if (selected.some(x => x.id === tok.id)) return;
        const b = document.createElement('button');
        b.className = 'token-chip';
        b.textContent = tok.text;
        b.onclick = () => { sound.click(); selected.push(tok); draw(); };
        $('sent-bank').appendChild(b);
      });
    };
    draw();

    $('sent-speak-btn').onclick = () => sound.speak(s.tokens.join(' '), lang.tts);
    $('sent-clear-btn').onclick = () => { selected = []; draw(); };
    $('sent-check-btn').onclick = () => {
      const user = selected.map(x => x.text).join(' ').replace(/\s+([,?!])/g, '$1');
      const goal = s.tokens.join(' ').replace(/\s+([,?!])/g, '$1');
      if (user === goal) {
        sound.correct();
        sound.speak(goal, lang.tts);
        $('sent-fb').className = 'feedback-box ok';
        $('sent-fb').textContent = `✅ Perfect! "${goal}"`;
        $('sent-fb').classList.remove('hidden');
        setTimeout(() => {
          step++;
          if (step >= sentences.length) completeLevel(lvl, mistakes === 0 ? 3 : 2, `You applied previous words & grammar to build ${sentences.length} real sentences!`);
          else render();
        }, 950);
      } else {
        mistakes++;
        sound.wrong();
        $('sent-fb').className = 'feedback-box err';
        $('sent-fb').textContent = `Hint: ${s.hint}`;
        $('sent-fb').classList.remove('hidden');
      }
    };
  };
  render();
}

// ===== REAL-LIFE CONVERSATION ROLEPLAY (L10, L13, L15, L18, L24, L25, L28) =====
function startDialogueLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const allDialogues = { ...DIALOGUE_SETS, ...EXTRA_DIALOGUES };
  const setObj = allDialogues[lvl.set || 'cafe'] || DIALOGUE_SETS.cafe;
  const turns = setObj[state.targetLang] || setObj.en;
  let step = 0;
  let history = [];
  let mistakes = 0;

  const render = () => {
    const t = turns[step];
    $('ch-step').textContent = `Conversation Turn ${step + 1} of ${turns.length} — ${lang.name} Café`;
    $('ch-progress-fill').style.width = `${(step / turns.length) * 100}%`;
    activeChallengeContext = { title: 'Café Roleplay', hint: `Choose the polite, natural response in ${lang.name}!`, explain: `${t.npc} says: "${t.line}"` };

    const logHtml = [
      ...history.map(h => `<div class="chat-bubble ${h.who}"><strong>${escapeHtml(h.label)}:</strong> ${escapeHtml(h.text)}</div>`),
      `<div class="chat-bubble npc"><strong>${escapeHtml(t.npc)}:</strong> ${escapeHtml(t.line)} <button class="mini-audio-btn" id="dlg-speak" style="margin-left:6px;">🔊</button></div>`
    ].join('');

    $('ch-body').innerHTML = `
      <div class="dialogue-log">${logHtml}</div>
      <p style="font-weight:700;">Pick the best reply:</p>
      <div class="options-grid" style="grid-template-columns:1fr;" id="dlg-opts"></div>
      <div id="dlg-fb" class="feedback-box hidden"></div>
    `;
    $('dlg-speak').onclick = () => sound.speak(t.line, lang.tts);
    sound.speak(t.line, lang.tts);

    const wrap = $('dlg-opts');
    t.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (i === t.correct) {
          b.classList.add('correct');
          sound.correct();
          sound.speak(opt, lang.tts);
          history.push({ who: 'npc', label: t.npc, text: t.line });
          history.push({ who: 'you', label: 'You', text: opt });
          Array.from(wrap.children).forEach(x => x.disabled = true);
          setTimeout(() => {
            step++;
            if (step >= turns.length) completeLevel(lvl, mistakes === 0 ? 3 : 2, `You held a full natural ${lang.name} café conversation!`);
            else render();
          }, 800);
        } else {
          mistakes++;
          b.classList.add('wrong');
          sound.wrong();
          $('dlg-fb').className = 'feedback-box err';
          $('dlg-fb').textContent = 'That sounds unnatural — pick the polite, meaningful reply!';
          $('dlg-fb').classList.remove('hidden');
        }
      };
      wrap.appendChild(b);
    });
  };
  render();
}

// ===== LEVEL 9: LISTENING & FLUENCY DRILL =====
function startListeningLevel(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === state.nativeLang) || NATIVE_LANGUAGES[0];
  const pool = lvl.fastPool || ['hello', 'water', 'thankyou', 'school', 'happy', 'drink'];
  let step = 0;
  let mistakes = 0;

  const render = () => {
    const key = pool[step];
    const item = lang.vocab[key];
    $('ch-step').textContent = `Listening Check ${step + 1} of ${pool.length} — Ear Training`;
    $('ch-progress-fill').style.width = `${(step / pool.length) * 100}%`;
    activeChallengeContext = { title: 'Listening Drill', hint: `Replay the audio! The word sounds like "${item.phonetic}".`, vocabKey: key };

    const others = Object.keys(lang.vocab).filter(k => k !== key).sort(() => Math.random() - 0.5).slice(0, 3);
    const choices = [key, ...others].sort(() => Math.random() - 0.5);

    $('ch-body').innerHTML = `
      <div class="listen-hero">
        <span class="badge-chip cyan">🎧 LISTEN CAREFULLY</span>
        <button class="speak-btn" id="lst-play" style="width:74px;height:74px;font-size:32px;">🔊</button>
        <small style="font-weight:700;color:#1e3a8a;">Tap to replay the spoken ${escapeHtml(lang.name)} word</small>
      </div>
      <p style="font-weight:700;">Which meaning in <strong>${escapeHtml(nativeMeta.name)}</strong> did you hear?</p>
      <div class="options-grid" id="lst-opts"></div>
      <div id="lst-fb" class="feedback-box hidden"></div>
    `;
    $('lst-play').onclick = () => sound.speak(item.word, lang.tts);
    sound.speak(item.word, lang.tts);

    const wrap = $('lst-opts');
    choices.forEach(ck => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = getVocabMeaning(ck, state.nativeLang);
      b.onclick = () => {
        if (ck === key) {
          b.classList.add('correct');
          sound.correct();
          $('lst-fb').className = 'feedback-box ok';
          $('lst-fb').textContent = `✅ Great ear! It was "${item.word}" (${item.phonetic}).`;
          $('lst-fb').classList.remove('hidden');
          Array.from(wrap.children).forEach(x => x.disabled = true);
          setTimeout(() => {
            step++;
            if (step >= pool.length) completeLevel(lvl, mistakes <= 1 ? 3 : 2, `Awesome listening fluency in ${lang.name}! One step left: Final Exam!`);
            else render();
          }, 850);
        } else {
          mistakes++;
          b.classList.add('wrong');
          sound.wrong();
          $('lst-fb').className = 'feedback-box err';
          $('lst-fb').textContent = 'Replay the sound 🔊 and try again!';
          $('lst-fb').classList.remove('hidden');
        }
      };
      wrap.appendChild(b);
    });
  };
  render();
}

// ===== LEVEL 10: LANGUAGE MASTERY FINAL EXAM =====
function startLanguageExam(lvl) {
  const lang = LANGUAGES[state.targetLang];
  const g = (GRAMMAR_SETS.basics[state.targetLang] || GRAMMAR_SETS.basics.en)[0];
  const q = lang.finalQuiz;
  let phase = 0;

  const render = () => {
    $('ch-progress-fill').style.width = `${phase * 50}%`;
    if (phase === 0) {
      $('ch-step').textContent = `Final Exam 1/2 — ${lang.name} Expression Mastery`;
      $('ch-body').innerHTML = `
        <div class="code-story"><strong>👑 ${escapeHtml(q.prompt)}</strong></div>
        <div class="options-grid" id="fx-opts"></div>
        <div id="fx-fb" class="feedback-box hidden"></div>
      `;
      q.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'option-btn';
        b.textContent = opt;
        b.onclick = () => {
          if (i === q.correct) {
            b.classList.add('correct'); sound.correct();
            setTimeout(() => { phase = 1; render(); }, 750);
          } else { b.classList.add('wrong'); sound.wrong(); }
        };
        $('fx-opts').appendChild(b);
      });
    } else {
      $('ch-step').textContent = `Final Exam 2/2 — ${lang.name} Grammar Check`;
      $('ch-body').innerHTML = `
        <div class="code-story"><strong>🏆 ${escapeHtml(g.q)}</strong></div>
        <div class="options-grid" id="fx-opts"></div>
        <div id="fx-fb" class="feedback-box hidden"></div>
      `;
      g.options.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'option-btn';
        b.textContent = opt;
        b.onclick = () => {
          if (i === g.correct) {
            b.classList.add('correct'); sound.correct();
            $('ch-progress-fill').style.width = '100%';
            setTimeout(() => completeLevel(lvl, 3, `CONGRATULATIONS! You completed all 20 ${lang.name} Fluency Levels & unlocked your Official Certificate!`), 750);
          } else { b.classList.add('wrong'); sound.wrong(); }
        };
        $('fx-opts').appendChild(b);
      });
    }
  };
  render();
}

// ===== AI & ML INTERACTIVE QUIZ ENGINE =====
function startAIQuizLevel(lvl) {
  const items = lvl.quiz || [];
  let step = 0;
  let mistakes = 0;

  const render = () => {
    const item = items[step];
    $('ch-step').textContent = `Concept ${step + 1} of ${items.length} — AI & Machine Learning`;
    $('ch-progress-fill').style.width = `${(step / items.length) * 100}%`;
    activeChallengeContext = { title: `${lvl.title} (${item.concept})`, hint: item.rule, explain: item.rule };

    $('ch-body').innerHTML = `
      <div class="grammar-rule-card">
        <span class="badge-chip" style="background:#f3e8ff;color:#6b21a8;">🧠 ${escapeHtml(item.concept)}</span>
        <p style="font-weight:700;margin-top:6px;">${escapeHtml(item.rule)}</p>
      </div>
      <p style="font-weight:800;">${escapeHtml(item.q)}</p>
      <div class="options-grid" style="grid-template-columns:1fr;" id="aiq-opts"></div>
      <div id="aiq-fb" class="feedback-box hidden"></div>
    `;
    const wrap = $('aiq-opts');
    item.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (i === item.correct) {
          b.classList.add('correct');
          sound.correct();
          $('aiq-fb').className = 'feedback-box ok';
          $('aiq-fb').textContent = '✅ Brilliant! You understood this AI concept!';
          $('aiq-fb').classList.remove('hidden');
          Array.from(wrap.children).forEach(x => x.disabled = true);
          if (document.activeElement) document.activeElement.blur();
          setTimeout(() => {
            step++;
            if (step >= items.length) completeLevel(lvl, mistakes === 0 ? 3 : 2, `You mastered ${lvl.title} in AI & ML!`);
            else render();
          }, 850);
        } else {
          mistakes++;
          b.classList.add('wrong');
          sound.wrong();
          $('aiq-fb').className = 'feedback-box err';
          $('aiq-fb').textContent = 'Re-read the concept card above and try again!';
          $('aiq-fb').classList.remove('hidden');
        }
      };
      wrap.appendChild(b);
    });
  };
  render();
}

// ===== CODING TRACK ENGINE (JS, Python, HTML, CSS, Java, C++, SQL) =====
function startCodingLevel(lvl, tasks) {
  const track = getTrackMeta();
  let step = 0;
  let hintsUsed = 0;

  const render = () => {
    const task = tasks[step];
    $('ch-step').textContent = `Task ${step + 1} of ${tasks.length} — ${track.name} (${task.concept})`;
    $('ch-progress-fill').style.width = `${(step / tasks.length) * 100}%`;
    activeChallengeContext = { title: task.title, hint: task.hint, solution: task.solution, explain: task.explain };

    const previewHtml = task.preview
      ? `<iframe id="live-html-preview" class="html-preview-frame" sandbox=""></iframe>`
      : '';

    $('ch-body').innerHTML = `
      <div class="code-story"><strong>${escapeHtml(task.title)}</strong><br/>${escapeHtml(task.story)}</div>
      <textarea id="code-area" class="code-editor" spellcheck="false">${escapeHtml(task.starter)}</textarea>
      ${previewHtml}
      <div id="term-out" class="terminal-out">Output will appear here...</div>
      <div id="code-fb" class="feedback-box hidden"></div>
      <div class="ch-actions">
        <button id="code-run-btn" class="primary-btn small">▶ Run Code</button>
        <button id="code-hint-btn" class="secondary-btn">💡 Hint</button>
        <button id="code-sol-btn" class="ghost-btn">Show Example</button>
      </div>
    `;

    const syncPreview = () => {
      const f = $('live-html-preview');
      if (f) {
        f.srcdoc = `<style>body{font-family:system-ui,sans-serif;padding:8px 12px;margin:0;color:#0f172a;}</style>${$('code-area').value}`;
      }
    };
    syncPreview();
    $('code-area').addEventListener('input', syncPreview);
    $('code-hint-btn').onclick = () => {
      hintsUsed++; sound.click();
      $('code-fb').className = 'feedback-box info';
      $('code-fb').innerHTML = `💡 Hint: ${formatBotMarkdown(task.hint)}`;
      $('code-fb').classList.remove('hidden');
    };
    $('code-sol-btn').onclick = () => { hintsUsed++; $('code-area').value = task.solution; syncPreview(); sound.click(); };
    $('code-run-btn').onclick = () => {
      const res = task.check($('code-area').value);
      $('term-out').textContent = `> ${res.output}`;
      $('term-out').className = `terminal-out ${res.ok ? '' : 'err'}`;
      if (res.ok) {
        sound.correct();
        $('code-fb').className = 'feedback-box ok';
        $('code-fb').innerHTML = `✅ ${escapeHtml(res.msg)} (${formatBotMarkdown(task.explain)})`;
        $('code-fb').classList.remove('hidden');
        $('code-run-btn').disabled = true;
        setTimeout(() => {
          step++;
          if (step >= tasks.length) completeLevel(lvl, hintsUsed === 0 ? 3 : 2, `You mastered ${lvl.title} in ${track.name}!`);
          else render();
        }, 1100);
      } else {
        sound.wrong();
        $('code-fb').className = 'feedback-box err';
        $('code-fb').textContent = `❌ ${res.msg}`;
        $('code-fb').classList.remove('hidden');
      }
    };
  };
  render();
}

// ===== LIVE 3D ROBOT LEVELS (Coding L5 & L8) =====
function openRobotPanel(lvl) {
  const gridMeta = ROBOT_GRIDS[activeRobotGridId] || ROBOT_GRIDS.basic;
  robotProgram = [];
  activeChallengeContext = { title: lvl.title, hint: gridMeta.hintText, explain: 'Loops repeat commands N times automatically!' };
  const badgeEl = $('robot-panel').querySelector('.badge-chip');
  const titleEl = $('robot-panel').querySelector('h3');
  if (badgeEl) badgeEl.textContent = `${getTrackMeta().name.toUpperCase()} • LEVEL ${lvl.num}`;
  if (titleEl) titleEl.textContent = `${lvl.icon} ${lvl.title}`;
  $('robot-status').classList.add('hidden');
  renderRobotProgram();
  $('robot-panel').classList.remove('hidden');
}

function renderRobotProgram() {
  const list = $('robot-program-list');
  list.innerHTML = '';
  const track = getTrackMeta();
  $('robot-code-label').textContent = `Generated ${track.name} Loop Code:`;
  const lines = [];
  robotProgram.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'prog-item';
    row.innerHTML = `<span>${idx + 1}. ${item.cmd} × ${item.repeat}</span><button title="Remove">✕</button>`;
    row.querySelector('button').onclick = () => { robotProgram.splice(idx, 1); renderRobotProgram(); };
    list.appendChild(row);
    const fn = item.cmd === 'MOVE' ? 'move()' : item.cmd === 'RIGHT' ? 'turnRight()' : 'turnLeft()';
    if (item.repeat > 1) lines.push(track.id === 'py' ? `for i in range(${item.repeat}):\n    ${fn}` : `for (let i = 0; i < ${item.repeat}; i++) {\n  ${fn};\n}`);
    else lines.push(track.id === 'py' ? fn : `${fn};`);
  });
  $('robot-code-preview').textContent = lines.length ? lines.join('\n') : '// Add commands above to build your loop!';
}

$('robot-add-btn').onclick = () => {
  sound.click();
  robotProgram.push({ cmd: $('robot-cmd-select').value, repeat: Math.max(1, Math.min(5, parseInt($('robot-repeat-input').value, 10) || 1)) });
  renderRobotProgram();
};
$('robot-reset-btn').onclick = () => { sound.click(); robotProgram = []; world.resetGridRobot(); renderRobotProgram(); $('robot-status').classList.add('hidden'); };
$('robot-hint-btn').onclick = () => {
  sound.click();
  const gm = ROBOT_GRIDS[activeRobotGridId] || ROBOT_GRIDS.basic;
  $('robot-status').className = 'feedback-box info';
  $('robot-status').textContent = `💡 Hint: ${gm.hintText}`;
  $('robot-status').classList.remove('hidden');
};
$('robot-run-btn').onclick = () => {
  if (!robotProgram.length) { showToast('Add at least one command first!'); return; }
  const steps = [];
  robotProgram.forEach(item => { for (let i = 0; i < item.repeat; i++) steps.push(item.cmd); });
  $('robot-run-btn').disabled = true;
  $('robot-status').className = 'feedback-box info';
  $('robot-status').textContent = '🤖 Running your loop program live in 3D...';
  $('robot-status').classList.remove('hidden');

  world.runRobotSteps(steps, allStars => {
    $('robot-run-btn').disabled = false;
    const lvl = activeLevel;
    if (allStars && lvl) {
      sound.correct();
      $('robot-status').className = 'feedback-box ok';
      $('robot-status').textContent = '✅ All 6 Golden Stars collected!';
      setTimeout(() => {
        $('robot-panel').classList.add('hidden');
        world.setMode('explore');
        completeLevel(lvl, 3, lvl.isFinal ? 'CONGRATULATIONS! Coding Academy Completed! Certificate Unlocked!' : `You programmed the 3D Robot with loops!`);
      }, 600);
    } else {
      sound.wrong();
      const gm = ROBOT_GRIDS[activeRobotGridId] || ROBOT_GRIDS.basic;
      $('robot-status').className = 'feedback-box err';
      $('robot-status').textContent = `Missed some stars! ${gm.hintText}`;
    }
  });
};
$('robot-close-btn').onclick = () => { $('robot-panel').classList.add('hidden'); world.setMode('explore'); activeChallengeContext = null; };

// ===== Level Complete Popup =====
function completeLevel(lvl, stars, summary) {
  $('challenge-modal').classList.add('hidden');
  activeChallengeContext = null;

  const prog = getTrackProgress();
  const levels = getTrackLevels();
  const firstTime = !prog.completed.includes(lvl.id);
  const coinGain = firstTime ? lvl.coinsReward : Math.round(lvl.coinsReward * 0.4);
  const scoreGain = firstTime ? lvl.scoreReward : Math.round(lvl.scoreReward * 0.35);

  if (firstTime) prog.completed.push(lvl.id);
  prog.stars[lvl.id] = Math.max(prog.stars[lvl.id] || 0, stars);
  state.coins += coinGain;
  state.totalCoinsEarned += coinGain;
  state.score += scoreGain;
  saveState();
  syncWorldPortals();
  updateHUD();
  world.celebrateConfetti();
  sound.levelUp();

  $('lc-title').textContent = `${lvl.icon} Level ${lvl.num} Cleared!`;
  $('lc-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(Math.max(0, 3 - stars));
  $('lc-coins').textContent = `+${coinGain}`;
  $('lc-score').textContent = `+${scoreGain}`;
  const nextLvl = levels.find(l => l.num === lvl.num + 1);
  $('lc-summary').textContent = nextLvl ? `${summary} Next unlocked: Level ${nextLvl.num} — ${nextLvl.title}!` : summary;

  const allDone = prog.completed.length >= levels.length;
  $('lc-cert-btn').classList.toggle('hidden', !allDone);
  $('lc-next-btn').classList.toggle('hidden', !nextLvl);
  $('lc-next-btn').textContent = nextLvl ? `Level ${nextLvl.num}: ${nextLvl.title} →` : 'Next Level →';
  $('lc-next-btn').onclick = () => {
    $('level-complete-modal').classList.add('hidden');
    if (nextLvl) { world.teleportToLevel(nextLvl.id); openLevel(nextLvl.id); }
  };
  $('lc-shop-btn').onclick = () => { $('level-complete-modal').classList.add('hidden'); openShop(); };
  $('lc-cert-btn').onclick = () => { $('level-complete-modal').classList.add('hidden'); openCertificateModal(); };
  $('level-complete-modal').classList.remove('hidden');
}

// ===== Shop =====
let activeShopSlot = 'all';

function openShop(slot) {
  sound.click();
  if (typeof slot === 'string') activeShopSlot = slot;
  else if (!activeShopSlot) activeShopSlot = 'all';
  $('interact-prompt').classList.add('hidden');
  $('shop-coins').textContent = state.coins;

  // Ensure default free items always owned for older saves
  ['hat_none', 'back_none', 'aura_none', 'suit_blue', 'pet_none'].forEach(id => {
    if (!state.ownedItems.includes(id)) state.ownedItems.push(id);
  });
  if (!state.equipped.back) state.equipped.back = state.equipped.cape ? 'cape_royal' : 'back_none';
  if (!state.equipped.suit) state.equipped.suit = 'suit_blue';
  if (!state.equipped.pet) state.equipped.pet = 'pet_none';

  document.querySelectorAll('.shop-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.slot === activeShopSlot);
    tab.onclick = () => openShop(tab.dataset.slot);
  });

  const grid = $('shop-grid');
  grid.innerHTML = '';
  const visible = activeShopSlot === 'all'
    ? SHOP_ITEMS
    : SHOP_ITEMS.filter(it => it.slot === activeShopSlot);

  visible.forEach((item, idx) => {
    const owned = state.ownedItems.includes(item.id);
    const isEq = state.equipped[item.slot] === item.id;
    const card = document.createElement('div');
    card.className = `shop-card ${isEq ? 'equipped' : ''}`;
    card.style.animationDelay = `${Math.min(idx * 0.025, 0.35)}s`;
    card.innerHTML = `
      <div class="shop-icon" style="animation-delay:${(idx % 5) * 0.35}s">${item.icon}</div>
      <h4>${item.name}</h4>
      <small>${item.desc}</small>
      <button class="${isEq ? 'secondary-btn' : owned ? 'primary-btn small' : 'gold-solid-btn'}" style="padding:8px 12px;font-size:13px;">
        ${isEq ? 'Equipped ✓' : owned ? 'Equip' : `🪙 ${item.cost}`}
      </button>
    `;
    card.querySelector('button').onclick = () => {
      if (isEq) return;
      if (!owned) {
        if (state.coins < item.cost) { sound.wrong(); showToast('Not enough coins yet!'); return; }
        state.coins -= item.cost;
        state.ownedItems.push(item.id);
        sound.levelUp();
        world.celebrateConfetti();
        showToast(`🎉 Unlocked ${item.name}!`);
      } else {
        sound.coin();
        const burstPos = world.playerPos.clone();
        burstPos.y += 2;
        world.spawnBurst(burstPos, 0xfacc15, 16);
      }
      state.equipped[item.slot] = item.id;
      saveState();
      world.setCosmetics(state.equipped);
      updateHUD();
      openShop(activeShopSlot);
    };
    grid.appendChild(card);
  });
  $('shop-modal').classList.remove('hidden');
}

// ===== Certificate (Per Academy Track!) =====
function drawCert() {
  const levels = getTrackLevels();
  const prog = getTrackProgress();
  const stars = Object.values(prog.stars).reduce((a, b) => a + b, 0);
  const isLang = state.activeAcademy === 'language';
  const trMeta = getTrackMeta();
  const heading = isLang
    ? `${LANGUAGES[state.targetLang].name} Language Mastery`
    : trMeta.certTitle;
  const sub = isLang
    ? 'from beginner greetings & pronunciation through grammar, conversation & listening fluency.'
    : trMeta.certSub;

  renderCertificate($('certificate-canvas'), {
    playerName: $('cert-name-input').value.trim() || state.playerName,
    trackHeading: heading,
    trackSubtitle: sub,
    languageName: LANGUAGES[state.targetLang].name,
    codingName: trMeta.name,
    score: state.score,
    coinsEarned: state.totalCoinsEarned,
    completedCount: prog.completed.length,
    totalLevels: levels.length,
    stars,
    dateStr: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    certId: state.certId
  });
}

function openCertificateModal() {
  $('interact-prompt').classList.add('hidden');
  const levels = getTrackLevels();
  const prog = getTrackProgress();
  const allDone = prog.completed.length >= levels.length;
  if (allDone) sound.certificate(); else sound.click();
  $('cert-name-input').value = state.playerName;
  $('cert-lock-banner').classList.toggle('hidden', allDone);
  $('cert-lock-banner').innerHTML = `<span>🔒 Complete all <strong>${levels.length} Levels</strong> in this Academy to unlock your verified certificate!</span><span>${prog.completed.length} / ${levels.length} Done</span>`;
  $('cert-heading').textContent = allDone ? '🏆 Congratulations! Your Official Certificate' : `Certificate Preview (${prog.completed.length}/${levels.length} Done)`;
  drawCert();
  $('certificate-modal').classList.remove('hidden');
}

$('cert-name-input').addEventListener('input', () => {
  const v = $('cert-name-input').value.trim();
  if (v) state.playerName = v;
  drawCert(); saveState(); updateHUD();
});
$('cert-download-btn').onclick = () => {
  sound.coin();
  downloadCertificatePNG($('certificate-canvas'), $('cert-name-input').value || state.playerName);
  showToast('Certificate PNG downloaded! 🎉');
};
$('cert-print-btn').onclick = () => window.print();

// ===== ARIA AI Tutor =====
function addAIMessage(role, text) {
  const div = document.createElement('div');
  div.className = `ai-msg ${role}`;
  if (role === 'bot') div.innerHTML = formatBotMarkdown(text); else div.textContent = text;
  $('ai-messages').appendChild(div);
  $('ai-messages').scrollTop = $('ai-messages').scrollHeight;
}

function welcomeAriaMessage() {
  if ($('ai-messages').children.length > 0) return;
  const nativeMeta = NATIVE_LANGUAGES.find(n => n.code === state.nativeLang) || NATIVE_LANGUAGES[0];
  const focusName = state.activeAcademy === 'language'
    ? `${LANGUAGES[state.targetLang].name} (${getTrackLevels().length} Fluency Levels)`
    : `${getTrackMeta().name} (${getTrackLevels().length} Mastery Levels)`;
  addAIMessage('bot', `Hello **${state.playerName}**! I'm **ARIA**, your AI Tutor! 🤖✨\nYou are focused on **${focusName}**. All explanations adapt to **${nativeMeta.name}**!`);
}

function toggleAIDrawer(forceOpen = null) {
  const drawer = $('ai-drawer');
  const open = forceOpen === null ? drawer.classList.contains('hidden') : forceOpen;
  drawer.classList.toggle('hidden', !open);
  if (open) { welcomeAriaMessage(); $('ai-input').focus(); }
}

async function handleAskARIA(question) {
  const q = question.trim();
  if (!q) return;
  addAIMessage('user', q);
  $('ai-input').value = '';
  const levels = getTrackLevels();
  const prog = getTrackProgress();
  const nextLvl = levels.find(l => !prog.completed.includes(l.id));
  const res = await askARIA(q, {
    nativeLang: state.nativeLang,
    targetLang: state.targetLang,
    codingTrack: state.codingTrack,
    activeChallenge: activeChallengeContext,
    completedCount: prog.completed.length,
    totalLevels: levels.length,
    nextLevel: nextLvl
  });
  addAIMessage('bot', res.text);
}

$('ai-form').onsubmit = e => { e.preventDefault(); handleAskARIA($('ai-input').value); };
document.querySelectorAll('.ai-quick-chips .chip').forEach(ch => { ch.onclick = () => { sound.click(); handleAskARIA(ch.dataset.q); }; });

// ===== Settings =====
function openSettings() {
  sound.click();
  populateNativeSelect($('settings-native-lang'), state.nativeLang);
  const sel = $('settings-lang');
  sel.innerHTML = '';
  Object.values(LANGUAGES).forEach(l => {
    const o = document.createElement('option');
    o.value = l.code;
    o.textContent = `${l.name} (${l.nativeName})`;
    sel.appendChild(o);
  });
  $('settings-academy').value = state.activeAcademy;
  sel.value = state.targetLang;
  const trSel = $('settings-track');
  trSel.innerHTML = '';
  Object.values(TECH_TRACKS).forEach(tr => {
    const o = document.createElement('option');
    o.value = tr.id;
    o.textContent = `${tr.name} — ${tr.desc}`;
    trSel.appendChild(o);
  });
  trSel.value = state.codingTrack;
  const syncRows = () => {
    const isLang = $('settings-academy').value === 'language';
    $('settings-lang-row').classList.toggle('hidden', !isLang);
    $('settings-track-row').classList.toggle('hidden', isLang);
  };
  $('settings-academy').onchange = syncRows;
  syncRows();
  $('settings-ai-provider').value = localStorage.getItem('lingocode_ai_provider') || 'gemini';
  $('settings-ai-key').value = localStorage.getItem('lingocode_ai_key') || '';
  $('settings-modal').classList.remove('hidden');
}

$('settings-save-btn').onclick = () => {
  state.activeAcademy = $('settings-academy').value;
  state.nativeLang = $('settings-native-lang').value;
  state.targetLang = $('settings-lang').value;
  state.codingTrack = $('settings-track').value;
  localStorage.setItem('lingocode_ai_provider', $('settings-ai-provider').value);
  const k = $('settings-ai-key').value.trim();
  if (k) localStorage.setItem('lingocode_ai_key', k); else localStorage.removeItem('lingocode_ai_key');
  saveState();
  $('ai-messages').innerHTML = '';
  syncWorldPortals(); updateHUD();
  $('settings-modal').classList.add('hidden');
  sound.correct();
  const focus = state.activeAcademy === 'language' ? LANGUAGES[state.targetLang].name : getTrackMeta().name;
  showToast(`Now showing ONLY ${focus} levels!`);
};

$('settings-reset-btn').onclick = () => {
  if (!confirm('Reset all coins, score, and completed levels?')) return;
  localStorage.removeItem(SAVE_KEY);
  state = loadState();
  syncWorldPortals(); world.setCosmetics(state.equipped); updateHUD();
  $('settings-modal').classList.add('hidden');
  showToast('Progress reset.');
};

// ===== Wire Up Buttons =====
$('btn-levels').onclick = openLevelsModal;
$('btn-shop').onclick = () => openShop('all');
$('btn-certificate').onclick = openCertificateModal;
$('btn-toggle-ai').onclick = () => toggleAIDrawer();
$('btn-open-settings').onclick = openSettings;
$('ch-ask-ai').onclick = () => { toggleAIDrawer(true); handleAskARIA('Hint please'); };
$('ch-close-btn').onclick = () => { $('challenge-modal').classList.add('hidden'); activeChallengeContext = null; };
$('ai-close-btn').onclick = () => $('ai-drawer').classList.add('hidden');
$('btn-sound').onclick = () => { sound.muted = !sound.muted; $('btn-sound').textContent = sound.muted ? '🔇' : '🔊'; };
document.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $(b.dataset.close).classList.add('hidden'); });
window.addEventListener('keydown', e => {
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.code === 'KeyH' && started) toggleAIDrawer();
});
document.querySelectorAll('.modal').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) { m.classList.add('hidden'); if (m.id === 'challenge-modal') activeChallengeContext = null; } });
});

// ===== Mobile Virtual Touch Joystick & Buttons =====
(function initMobileControls() {
  const zone = $('joystick-zone');
  const knob = $('joystick-knob');
  const jumpBtn = $('btn-touch-jump');
  const interactBtn = $('btn-touch-interact');
  if (!zone || !knob) return;

  let activeId = null;
  let origin = { x: 0, y: 0 };
  const maxR = 38;

  const updateStick = (cx, cy) => {
    const dx = cx - origin.x;
    const dy = cy - origin.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(maxR, dist);
    const ang = Math.atan2(dy, dx);
    const ox = Math.cos(ang) * clamped;
    const oy = Math.sin(ang) * clamped;
    knob.style.transform = `translate(${ox}px, ${oy}px)`;
    world.setVirtualInput(ox / maxR, -oy / maxR);
  };

  zone.addEventListener('pointerdown', e => {
    e.stopPropagation();
    activeId = e.pointerId;
    const rect = zone.getBoundingClientRect();
    origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    zone.setPointerCapture(e.pointerId);
    updateStick(e.clientX, e.clientY);
  });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== activeId) return;
    e.stopPropagation();
    updateStick(e.clientX, e.clientY);
  });
  const endStick = e => {
    if (e.pointerId !== activeId) return;
    activeId = null;
    knob.style.transform = 'translate(0px, 0px)';
    world.setVirtualInput(0, 0);
  };
  zone.addEventListener('pointerup', endStick);
  zone.addEventListener('pointercancel', endStick);

  if (jumpBtn) jumpBtn.addEventListener('pointerdown', e => { e.stopPropagation(); world.triggerJump(); });
  if (interactBtn) interactBtn.addEventListener('pointerdown', e => { e.stopPropagation(); world.triggerInteract(); });
})();

// ===== PWA Service Worker & Install App Prompt =====
let deferredInstallPrompt = null;
const triggerInstall = async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (res?.outcome === 'accepted') showToast('🎉 LingoCode 3D App Installed!');
    return;
  }
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  showToast(
    isIOS
      ? '📲 iPhone: Tap Share → "Add to Home Screen"!'
      : '📲 Browser menu (⋮) → "Install App" / "Add to Home Screen"!'
  );
};

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  $('start-install-btn')?.classList.remove('hidden');
});

$('start-install-btn')?.addEventListener('click', triggerInstall);
$('btn-install')?.addEventListener('click', triggerInstall);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
