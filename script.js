/* ===== 永遠不會停止的雨｜script.js =====
   想改故事文字 → 修改下方「故事內容 SCENES」與「ITEMS / SPOTS」
   想改圖片/音效路徑 → 修改 CONFIG
*/
'use strict';

const CONFIG = {
  charImg:   'assets/sorrow-demon.png',   // 憂愁魔原始圖片（透明背景 PNG）
  worldImg:  'assets/sorrow-world.png',   // 選用：背景圖。不存在時使用內建夢境背景
  rainAudio: 'assets/rain.mp3',           // 選用：雨聲。不存在時使用內建合成雨聲
  typeSpeed: 55,                          // 逐字速度（毫秒，越大越慢）
  menuUrl:   ''                           // 十魔軍選單網址；留空則只顯示「重新觀看」
};

/* ================= 故事內容 ================= */
// 每個 page 為 [文字, 可選的畫面動作]
const SPOTS = [
  { x: 24, y: 13, label: '天空的雲朵', text: '雲層像是累積了很久的重量。\n雨水不斷落下，彷彿有些擔憂從未找到出口。' },
  { x: 72, y: 66, label: '地面上的水面', text: '水面映照著你的輪廓，卻被不斷落下的雨滴打散。\n你甚至看不清自己的表情。' },
  { x: 50, y: 38, label: '憂愁魔的身影', text: '他沒有說話。\n緊握的雙手，像是在守住某件不能失去的東西。' }
];

const svg = (inner) => `<svg viewBox="0 0 80 80" fill="none" stroke-linejoin="round" stroke-linecap="round">${inner}</svg>`;
const ITEMS = [
  { x: 16, y: 22, label: '金色硬幣', title: '金色硬幣',
    text: '還沒得到時，擔心自己賺得不夠；好不容易存下一些，又開始害怕哪天不夠用。\n數字增加了，心卻沒有因此安定。',
    icon: svg('<circle cx="40" cy="40" r="30" fill="#f6d77a" stroke="#fff3b8" stroke-width="3"/><circle cx="40" cy="40" r="21" stroke="#c99a2e" stroke-width="2.5"/><path d="M40 28v24M33 34h11a5 5 0 0 1 0 9H35a5 5 0 0 0 0 9h12" stroke="#b8861f" stroke-width="3"/>') },
  { x: 84, y: 22, label: '工作識別證', title: '工作識別證',
    text: '好不容易得到一份工作，甚至升上職位，卻開始害怕失業、害怕業績不好、害怕被後輩取代。\n得到之後，新的擔憂又出現了。',
    icon: svg('<rect x="19" y="12" width="42" height="58" rx="6" fill="#dfe6ff" stroke="#fff" stroke-width="3"/><rect x="33" y="17" width="14" height="5" rx="2.5" fill="#6d78c8"/><circle cx="40" cy="38" r="8" fill="#6d78c8"/><path d="M26 58c2-9 9-11 14-11s12 2 14 11" fill="#6d78c8"/><path d="M28 64h24" stroke="#8d97dc" stroke-width="3"/>') },
  { x: 14, y: 44, label: '獎盃', title: '獎盃',
    text: '得到掌聲時，感到短暫的歡喜。\n但當按讚數變少、表現不如預期時，又開始懷疑自己是不是不被喜歡。\n原來，肯定似乎永遠不夠。',
    icon: svg('<path d="M24 12h32v20a16 16 0 0 1-32 0z" fill="#f6d77a" stroke="#fff3b8" stroke-width="3"/><path d="M24 18H13c0 11 5 17 12 18M56 18h11c0 11-5 17-12 18" stroke="#f1cf6a" stroke-width="3"/><path d="M40 48v10M28 68h24M32 58h16l2 10H30z" fill="#e0b84f" stroke="#fff3b8" stroke-width="3"/>') },
  { x: 86, y: 44, label: '舊相框', title: '舊相框',
    text: '明明珍惜著重要的人，卻總是反覆猜測、擔心感情生變。\n事情甚至還沒有發生，心卻已經先被未知的失去牽動。',
    icon: svg('<rect x="12" y="14" width="56" height="52" rx="4" fill="#b98a6a" stroke="#f0d2b8" stroke-width="3"/><rect x="21" y="23" width="38" height="34" fill="#cdbfee" stroke="#8a6a52" stroke-width="2"/><circle cx="40" cy="36" r="6" fill="#7a6aa8"/><path d="M28 57c1-8 6-10 12-10s11 2 12 10" fill="#7a6aa8"/>') }
];

const SCENES = [
  { title: '第一幕｜意外進入雨中的世界', delay: 1700,
    pages: [
      ['……\n你睜開眼睛。'],
      ['眼前是一片陌生的世界。\n天空被藍色雲層覆蓋，雨水不斷落下。'],
      ['這裡似乎沒有盡頭，也沒有其他人。']
    ],
    enter() { Stage.light(.12); Stage.rain(1); Stage.fog(1); Stage.char(0); Stage.veil('flash'); setTimeout(() => Stage.veil('dark'), 1450); } },

  { title: '第二幕｜遠方的未知身影',
    pages: [
      ['遠方似乎站著什麼。\n那是人嗎？', () => Stage.char(1)],
      ['你無法看清他的模樣。\n隨著距離逐漸拉近，那道身影慢慢浮現。', () => Stage.char(2)],
      ['藍色的雨衣、低垂的身體，以及頭頂不斷落雨的雲。\n他始終站在原地，沒有任何動作。', () => Stage.char(3)]
    ],
    enter() { Stage.veil(''); Stage.light(.3); Stage.char(1); },
    interact() {
      say('點擊閃爍的光點，觀察周圍。');
      const seen = new Set();
      SPOTS.forEach((s, i) => {
        const b = makeBtn('spot', s, el.spots);
        b.onclick = () => {
          sfx.spot(); b.classList.add('seen'); seen.add(i);
          say(s.text, () => { if (seen.size === SPOTS.length) finishInteract(); });
        };
      });
    } },

  { title: '第三幕｜雨霧中的四件物品',
    pages: [
      ['幾件物品，從雨霧中慢慢浮現。\n它們看起來如此平凡，卻似乎藏著某些不安。', () => spawnItems()],
      ['你忍不住想知道，它們究竟代表什麼。']
    ],
    enter() { Stage.light(.3); },
    interact() {
      say('點擊每一件漂浮的物品。');
      const seen = new Set();
      document.querySelectorAll('.item').forEach(b => b.classList.remove('inactive'));
      itemHandler = (i, b) => { seen.add(i); b.classList.add('seen'); return () => {
        if (seen.size === ITEMS.length) { say('四件物品，都已探索完畢。', finishInteract); }
      }; };
    } },

  { title: '第四幕｜真正的憂愁',
    pages: [
      ['金錢、工作、成就、感情……\n你似乎明白了些什麼。', () => fadeItems()],
      ['還沒得到時，焦慮著如何爭取。\n好不容易得到，又時刻害怕失去。'],
      ['得了一分，心裡卻像還缺了九分。\n原來，令人不安的有時不是缺少，而是永遠覺得不夠。'],
      ['這份因求而憂、因得而懼的心，正是憂愁的根源。\n眼前的身影，是第二魔君——憂愁魔。', () => Stage.plate('第二魔君・憂愁魔')]
    ],
    enter() { Stage.light(.26); } },

  { title: '第五幕｜鬆開緊握的手',
    pages: [
      ['你看著他緊握的雙手。\n究竟是什麼，讓他如此不願意放開？', () => Stage.zoom(true)],
      ['或許，真正讓人疲憊的，不是擁有得太少。\n而是害怕失去的心，始終不肯鬆開。']
    ],
    enter() { Stage.plate(''); },
    interact() {
      say('試著讓緊握的手，鬆開一點。');
      let n = 0;
      const b = document.createElement('button');
      b.className = 'release'; b.type = 'button';
      b.innerHTML = '鬆開一點<span class="dots">○○○</span>';
      el.spots.appendChild(b);
      const lights = [.38, .58, .78], rains = [.72, .48, .28], fogs = [.7, .4, .2];
      const tips = ['雨聲，輕了一些。', '光，一點一點亮起來。', '緊握的手，似乎鬆開了。'];
      b.onclick = () => {
        sfx.release(); Stage.pulse();
        Stage.light(lights[n]); Stage.rain(rains[n]); Stage.fog(fogs[n]);
        n++;
        b.querySelector('.dots').textContent = '●'.repeat(n) + '○'.repeat(3 - n);
        if (n >= 3) { b.disabled = true; b.style.opacity = 0; b.style.transition = 'opacity 2s'; setTimeout(() => b.remove(), 2100); say(tips[n - 1], finishInteract); }
        else say(tips[n - 1]);
      };
    } },

  { title: '第六幕｜布施與轉化',
    pages: [
      ['也許，我們不需要放棄所有想要的東西。\n只是，不必讓害怕失去的心，緊緊抓住一切。'],
      ['願意分享所擁有的，不代表失去所有。\n將只在意自身得失的心，慢慢轉化為付出與分享。'],
      ['這就是布施。\n「能捨一分，便得一分。」', () => Stage.plate('轉化之道・布施')],
      ['得時不貪著，失時無掛礙。\n當你不再被得失牽絆，心也許就能慢慢獲得自由。']
    ],
    enter() { Stage.zoom(false); Stage.light(.85); Stage.rain(.3); Stage.fog(.15); document.getElementById('beam').classList.add('on'); } },

  { title: '第七幕｜離開雨中的世界', lastLabel: '離開夢境',
    pages: [
      ['雨，似乎沒有完全停止。\n但這一次，你不再像剛進入這個世界時那樣不安。', () => document.getElementById('exit').classList.add('on')],
      ['你明白了，有些雨，其實來自自己的內心。\n當你願意放下過度執著的得失，心便能多一分自在。'],
      ['夢境即將結束。']
    ],
    enter() { Stage.plate(''); Stage.light(1); Stage.rain(.22); } }
];

/* ================= 基本元件 ================= */
const $ = (s) => document.querySelector(s);
const el = {
  stage: $('#stage'), character: $('#character'), spots: $('#spots'), items: $('#items'), veil: $('#veil'),
  plate: $('#plate'), pulse: $('#pulse'), canvas: $('#rain'), dialog: $('#dialog'), chapter: $('#chapter'),
  text: $('#text'), next: $('#next'), modal: $('#modal'), mTitle: $('#m-title'), mText: $('#m-text'),
  mClose: $('#m-close'), sound: $('#sound'), soundState: $('#sound-state'), start: $('#start'),
  begin: $('#begin'), ending: $('#ending'), replay: $('#replay'), menu: $('#menu')
};
const state = { scene: -1, page: 0, typing: null, full: '', onTyped: null, interactDone: false };

/* ---- 舞台控制 ---- */
const rainState = { cur: 1, target: 1 };
const Stage = {
  light(v) { el.stage.style.setProperty('--light', v); },
  fog(v) { el.stage.style.setProperty('--fog', v); },
  rain(v) { rainState.target = v; },
  char(n) { el.character.dataset.r = n; },
  zoom(on) { el.character.classList.toggle('zoom', on); },
  veil(c) { el.veil.className = c; },
  plate(t) { if (t) { el.plate.textContent = t; el.plate.classList.add('on'); } else el.plate.classList.remove('on'); },
  pulse() { el.pulse.classList.remove('go'); void el.pulse.offsetWidth; el.pulse.classList.add('go'); }
};

function makeFig(refl) {
  const img = new Image();
  img.className = 'fig' + (refl ? ' refl' : '');
  img.alt = refl ? '' : '憂愁魔'; img.draggable = false; img.src = CONFIG.charImg;
  img.onerror = () => {
    const ph = document.createElement('div');
    ph.className = 'fig ph' + (refl ? ' refl' : '');
    ph.innerHTML = '<i class="ph-head"></i><i class="ph-coat"></i>';
    img.replaceWith(ph);
  };
  return img;
}
function buildChar() { el.character.innerHTML = ''; el.character.append(makeFig(false), makeFig(true)); }

function makeBtn(cls, d, parent) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = cls; b.style.left = d.x + '%'; b.style.top = d.y + '%';
  b.setAttribute('aria-label', d.label);
  parent.appendChild(b);
  requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('in')));
  return b;
}

/* ---- 物品 ---- */
let itemHandler = null;
function spawnItems() {
  el.items.innerHTML = '';
  ITEMS.forEach((d, i) => {
    const b = makeBtn('item inactive', d, el.items);
    b.innerHTML = d.icon;
    b.style.animationDelay = (-i * 1.7) + 's';
    b.firstChild.style.animationDelay = (-i * 2.3) + 's';
    b.style.transitionDelay = (i * 0.9) + 's';
    b.onclick = () => openModal(d, itemHandler ? itemHandler(i, b) : null);
  });
}
function fadeItems() {
  document.querySelectorAll('.item').forEach(b => { b.style.transitionDelay = '0s'; b.classList.add('gone'); b.classList.add('inactive'); });
  setTimeout(() => { el.items.innerHTML = ''; }, 3800);
}
let afterModal = null;
function openModal(d, cb) {
  sfx.item(); el.mTitle.textContent = d.title; el.mText.textContent = d.text;
  afterModal = cb; el.modal.hidden = false; el.mClose.focus();
}
function closeModal() { if (el.modal.hidden) return; sfx.click(); el.modal.hidden = true; const f = afterModal; afterModal = null; f && f(); }
el.mClose.onclick = closeModal;
el.modal.addEventListener('click', (e) => { if (e.target === el.modal) closeModal(); });

/* ---- 打字機與流程 ---- */
function say(text, onDone) {
  clearInterval(state.typing);
  const chars = [...text]; let i = 0;
  state.full = text; state.onTyped = onDone || null; el.text.textContent = '';
  state.typing = setInterval(() => { i++; el.text.textContent = chars.slice(0, i).join(''); if (i >= chars.length) finishTyping(); }, CONFIG.typeSpeed);
}
function finishTyping() {
  if (!state.typing) return;
  clearInterval(state.typing); state.typing = null; el.text.textContent = state.full;
  const f = state.onTyped; state.onTyped = null; f && f();
}
function setNext(show, label) { el.next.classList.toggle('show', show); if (show) el.next.textContent = (label || '繼續') + ' ▾'; }
function finishInteract() { state.interactDone = true; setNext(true); }

function showPage() {
  const sc = SCENES[state.scene], [text, fn] = sc.pages[state.page];
  setNext(false); fn && fn();
  say(text, () => {
    const last = state.page === sc.pages.length - 1;
    if (last && sc.interact && !state.interactDone) sc.interact();
    else setNext(true, last && sc.lastLabel);
  });
}
function startScene(i) {
  const sc = SCENES[i];
  state.scene = i; state.page = 0; state.interactDone = false; itemHandler = null;
  el.chapter.textContent = sc.title; el.spots.innerHTML = '';
  if (i > 0) {
    if (el.veil.className !== 'dark') { Stage.veil(''); void el.veil.offsetWidth; Stage.veil('blip'); }
    sfx.scene();
  }
  sc.enter && sc.enter();
  sc.delay ? (setNext(false), el.text.textContent = '', setTimeout(showPage, sc.delay)) : showPage();
}
el.next.onclick = () => {
  sfx.click();
  const sc = SCENES[state.scene];
  if (state.page < sc.pages.length - 1) { state.page++; showPage(); }
  else if (state.scene < SCENES.length - 1) startScene(state.scene + 1);
  else endDream();
};
el.text.onclick = finishTyping;
el.dialog.addEventListener('click', (e) => { if (e.target === el.dialog) finishTyping(); });

function syncDialogHeight() { document.documentElement.style.setProperty('--dlg', el.dialog.offsetHeight + 'px'); }
new ResizeObserver(syncDialogHeight).observe(el.dialog);

function endDream() {
  setNext(false); sfx.scene(); Stage.rain(.15);
  el.veil.className = 'end'; el.ending.classList.add('show');
}
function resetAll() {
  el.ending.classList.remove('show'); el.items.innerHTML = ''; el.spots.innerHTML = '';
  ['beam', 'exit'].forEach(id => document.getElementById(id).classList.remove('on'));
  Stage.plate(''); Stage.zoom(false); Stage.char(0); Stage.light(.12); Stage.rain(1); Stage.fog(1); Stage.veil('');
  setTimeout(() => startScene(0), 600);
}
el.replay.onclick = () => { sfx.click(); resetAll(); };
if (CONFIG.menuUrl) { el.menu.hidden = false; el.menu.onclick = () => { location.href = CONFIG.menuUrl; }; }

/* ================= 雨滴 Canvas ================= */
const ctx = el.canvas.getContext('2d');
let W = 0, H = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; el.canvas.width = W * dpr; el.canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize); resize();
const newDrop = (init) => ({ x: Math.random(), y: init ? Math.random() : -0.05, l: 10 + Math.random() * 22, s: .011 + Math.random() * .011, a: .18 + Math.random() * .4 });
const drops = Array.from({ length: 320 }, () => newDrop(true));
const ripples = [];
function frame() {
  rainState.cur += (rainState.target - rainState.cur) * .02;
  ctx.clearRect(0, 0, W, H);
  ctx.lineWidth = 1; ctx.lineCap = 'round';
  const n = Math.round(drops.length * rainState.cur);
  for (let i = 0; i < n; i++) {
    const d = drops[i]; d.y += d.s;
    if (d.y > 1) Object.assign(d, newDrop(false));
    ctx.strokeStyle = `rgba(195,215,255,${d.a})`;
    ctx.beginPath(); ctx.moveTo(d.x * W, d.y * H); ctx.lineTo(d.x * W - 2, d.y * H + d.l); ctx.stroke();
  }
  if (Math.random() < .3 * rainState.cur && ripples.length < 40) ripples.push({ x: Math.random() * W, y: H * (.62 + Math.random() * .2), r: 1, a: .5 });
  for (let i = ripples.length - 1; i >= 0; i--) {
    const r = ripples[i]; r.r += .55; r.a -= .007;
    if (r.a <= 0) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = `rgba(215,225,255,${r.a})`;
    ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r * 1.6, r.r * .45, 0, 0, Math.PI * 2); ctx.stroke();
  }
  updateRainVolume();
  requestAnimationFrame(frame);
}

/* ================= 音效 ================= */
const snd = { on: true, ctx: null, master: null, el: null, synth: null };
function initAudio() {
  if (snd.ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  snd.ctx = new AC(); snd.master = snd.ctx.createGain(); snd.master.connect(snd.ctx.destination);
  const a = new Audio(CONFIG.rainAudio); a.loop = true; a.volume = 0; snd.el = a;
  a.addEventListener('error', startSynth, { once: true });
  a.play().catch(() => setTimeout(() => { if (a.error || a.readyState === 0) startSynth(); }, 400));
}
function startSynth() {
  if (snd.synth || !snd.ctx) return;
  const c = snd.ctx, len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
  const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 600;
  const g = c.createGain(); g.gain.value = 0;
  src.connect(lp); lp.connect(hp); hp.connect(g); g.connect(snd.master); src.start(); snd.synth = g;
}
function updateRainVolume() {
  const v = snd.on ? .12 + .42 * rainState.cur : 0;
  if (snd.el) snd.el.volume = Math.min(1, v);
  if (snd.synth) snd.synth.gain.value = v * .3;
}
function tone(freq, dur, vol = .05, type = 'sine', delay = 0, slide = 0) {
  if (!snd.on || !snd.ctx) return;
  const c = snd.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .04); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(snd.master); o.start(t); o.stop(t + dur + .05);
}
const sfx = {
  click: () => tone(660, .25, .035, 'sine', 0, .8),
  spot: () => { tone(523, .7, .04); tone(784, .9, .03, 'sine', .09); },
  item: () => { tone(587, .8, .04); tone(880, 1, .025, 'sine', .1); },
  scene: () => tone(196, 1.8, .04, 'triangle', 0, 1.5),
  release: () => { tone(392, 1.3, .05); tone(587, 1.5, .04, 'sine', .12); tone(784, 1.8, .03, 'sine', .24); }
};
el.sound.onclick = () => {
  snd.on = !snd.on; initAudio();
  el.sound.setAttribute('aria-pressed', snd.on); el.soundState.textContent = snd.on ? '開' : '關';
  if (snd.on && snd.el && snd.el.paused && !snd.el.error) snd.el.play().catch(() => {});
  if (snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume();
};

/* ================= 啟動 ================= */
const probe = new Image();
probe.onload = () => el.stage.classList.add('has-world');
probe.src = CONFIG.worldImg;

buildChar();
requestAnimationFrame(frame);
el.begin.onclick = () => {
  initAudio(); if (snd.ctx && snd.ctx.state === 'suspended') snd.ctx.resume();
  sfx.scene(); el.start.classList.add('off');
  setTimeout(() => startScene(0), 900);
};
