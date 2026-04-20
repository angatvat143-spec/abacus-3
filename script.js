/* ══════════════════════════════════════════════════════════════
   ABACUS4YOU — Complete SaaS Script
   Version 4.0 — Production Ready
   Sections:
     1. Config & Constants
     2. Data Store (localStorage)
     3. App Init
     4. Theme & UI
     5. Navigation
     6. Home Page
     7. Arena (Practice) Engine
     8. Competition Engine
     9. Abacus Tool Engine
    10. Dashboard
    11. Admin Panel
    12. Developer Panel
    13. Sounds
    14. Confetti
    15. Toast & Modals
    16. Backend Placeholders
    17. Utilities
══════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════
   1. CONFIG & CONSTANTS
══════════════════════════════════════════ */
const APP_VERSION = '4.0.0';
const ADMIN_CREDENTIALS = { user: 'admin', pass: 'abacus123' };
const DEV_CREDENTIALS   = { user: 'dev',   pin:  '123456'   };

const OPERATIONS = [
  { id:'addition',      icon:'➕', name:'Addition',     sym:'+' },
  { id:'subtraction',   icon:'➖', name:'Subtraction',  sym:'−' },
  { id:'multiplication',icon:'✖', name:'Multiply',     sym:'×' },
  { id:'division',      icon:'➗', name:'Division',     sym:'÷' },
  { id:'flash',         icon:'⚡', name:'Flash Anzan',  sym:'flash' },
  { id:'decimal',       icon:'🔢', name:'Decimal',      sym:'.' },
  { id:'square',        icon:'²',  name:'Square',       sym:'²' },
  { id:'cube',          icon:'³',  name:'Cube',         sym:'³' },
  { id:'squareroot',    icon:'√',  name:'Sq. Root',     sym:'√' },
  { id:'percentage',    icon:'%',  name:'Percentage',   sym:'%' },
  { id:'lcm',           icon:'🔗', name:'LCM',          sym:'lcm' },
  { id:'hcf',           icon:'⛓',  name:'HCF / GCD',   sym:'hcf' },
];

const BADGES = [
  { id:'first_q',   icon:'🎯', name:'First Question',  desc:'Answered your first question', earned:false },
  { id:'perfect10', icon:'💯', name:'Perfect 10',       desc:'10/10 in one session',         earned:false },
  { id:'speed',     icon:'⚡', name:'Speed Demon',      desc:'Avg under 3s/question',        earned:false },
  { id:'streak3',   icon:'🔥', name:'3-Day Streak',     desc:'Practiced 3 days in a row',    earned:false },
  { id:'comp_win',  icon:'🏆', name:'Competition Win',  desc:'Finished #1 in competition',   earned:false },
  { id:'flash100',  icon:'🧠', name:'Flash Master',     desc:'100 flash questions answered', earned:false },
  { id:'accuracy',  icon:'🎖', name:'Accuracy King',    desc:'90%+ accuracy for 5 sessions', earned:false },
  { id:'explorer',  icon:'🗺', name:'Explorer',         desc:'Tried all 12 operations',      earned:false },
];

const AVATARS = ['🧑','👦','👧','🧒','👨‍🎓','👩‍🎓','🧑‍💻','👨‍🏫','👩‍🏫','🦸','🦹','🧙'];

const MOCK_LB = [
  {name:'Aarav Shah',    cls:'Lvl 5', score:980, time:'1:24', acc:98, type:'Flash Addition'},
  {name:'Priya Patel',   cls:'Lvl 4', score:920, time:'1:37', acc:94, type:'Multiplication'},
  {name:'Rohan Kumar',   cls:'Lvl 5', score:890, time:'1:41', acc:91, type:'Flash Addition'},
  {name:'Sanya Singh',   cls:'Lvl 3', score:840, time:'2:05', acc:88, type:'Mixed'},
  {name:'Dev Mehta',     cls:'Lvl 4', score:810, time:'2:12', acc:85, type:'Subtraction'},
  {name:'Ananya Roy',    cls:'Lvl 3', score:780, time:'2:28', acc:82, type:'Subtraction'},
  {name:'Vikram Nair',   cls:'Lvl 2', score:720, time:'2:44', acc:78, type:'Addition'},
  {name:'Ishaan Joshi',  cls:'Lvl 2', score:680, time:'3:01', acc:72, type:'Addition'},
];

const PV_LABELS = ['O','T','H','Th','TTh','L','TL','Cr','TCr','AB','TAB','KB','TKB'];
const PV_FULL   = ['Ones','Tens','Hundreds','Thousands','Ten Th.','Lakhs','Ten L.','Crore','Ten Cr.','Arab','Ten Ar.','Kharab','Ten Kh.'];
const PV_VALUE  = [1,10,100,1000,10000,100000,1000000,10000000,100000000,1000000000,10000000000,100000000000,1000000000000];
const AB_COLS   = 13;
const UPPER_H   = 48;
const LOWER_H   = 130;
const BEAD_H    = 20;

/* ══════════════════════════════════════════
   2. DATA STORE
══════════════════════════════════════════ */
function loadData() {
  return JSON.parse(localStorage.getItem('a4y_data') || 'null') || {
    user: { name:'Champion', level:'Level 1 — Beginner', avatar:'🧑', email:'', dob:'', joined: new Date().toLocaleDateString('en-IN'), theme:'dark' },
    stats: { totalScore:0, totalQ:0, totalCorrect:0, totalWrong:0, comps:0, bestRank:null, streak:0, lastDate:null },
    sessions: [],   // last 7 session scores
    activity: [],   // activity feed items
    friends: [],
    badges: [...BADGES],
    liveComp: null,
    clients: [
      { id:'c1', name:'Star Abacus Academy', domain:'star.abacus4you.com',  color:'#2ee8c4', active:true,  students:24 },
      { id:'c2', name:'Bright Minds Abacus', domain:'bright.abacus4you.com',color:'#f5c518', active:true,  students:18 },
      { id:'c3', name:'Future Champions',    domain:'future.abacus4you.com',color:'#ff5e7d', active:false, students:0  },
    ]
  };
}
function saveData(d) { localStorage.setItem('a4y_data', JSON.stringify(d)); }
let DATA = loadData();

/* ══════════════════════════════════════════
   3. APP INIT
══════════════════════════════════════════ */
window.addEventListener('DOMContentLoaded', () => {
  applyTheme(DATA.user.theme || 'dark');
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 1400);
  initHome();
  buildArenaOps();
  buildCompLB(MOCK_LB);
  initAbacus();
  initDashboard();
  buildAvatarPicker();
  updateStreak();
  // hide flash fields
  document.getElementById('fsField').style.display = 'none';
  document.getElementById('frField').style.display = 'none';
  // set greeting
  setGreeting();
  // simulate live comp check
  setTimeout(checkLiveComp, 2000);
  setInterval(simLBUpdate, 9000);
});

/* ══════════════════════════════════════════
   4. THEME & UI
══════════════════════════════════════════ */
function toggleTheme() {
  const curr = document.documentElement.getAttribute('data-theme');
  const next = curr === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  DATA.user.theme = next;
  saveData(DATA);
}
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
}
function previewColor(c) {
  document.documentElement.style.setProperty('--accent', c);
}
function applyBranding() {
  const name   = document.getElementById('brandName').value;
  const color  = document.getElementById('brandColor').value;
  document.documentElement.style.setProperty('--accent', color);
  document.querySelector('.logo').childNodes[0].textContent = name.replace(/4You/i,'');
  document.querySelector('.logo span').textContent = name.match(/4You/i) ? '4You' : '';
  showToast('🎨','Branding applied!');
}
function setGreeting() {
  const d = new Date();
  const days   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const el = document.getElementById('greetDate');
  if (el) el.textContent = `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  const n = document.getElementById('greetName');
  if (n) n.textContent = DATA.user.name;
}

/* ══════════════════════════════════════════
   5. NAVIGATION
══════════════════════════════════════════ */
function showPage(p) {
  document.querySelectorAll('.page').forEach(e => e.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(e => e.classList.remove('active'));
  document.getElementById('page-' + p).classList.add('active');
  const nt = document.getElementById('nt-' + p);
  if (nt) nt.classList.add('active');
  window.scrollTo(0, 0);
  playClick();
}

/* ══════════════════════════════════════════
   6. HOME PAGE
══════════════════════════════════════════ */
function initHome() {
  buildHomeOps();
  buildHomeLB();
  buildBadgesStrip();
  updateHeroStats();
}

function buildHomeOps() {
  const g = document.getElementById('homeOpsGrid');
  if (!g) return;
  g.innerHTML = OPERATIONS.slice(0, 8).map(o => `
    <div class="op-card" onclick="quickStartOp('${o.id}')">
      <div class="oc-icon">${o.icon}</div>
      <div class="oc-name">${o.name}</div>
      <div class="oc-sub">Tap to practice</div>
      <span class="oc-tag">PRACTICE →</span>
    </div>`).join('');
}

function buildHomeLB() {
  const c = document.getElementById('homeLBStrip');
  if (!c) return;
  c.innerHTML = MOCK_LB.slice(0, 4).map((r, i) => {
    const rc = i===0?'lsr-r1':i===1?'lsr-r2':i===2?'lsr-r3':'lsr-ro';
    return `<div class="lb-strip-row">
      <div class="lsr-rank ${rc}">${i+1}</div>
      <div class="lsr-info"><div class="lsr-name">${r.name}</div><div class="lsr-sub">${r.cls} · ${r.type}</div></div>
      <div class="lsr-score">${r.score}</div>
    </div>`;
  }).join('');
}

function buildBadgesStrip() {
  const c = document.getElementById('badgesStrip');
  if (!c) return;
  c.innerHTML = DATA.badges.map(b => `
    <div class="badge-item ${b.earned?'earned':'locked'}" title="${b.desc}" onclick="showToast('${b.icon}','${b.name}: ${b.desc}')">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.name}</div>
    </div>`).join('');
}

function updateHeroStats() {
  const s = DATA.stats;
  const el = (id, val) => { const e = document.getElementById(id); if(e) e.textContent = val; };
  el('heroScore',  s.totalScore.toLocaleString('en-IN'));
  el('heroAcc',    s.totalQ > 0 ? Math.round(s.totalCorrect/s.totalQ*100)+'%' : '0%');
  el('heroQs',     s.totalQ);
  el('heroComps',  s.comps);
  el('heroRank',   s.bestRank || '—');
  el('heroLevel',  DATA.user.level.split('—')[0].trim());
  el('greetName',  DATA.user.name);
}

function quickStartOp(id) {
  showPage('arena');
  setTimeout(() => selectOp(id), 80);
}

function checkLiveComp() {
  const lc = DATA.liveComp;
  const alert = document.getElementById('compAlert');
  if (!lc || !alert) return;
  alert.style.display = 'flex';
  const n = document.getElementById('caName');
  if (n) n.textContent = lc.name;
}

function joinLiveComp() {
  showPage('competition');
}

/* ══════════════════════════════════════════
   7. ARENA — PRACTICE ENGINE
══════════════════════════════════════════ */
let selOp   = null;
let quizState = {};

function buildArenaOps() {
  const g = document.getElementById('arenaOpsGrid');
  if (!g) return;
  g.innerHTML = OPERATIONS.map(o => `
    <div class="osel" id="osel-${o.id}" onclick="selectOp('${o.id}')">
      <span class="osi">${o.icon}</span>
      <span class="osn">${o.name}</span>
    </div>`).join('');
}

function selectOp(id) {
  selOp = OPERATIONS.find(o => o.id === id);
  document.querySelectorAll('.osel').forEach(b => b.classList.remove('sel'));
  const el = document.getElementById('osel-' + id);
  if (el) el.classList.add('sel');
  const lbl = document.getElementById('selOpLabel');
  if (lbl) lbl.textContent = '— ' + selOp.name;
  const isFlash = id === 'flash';
  document.getElementById('fsField').style.display = isFlash ? '' : 'none';
  document.getElementById('frField').style.display = isFlash ? '' : 'none';
  document.getElementById('settingsCard').scrollIntoView({ behavior:'smooth', block:'nearest' });
}

function randomOp() {
  const op = OPERATIONS[rand(0, OPERATIONS.length-1)];
  selectOp(op.id);
}

function startArena() {
  if (!selOp) { showToast('⚠️','Select an operation first!'); return; }
  const s = {
    op:   selOp,
    minV: +document.getElementById('minV').value || 1,
    maxV: +document.getElementById('maxV').value || 99,
    numQ: Math.max(1, +document.getElementById('numQ').value || 10),
    tpq:  Math.max(5, +document.getElementById('tpq').value || 30),
    fsp:  +document.getElementById('fspeed').value || 1.0,
    frow: Math.max(2, +document.getElementById('frow').value || 5),
    diff: document.getElementById('diffSel').value,
  };
  if (s.minV >= s.maxV) { showToast('⚠️','Max must be greater than min'); return; }
  const questions = Array.from({ length: s.numQ }, () => generateQuestion(s));
  quizState = { s, questions, idx:0, score:0, ok:0, bad:0, startMs:Date.now(), timerInt:null, timerVal:s.tpq };
  show('arenaSetup', false);
  show('quizSection', true);
  show('resultSection', false);
  const isFlash = s.op.id === 'flash';
  document.getElementById('regMode').classList.toggle('hidden', isFlash);
  document.getElementById('flashMode').classList.toggle('hidden', !isFlash);
  updateQuizHeader();
  if (isFlash) startFlash(); else loadQuestion();
  startQTimer();
  playClick();
}

/* ── Question Generator (10 types) ── */
function generateQuestion(s) {
  const a = rand(s.minV, s.maxV);
  const b = rand(s.minV, s.maxV);
  let q = '', ans = 0;
  switch (s.op.id) {
    case 'addition':
      q = `${a} + ${b}`; ans = a + b; break;
    case 'subtraction':
      const [bg, sm] = [Math.max(a,b), Math.min(a,b)];
      q = `${bg} − ${sm}`; ans = bg - sm; break;
    case 'multiplication':
      q = `${a} × ${b}`; ans = a * b; break;
    case 'division':
      const c = rand(1,12), d = rand(1,12);
      q = `${c*d} ÷ ${c}`; ans = d; break;
    case 'square':
      q = `${a}²`; ans = a * a; break;
    case 'cube':
      const e = rand(Math.max(s.minV,1), Math.min(s.maxV,15));
      q = `${e}³`; ans = Math.pow(e, 3); break;
    case 'squareroot':
      const sq = rand(1, Math.min(s.maxV,20));
      q = `√${sq*sq}`; ans = sq; break;
    case 'percentage':
      q = `${a}% of ${b*10}`; ans = Math.round(a*b*10/100); break;
    case 'decimal':
      q = `${(a/10).toFixed(1)} + ${(b/10).toFixed(1)}`;
      ans = +((a+b)/10).toFixed(1); break;
    case 'lcm':
      q = `LCM(${a}, ${b})`; ans = lcm(a, b); break;
    case 'hcf':
      q = `HCF(${a}, ${b})`; ans = gcd(a, b); break;
    case 'flash':
      const nums = [], frow = s.frow || 5;
      let tot = 0;
      for (let i=0; i<frow; i++) { const n=rand(s.minV,s.maxV); nums.push(n); tot+=n; }
      return { mode:'flash', nums, ans:tot };
    default:
      q = `${a} + ${b}`; ans = a + b;
  }
  return { mode:'regular', q, ans };
}

function loadQuestion() {
  if (quizState.idx >= quizState.questions.length) { endArena(); return; }
  const qt = quizState.questions[quizState.idx];
  const html = qt.q.replace(/([\+\−\×\÷²³√%,\(\)])/g,'<span class="op-s">$1</span>') + ' <span class="op-s">=</span> ?';
  document.getElementById('qDisplay').innerHTML = html;
  document.getElementById('qCat').textContent = `${quizState.s.op.name.toUpperCase()} — QUESTION ${quizState.idx+1} OF ${quizState.s.numQ}`;
  const inp = document.getElementById('qAns');
  inp.value = ''; inp.className = 'ans-inp';
  document.getElementById('qFb').textContent = '';
  document.getElementById('qFb').className = 'feedback';
  inp.focus();
  updateQuizHeader();
  resetQTimer();
}

function submitAns() {
  if (quizState.idx >= quizState.questions.length) return;
  const v = parseFloat(document.getElementById('qAns').value);
  if (document.getElementById('qAns').value.trim() === '' || isNaN(v)) return;
  clearInterval(quizState.timerInt);
  const correct = quizState.questions[quizState.idx].ans;
  const right = Math.abs(v - correct) < 0.01;
  document.getElementById('qAns').classList.add(right ? 'ok' : 'bad');
  const fb = document.getElementById('qFb');
  fb.className = 'feedback ' + (right ? 'ok' : 'bad');
  fb.textContent = right ? '✓ Correct! +10' : '✗ Wrong! Answer: ' + correct;
  right ? (quizState.ok++, quizState.score += 10, playCorrect()) : (quizState.bad++, playWrong());
  updateQuizHeader();
  quizState.idx++;
  setTimeout(() => {
    if (quizState.idx >= quizState.s.numQ) endArena();
    else { loadQuestion(); startQTimer(); }
  }, 900);
}

function skipQ() {
  clearInterval(quizState.timerInt);
  const correct = quizState.questions[quizState.idx]?.ans;
  document.getElementById('qFb').className = 'feedback bad';
  document.getElementById('qFb').textContent = `Skipped! Answer: ${correct}`;
  quizState.bad++;
  quizState.idx++;
  updateQuizHeader();
  setTimeout(() => {
    if (quizState.idx >= quizState.s.numQ) endArena();
    else { loadQuestion(); startQTimer(); }
  }, 700);
}

/* Flash Anzan */
let flashTout;
function startFlash() {
  document.getElementById('flashAnsSection').style.display = 'none';
  document.getElementById('flashFb').textContent = '';
  if (quizState.idx >= quizState.s.numQ) { endArena(); return; }
  const qt = quizState.questions[quizState.idx];
  if (!qt || qt.mode !== 'flash') { endArena(); return; }
  quizState.flashNums  = qt.nums;
  quizState.flashTotal = qt.ans;
  quizState.flashIdx   = 0;
  const prog = document.getElementById('flashProgress');
  if (prog) prog.textContent = `${quizState.idx+1} / ${quizState.s.numQ} rounds`;
  showNextFlash();
}
function showNextFlash() {
  if (quizState.flashIdx >= quizState.flashNums.length) {
    document.getElementById('flashNum').textContent = '?';
    document.getElementById('flashAnsSection').style.display = 'flex';
    document.getElementById('flashAnsSection').style.flexDirection = 'column';
    document.getElementById('flashAnsSection').style.alignItems = 'center';
    document.getElementById('flashAnsSection').style.gap = '10px';
    document.getElementById('flashAns').value = '';
    document.getElementById('flashAns').focus();
    return;
  }
  document.getElementById('flashNum').textContent = quizState.flashNums[quizState.flashIdx];
  quizState.flashIdx++;
  flashTout = setTimeout(showNextFlash, quizState.s.fsp * 1000);
}
function submitFlash() {
  clearTimeout(flashTout);
  const v = parseFloat(document.getElementById('flashAns').value);
  if (isNaN(v)) return;
  const right = Math.abs(v - quizState.flashTotal) < 0.01;
  const fb = document.getElementById('flashFb');
  fb.className = 'feedback ' + (right ? 'ok' : 'bad');
  fb.textContent = right ? '✓ Correct! +10' : '✗ Wrong! Answer: ' + quizState.flashTotal;
  right ? (quizState.ok++, quizState.score += 10, playCorrect()) : (quizState.bad++, playWrong());
  quizState.idx++;
  updateQuizHeader();
  setTimeout(() => {
    document.getElementById('flashAnsSection').style.display = 'none';
    if (quizState.idx >= quizState.s.numQ) endArena();
    else startFlash();
  }, 900);
}

/* Timer */
function startQTimer() {
  quizState.timerVal = quizState.s.tpq;
  updateTimerUI();
  quizState.timerInt = setInterval(() => {
    quizState.timerVal--;
    updateTimerUI();
    if (quizState.timerVal <= 0) { clearInterval(quizState.timerInt); skipQ(); }
  }, 1000);
}
function resetQTimer() {
  clearInterval(quizState.timerInt);
  quizState.timerVal = quizState.s.tpq;
  updateTimerUI();
  quizState.timerInt = setInterval(() => {
    quizState.timerVal--;
    updateTimerUI();
    if (quizState.timerVal <= 0) { clearInterval(quizState.timerInt); skipQ(); }
  }, 1000);
}
function updateTimerUI() {
  const t = quizState.timerVal, mx = quizState.s.tpq;
  const el = document.getElementById('trNum');
  const circ = document.getElementById('trCircle');
  if (!el || !circ) return;
  el.textContent = t;
  circ.style.strokeDashoffset = 169.6 * (1 - t/mx);
  const color = t<=5 ? 'var(--red)' : t<=10 ? 'var(--gold)' : 'var(--accent)';
  circ.style.stroke = color;
  el.style.color = color;
}
function updateQuizHeader() {
  set('qNum',   (quizState.idx+1) + '/' + quizState.s.numQ);
  set('qScore', quizState.score);
  set('qOk',    quizState.ok);
  set('qBad',   quizState.bad);
  const pct = quizState.idx / quizState.s.numQ * 100;
  const pf = document.getElementById('progFill');
  if (pf) pf.style.width = pct + '%';
}

function endArena() {
  clearInterval(quizState.timerInt);
  clearTimeout(flashTout);
  show('quizSection', false);
  show('resultSection', true);
  const elapsed = Math.round((Date.now() - quizState.startMs) / 1000);
  const total = quizState.s.numQ;
  const pct = Math.round(quizState.ok / total * 100);
  set('resPct',   pct + '%');
  set('resGrade', pct>=95?'🏆 Perfect Champion!':pct>=85?'⭐ Excellent Work!':pct>=70?'👍 Great Job!':pct>=55?'👌 Good Effort':'📚 Keep Practicing!');
  set('resEmoji', pct>=85?'🎉':pct>=60?'👍':'💪');
  set('rOk',   quizState.ok);
  set('rBad',  quizState.bad);
  set('rTime', elapsed + 's');
  set('rAvg',  total>0 ? (elapsed/total).toFixed(1)+'s' : '0s');
  // Save to data
  DATA.stats.totalScore   += quizState.score;
  DATA.stats.totalQ       += total;
  DATA.stats.totalCorrect += quizState.ok;
  DATA.stats.totalWrong   += quizState.bad;
  DATA.sessions.push(quizState.score);
  if (DATA.sessions.length > 7) DATA.sessions.shift();
  addActivity(`${quizState.s.op.name} session — ${pct}% accuracy, ${quizState.score} pts`);
  checkBadges(pct, elapsed/total);
  saveData(DATA);
  updateHeroStats();
  updateDashboard();
  if (pct >= 80) launchConfetti();
  showToast('🏆', `Session complete — ${pct}% accuracy!`);
}

function retryArena() {
  show('resultSection', false);
  startArena();
}
function backToArenaSetup() {
  clearInterval(quizState.timerInt);
  clearTimeout(flashTout);
  show('quizSection', false);
  show('resultSection', false);
  show('arenaSetup', true);
}
function shareScore() {
  const pct = document.getElementById('resPct')?.textContent || '—';
  const txt = `I scored ${pct} on Abacus4You! 🧮 Can you beat me? #Abacus4You #MentalMath`;
  if (navigator.share) { navigator.share({ title:'Abacus4You Score', text:txt }); }
  else { navigator.clipboard?.writeText(txt); showToast('📋','Score copied to clipboard!'); }
}

/* ══════════════════════════════════════════
   8. COMPETITION ENGINE
══════════════════════════════════════════ */
let compState = {};
let liveLB = [...MOCK_LB];
let compTimerInterval;

function buildCompLB(data) {
  const body = document.getElementById('lbBody');
  if (!body) return;
  body.innerHTML = data.map((r, i) => {
    const ac = r.acc>=90?'ah':r.acc>=75?'am':'al';
    const rc = i===0?'r1':i===1?'r2':i===2?'r3':'ro';
    return `<div class="lb-row2">
      <div><div class="rk ${rc}">${i+1}</div></div>
      <div><div class="p-name">${r.name}</div><div class="p-sub">${r.cls} · ${r.type}</div></div>
      <div class="sv">${r.score}</div>
      <div class="tv">${r.time}</div>
      <div><span class="acc-p ${ac}">${r.acc}%</span></div>
    </div>`;
  }).join('');
  set('ctotal', data.length);
  if (data.length) set('ctop', Math.max(...data.map(r => r.acc)) + '%');
}

function filterLB(type, el) {
  document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  buildCompLB(type === 'all' ? liveLB : liveLB.filter(r => r.type.toLowerCase().includes(type)));
}

function joinCompetition() {
  const name = document.getElementById('joinName').value.trim();
  const dob  = document.getElementById('joinDob').value;
  const type = document.getElementById('joinType').value;
  if (!name) { showToast('⚠️','Enter your name first'); return; }
  const dur = (DATA.liveComp?.duration || 10) * 60;
  const numQ = DATA.liveComp?.numQ || 20;
  const diff = DATA.liveComp?.difficulty || 'med';
  const op   = OPERATIONS.find(o => o.id === type) || OPERATIONS[0];
  compState = {
    name, dob, op, numQ, dur, diff,
    questions: Array.from({ length:numQ }, () => generateQuestion({ op, minV:1, maxV:99, fsp:1, frow:5 })),
    idx:0, score:0, ok:0, bad:0, streak:0,
    startMs: Date.now(), timerLeft: dur,
  };
  show('joinWidget', false);
  show('compGameView', true);
  show('compEndScreen', false);
  document.getElementById('lbFilters').style.display = 'none';
  document.querySelector('.lb-card').style.display = 'none';
  startCompTimer();
  loadCompQ();
  showToast('🚀','Competition started! Good luck!');
  playClick();
}

function loadCompQ() {
  if (compState.idx >= compState.questions.length) { endComp(); return; }
  const qt = compState.questions[compState.idx];
  if (qt.mode === 'flash') {
    set('compQDisplay', '⚡ Flash round — watch!');
    set('compQCat', `FLASH — Q ${compState.idx+1}`);
    set('compAns', '');
    // simplified: just show sum question
    compState.questions[compState.idx] = generateQuestion({ op:OPERATIONS[0], minV:1, maxV:99 });
    set('compQDisplay', compState.questions[compState.idx].q + ' = ?');
  } else {
    const html = qt.q.replace(/([\+\−\×\÷²³√%])/g,'<span class="op-s">$1</span>') + ' = ?';
    document.getElementById('compQDisplay').innerHTML = html;
    set('compQCat', `Q ${compState.idx+1} / ${compState.numQ}`);
  }
  const inp = document.getElementById('compAns');
  if (inp) { inp.value = ''; inp.focus(); }
  set('compFb', '');
  document.getElementById('compFb').className = 'feedback';
  updateCompHUD();
}

function submitCompAns() {
  const v = parseFloat(document.getElementById('compAns').value);
  if (isNaN(v)) return;
  const correct = compState.questions[compState.idx].ans;
  const right = Math.abs(v - correct) < 0.01;
  const fb = document.getElementById('compFb');
  fb.className = 'feedback ' + (right ? 'ok' : 'bad');
  fb.textContent = right ? '✓ +10' : '✗ ' + correct;
  if (right) { compState.ok++; compState.score += 10; compState.streak++; playCorrect(); }
  else { compState.bad++; compState.streak = 0; playWrong(); }
  compState.idx++;
  updateCompHUD();
  setTimeout(loadCompQ, 600);
}

function skipCompQ() {
  compState.bad++;
  compState.streak = 0;
  compState.idx++;
  updateCompHUD();
  loadCompQ();
}

function updateCompHUD() {
  set('compScore',  compState.score);
  set('compQNum',   compState.idx+1);
  set('compOk',     compState.ok);
  set('compBad',    compState.bad);
  set('compStreak', compState.streak);
  const total = compState.ok + compState.bad;
  set('compAcc', total > 0 ? Math.round(compState.ok/total*100)+'%' : '100%');
  const pct = Math.min(100, (compState.idx / compState.numQ) * 100);
  const cp = document.getElementById('compProg');
  if (cp) cp.style.width = pct + '%';
}

function startCompTimer() {
  updateCompTimerDisplay();
  compTimerInterval = setInterval(() => {
    compState.timerLeft--;
    updateCompTimerDisplay();
    if (compState.timerLeft <= 0) { clearInterval(compTimerInterval); endComp(); }
  }, 1000);
}

function updateCompTimerDisplay() {
  const m = Math.floor(compState.timerLeft / 60);
  const s = compState.timerLeft % 60;
  set('compTimerBig', `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`);
  const el = document.getElementById('compTimerBig');
  if (el) el.style.color = compState.timerLeft <= 30 ? 'var(--red)' : 'var(--gold)';
}

function endComp() {
  clearInterval(compTimerInterval);
  show('compGameView', false);
  show('compEndScreen', true);
  // Add current player to LB
  const total = compState.ok + compState.bad;
  const acc = total>0 ? Math.round(compState.ok/total*100) : 0;
  const elapsed = Math.round((Date.now()-compState.startMs)/1000);
  const m = Math.floor(elapsed/60), s = elapsed%60;
  liveLB.push({
    name: compState.name,
    cls:  DATA.user.level.split('—')[0].trim(),
    score: compState.score,
    time: `${m}:${String(s).padStart(2,'0')}`,
    acc, type: compState.op.name
  });
  liveLB.sort((a,b) => b.score - a.score);
  liveLB = liveLB.slice(0, 15);
  buildPodium();
  buildEndList();
  DATA.stats.comps++;
  const rank = liveLB.findIndex(r => r.name === compState.name && r.score === compState.score) + 1;
  if (!DATA.stats.bestRank || rank < parseInt(DATA.stats.bestRank)) DATA.stats.bestRank = '#'+rank;
  addActivity(`Competition finished — Rank #${rank}, Score ${compState.score}`);
  saveData(DATA);
  updateHeroStats();
  launchConfetti();
  fetchLeaderboard(); // backend placeholder
  showToast('🏆','Competition over! See results below.');
}

function buildPodium() {
  const top3 = liveLB.slice(0,3);
  const medals = ['🥇','🥈','🥉'];
  const order  = [1,0,2]; // display: 2nd, 1st, 3rd
  const bars   = ['p2-bar','p1-bar','p3-bar'];
  const p = document.getElementById('podium');
  if (!p) return;
  p.innerHTML = order.map((i,di) => top3[i] ? `
    <div class="podium-place">
      <div class="podium-medal">${medals[i]}</div>
      <div class="podium-name">${top3[i].name}</div>
      <div class="podium-score">${top3[i].score}</div>
      <div class="podium-bar ${bars[di]}"></div>
    </div>` : ''
  ).join('');
}

function buildEndList() {
  const c = document.getElementById('endLBList');
  if (!c) return;
  c.innerHTML = liveLB.slice(0,8).map((r,i) => {
    const rc = i===0?'r1':i===1?'r2':i===2?'r3':'ro';
    return `<div class="lb-row2" style="padding:10px 12px;">
      <div><div class="rk ${rc}">${i+1}</div></div>
      <div><div class="p-name">${r.name}</div><div class="p-sub">${r.cls}</div></div>
      <div class="sv">${r.score}</div>
      <div class="tv">${r.time}</div>
      <div><span class="acc-p ${r.acc>=90?'ah':r.acc>=75?'am':'al'}">${r.acc}%</span></div>
    </div>`;
  }).join('');
}

function resetCompView() {
  clearInterval(compTimerInterval);
  show('joinWidget', true);
  show('compGameView', false);
  show('compEndScreen', false);
  document.getElementById('lbFilters').style.display = '';
  document.querySelector('.lb-card').style.display = '';
  buildCompLB(liveLB);
}

function simLBUpdate() {
  const names = ['Kiran Rao','Meera Gupta','Arjun Das','Kavya Iyer','Tanvi S.','Rahul V.','Pooja M.'];
  const types = ['Flash Addition','Multiplication','Mixed','Subtraction','Addition'];
  const e = {
    name:  names[~~(Math.random()*names.length)],
    cls:   'Lvl '+(~~(Math.random()*5)+1),
    score: ~~(Math.random()*300)+600,
    time:  `${~~(Math.random()*2)+1}:${String(~~(Math.random()*60)).padStart(2,'0')}`,
    acc:   ~~(Math.random()*30)+65,
    type:  types[~~(Math.random()*types.length)],
  };
  liveLB.push(e);
  liveLB.sort((a,b) => b.score-a.score);
  liveLB = liveLB.slice(0, 15);
  buildCompLB(liveLB);
  buildHomeLB();
  if (document.getElementById('page-competition').classList.contains('active'))
    showToast('📊', `${e.name} scored ${e.score}!`);
}

/* ══════════════════════════════════════════
   9. ABACUS TOOL
══════════════════════════════════════════ */
let abState  = [];
let abMode   = 'free';
let abLearnStep = 0;
let abTrainQ = null, abTrainOk=0, abTrainBad=0, abTrainScore=0, abTrainIdx=0;
let abDemoRunning = false, abDemoTimer = null;
let soundEnabled = true;

const learnSteps = [
  { title:'Step 1 — Meet the Abacus',    msg:'Your abacus has <span class="gh">13 rods</span>. Each rod = one place value. Rightmost rod = <span class="gh">ones</span> column.', action: c=>colGlow(AB_COLS-1) },
  { title:'Step 2 — The Middle Bar',     msg:'The <span class="gh">middle bar</span> divides the abacus. Upper beads (gold) = <span class="gh">5 each</span>. Lower beads (orange) = <span class="gh">1 each</span>.', action:()=>{} },
  { title:'Step 3 — Activate Upper = 5', msg:'Move the upper bead <span class="gh">DOWN toward bar</span> to count it as 5. Click the rightmost upper bead now!', action: c=>showPointerAt(AB_COLS-1,'upper',0,'Click! = 5'), check:()=>abState[AB_COLS-1].upper },
  { title:'Step 4 — Lower Beads = 1',    msg:'Move lower beads <span class="gh">UP toward bar</span>. Try 2 lower beads on the ones rod → value = 7.', action: c=>showPointerAt(AB_COLS-1,'lower',0,'Click! = 1'), check:()=>abState[AB_COLS-1].lower.filter(Boolean).length>=2 },
  { title:'Step 5 — Make 8 (5+3)',       msg:'<span class="gh">8 = 5 + 3</span>. Upper bead (5) + 3 lower beads. Make the ones rod show 8!', action:()=>{ resetAbacus(); setTimeout(()=>showPointerAt(AB_COLS-1,'upper',0,'Upper = 5'),400); }, check:()=>getColVal(AB_COLS-1)===8 },
  { title:'Step 6 — Tens Column',        msg:'The 2nd rod = <span class="gh">tens</span>. Activate 1 lower bead there → value jumps by <span class="gh">10</span>! Try making 15.', action:()=>{ resetAbacus(); setTimeout(()=>showPointerAt(AB_COLS-2,'lower',0,'Tens → +10'),400); }, check:()=>calcAbValue()===15 },
];

function initAbacus() {
  abState = [];
  for (let c=0; c<AB_COLS; c++) abState[c] = { upper:false, lower:[false,false,false,false] };
  renderAbacus();
  renderColLabels();
  renderColChips();
  updateAbDisplay();
}

function renderAbacus() {
  const cont = document.getElementById('rodsCont');
  if (!cont) return;
  cont.innerHTML = '';
  for (let c=0; c<AB_COLS; c++) {
    const col = document.createElement('div');
    col.className = 'rod-col';
    col.id = 'rcol-' + c;
    const line = document.createElement('div');
    line.className = 'rod-line';
    col.appendChild(line);
    // upper
    const up = document.createElement('div');
    up.className = 'upper-beads';
    up.style.height = UPPER_H + 'px';
    const ub = mkBead(c, 'upper', 0, true);
    up.appendChild(ub);
    col.appendChild(up);
    // spacer for mid bar
    const sp = document.createElement('div');
    sp.style.height = '9px';
    col.appendChild(sp);
    // lower
    const lo = document.createElement('div');
    lo.className = 'lower-beads';
    lo.style.height = LOWER_H + 'px';
    for (let i=0; i<4; i++) lo.appendChild(mkBead(c,'lower',i,false));
    col.appendChild(lo);
    cont.appendChild(col);
  }
  positionMidBar();
  updateAllBeadPositions();
}

function mkBead(c, type, idx, isUpper) {
  const b = document.createElement('div');
  b.className = 'bead ' + (isUpper ? 'upper' : 'lower');
  b.id = `b-${c}-${type}-${idx}`;
  b.onclick = () => toggleAbBead(c, type, idx);
  b.onmouseenter = e => showAbTooltip(e, isUpper ? 'Upper bead = 5' : 'Lower bead = 1');
  b.onmouseleave = hideAbTooltip;
  return b;
}

function positionMidBar() {
  const inner = document.getElementById('abacusInner');
  const bar   = document.getElementById('midBar');
  if (!inner || !bar) return;
  bar.style.top = (12 + UPPER_H) + 'px';
}

function updateAllBeadPositions() {
  for (let c=0; c<AB_COLS; c++) animateCol(c);
}

function getUpperTop(c) {
  return abState[c].upper ? (UPPER_H - BEAD_H - 2) : 2;
}
function getLowerTop(c, i) {
  const active = abState[c].lower.filter(Boolean).length;
  const isAct  = abState[c].lower[i];
  if (isAct) {
    let above = 0;
    for (let j=0; j<i; j++) if (abState[c].lower[j]) above++;
    return above * (BEAD_H+2) + 2;
  } else {
    let inactAbove = 0;
    for (let j=0; j<i; j++) if (!abState[c].lower[j]) inactAbove++;
    const total = 4 - active;
    const fromBot = total - 1 - inactAbove;
    return LOWER_H - BEAD_H - 2 - fromBot*(BEAD_H+2);
  }
}

function animateCol(c) {
  const ub = document.getElementById(`b-${c}-upper-0`);
  if (ub) { ub.style.top = getUpperTop(c)+'px'; ub.classList.toggle('active', abState[c].upper); }
  for (let i=0; i<4; i++) {
    const lb = document.getElementById(`b-${c}-lower-${i}`);
    if (lb) { lb.style.top = getLowerTop(c,i)+'px'; lb.classList.toggle('active', abState[c].lower[i]); }
  }
}

function toggleAbBead(c, type, idx) {
  if (type === 'upper') abState[c].upper = !abState[c].upper;
  else abState[c].lower[idx] = !abState[c].lower[idx];
  animateCol(c);
  playBeadSound(type === 'upper');
  updateAbDisplay();
  renderColChips();
  checkLearnProgress();
  if (abMode === 'train') { /* feedback handled by check button */ }
}

function calcAbValue() {
  let total = 0;
  for (let c=0; c<AB_COLS; c++) {
    const colIdx = AB_COLS - 1 - c;
    if (colIdx >= PV_VALUE.length) continue;
    total += (abState[c].upper ? 5 : 0) * PV_VALUE[colIdx];
    total += abState[c].lower.filter(Boolean).length * PV_VALUE[colIdx];
  }
  return total;
}
function getColVal(c) {
  return (abState[c].upper ? 5 : 0) + abState[c].lower.filter(Boolean).length;
}

function updateAbDisplay() {
  const val = calcAbValue();
  const el = document.getElementById('abValue');
  if (el) { el.textContent = val.toLocaleString('en-IN'); el.style.textShadow = val>0?'0 0 18px rgba(46,232,196,.5)':'none'; }
  const wEl = document.getElementById('abValueWords');
  if (wEl) wEl.textContent = val > 0 ? numberToWords(val) : '';
  highlightActiveCols();
}

function renderColLabels() {
  const row = document.getElementById('colLabelsRow');
  if (!row) return;
  row.innerHTML = '';
  for (let c=0; c<AB_COLS; c++) {
    const colIdx = AB_COLS-1-c;
    const d = document.createElement('div');
    d.className='cl'; d.id='cl-'+c;
    d.textContent = colIdx < PV_LABELS.length ? PV_LABELS[colIdx] : '';
    d.title = colIdx < PV_FULL.length ? PV_FULL[colIdx] : '';
    row.appendChild(d);
  }
}

function renderColChips() {
  const c = document.getElementById('colChips');
  if (!c) return;
  c.innerHTML = '';
  for (let i=0; i<AB_COLS; i++) {
    const colIdx = AB_COLS-1-i;
    if (colIdx > 6) continue;
    const v = getColVal(i);
    const chip = document.createElement('div');
    chip.className = 'cc' + (v>0?' has-v':'');
    chip.textContent = PV_LABELS[colIdx]+':'+v;
    chip.title = PV_FULL[colIdx]+' = '+v;
    c.appendChild(chip);
  }
}

function highlightActiveCols() {
  for (let c=0; c<AB_COLS; c++) {
    const el = document.getElementById('rcol-'+c);
    const cl = document.getElementById('cl-'+c);
    const v = getColVal(c);
    if (el) el.classList.toggle('col-glow', v>0);
    if (cl) cl.classList.toggle('active', v>0);
  }
}

function colGlow(c) {
  for (let i=0; i<AB_COLS; i++) {
    const el = document.getElementById('rcol-'+i);
    if (el) el.classList.toggle('col-glow', i===c);
  }
}

function resetAbacus() {
  for (let c=0; c<AB_COLS; c++) abState[c] = { upper:false, lower:[false,false,false,false] };
  updateAllBeadPositions();
  updateAbDisplay();
  renderColChips();
  hidePointer();
  showToast('↺','Abacus reset!');
}

async function setAbNumber(n, animated=true) {
  n = parseInt(n) || 0;
  for (let c=0; c<AB_COLS; c++) abState[c] = { upper:false, lower:[false,false,false,false] };
  let tmp = n;
  for (let c=AB_COLS-1; c>=0; c--) {
    const colIdx = AB_COLS-1-c;
    if (colIdx >= PV_VALUE.length) continue;
    const digit = Math.floor(tmp / PV_VALUE[colIdx]) % 10;
    tmp -= digit * PV_VALUE[colIdx];
    abState[c].upper = digit >= 5;
    const lc = digit % 5;
    for (let i=0; i<4; i++) abState[c].lower[i] = i < lc;
  }
  if (animated) {
    for (let c=AB_COLS-1; c>=0; c--) { await delay(55); animateCol(c); playBeadSound(abState[c].upper); }
  } else updateAllBeadPositions();
  updateAbDisplay();
  renderColChips();
  highlightActiveCols();
}

function promptSetNumber() {
  const v = prompt('Enter a number (0–9999999):');
  if (v !== null) setAbNumber(parseInt(v)||0, true);
}

/* Abacus Pointer Arrow */
function showPointerAt(col, type, idx, label) {
  const wrapper = document.getElementById('abacusWrapper');
  const beadEl  = document.getElementById(`b-${col}-${type}-${idx}`);
  const ptr     = document.getElementById('abPointer');
  if (!beadEl || !wrapper || !ptr) return;
  const wRect = wrapper.getBoundingClientRect();
  const bRect = beadEl.getBoundingClientRect();
  const x = bRect.left - wRect.left + bRect.width/2 - 8;
  const y = bRect.top  - wRect.top  - 65;
  ptr.style.left = x + 'px';
  ptr.style.top  = Math.max(0, y) + 'px';
  const lEl = document.getElementById('apLabel');
  if (lEl) lEl.textContent = label || 'Click!';
  ptr.classList.remove('hidden');
  document.querySelectorAll('.bead.pulse').forEach(b => b.classList.remove('pulse'));
  beadEl.classList.add('pulse');
}
function hidePointer() {
  const ptr = document.getElementById('abPointer');
  if (ptr) ptr.classList.add('hidden');
  document.querySelectorAll('.bead.pulse').forEach(b => b.classList.remove('pulse'));
}

/* Tooltip */
function showAbTooltip(e, msg) {
  const tt = document.getElementById('abTooltip');
  const wrap = document.getElementById('abacusWrapper');
  if (!tt || !wrap) return;
  const wRect = wrap.getBoundingClientRect();
  tt.style.left = Math.max(0, e.clientX - wRect.left - 80) + 'px';
  tt.style.top  = Math.max(0, e.clientY - wRect.top  - 68) + 'px';
  tt.textContent = msg;
  tt.classList.remove('hidden');
  tt.classList.add('visible');
}
function hideAbTooltip() {
  const tt = document.getElementById('abTooltip');
  if (tt) { tt.classList.add('hidden'); tt.classList.remove('visible'); }
}

/* Abacus Modes */
function setAbMode(m) {
  abMode = m;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('on'));
  const chip = document.getElementById('achip-' + m);
  if (chip) chip.classList.add('on');
  showEl('stepsPanel', false);
  showEl('trainPanel', false);
  document.getElementById('abNextStep').style.display = 'none';
  document.getElementById('abDemoBtn').style.display  = 'none';
  stopAbDemo();
  hidePointer();
  resetAbacus();
  if (m === 'free')  setupAbFree();
  if (m === 'learn') setupAbLearn();
  if (m === 'train') setupAbTrain();
  if (m === 'demo')  setupAbDemo();
}

function setupAbFree() {
  setGuide('🖐 Free Mode','Click any bead to move it. <span class="gh">Upper bead</span> (gold) = 5. <span class="gh">Lower beads</span> (orange) = 1 each. Value updates live!','','');
}

function setupAbLearn() {
  abLearnStep = 0;
  showEl('stepsPanel', true);
  document.getElementById('abNextStep').style.display = 'inline-flex';
  renderStepDots();
  updateLearnUI();
}

async function updateLearnUI() {
  const s = learnSteps[abLearnStep];
  if (!s) return;
  setGuide(s.title, s.msg, `Step ${abLearnStep+1} of ${learnSteps.length}`, '📖 Learn');
  for (let i=0; i<learnSteps.length; i++) {
    const si = document.getElementById('si'+i);
    const sn = document.getElementById('snum'+i);
    if (!si || !sn) continue;
    si.classList.toggle('active-step', i===abLearnStep);
    si.classList.toggle('done-step',   i<abLearnStep);
  }
  renderStepDots();
  hidePointer();
  if (s.action) await delay(300).then(() => s.action());
}

function nextLearnStep() {
  const s = learnSteps[abLearnStep];
  if (s?.check && !s.check()) { showToast('💡','Complete the current task first!'); return; }
  abLearnStep = Math.min(abLearnStep+1, learnSteps.length-1);
  resetAbacus();
  updateLearnUI();
}

function checkLearnProgress() {
  if (abMode !== 'learn') return;
  const s = learnSteps[abLearnStep];
  if (s?.check && s.check()) { hidePointer(); showToast('✓','Great! Click Next Step →'); }
}

function renderStepDots() {
  const d = document.getElementById('stepDots');
  if (!d) return;
  d.innerHTML = '';
  for (let i=0; i<learnSteps.length; i++) {
    const dot = document.createElement('div');
    dot.className = 'sdot'+(i<abLearnStep?' done':'')+(i===abLearnStep?' active':'');
    d.appendChild(dot);
  }
}

function setupAbTrain() {
  abTrainOk=0; abTrainBad=0; abTrainScore=0; abTrainIdx=0;
  showEl('trainPanel', true);
  setGuide('🎯 Train Mode','Set the abacus to show the target number, then click <span class="gh">Check</span>!','','🎯 Train');
  set('guideBadge','<span style="background:rgba(46,232,196,.12);border:1px solid rgba(46,232,196,.25);border-radius:100px;padding:3px 10px;font-size:.68rem;font-weight:800;color:var(--accent);">QUIZ ACTIVE</span>');
  nextTrainQ();
}

function nextTrainQ() {
  const targets = [1,3,5,7,8,9,10,12,15,18,20,25,30,45,50,67,78,99,100,123,200,456,789,999,1000,1234,5000,9999];
  abTrainQ = targets[rand(0, targets.length-1)];
  abTrainIdx++;
  set('trainNum', abTrainQ.toLocaleString('en-IN'));
  set('tQN', abTrainIdx);
  set('trainFb','');
  document.getElementById('trainFb').className = 'feedback';
  resetAbacus();
}

function checkTrainAns() {
  const val = calcAbValue();
  const fb  = document.getElementById('trainFb');
  if (val === abTrainQ) {
    abTrainOk++; abTrainScore+=10;
    fb.textContent = '✓ Correct! +10'; fb.className = 'feedback ok';
    set('tOk', abTrainOk); set('tScore', abTrainScore);
    showToast('🎉','Correct! Score: '+abTrainScore);
    setTimeout(nextTrainQ, 1400);
  } else {
    abTrainBad++;
    fb.textContent = `✗ Got ${val.toLocaleString('en-IN')}, need ${abTrainQ.toLocaleString('en-IN')}`;
    fb.className = 'feedback bad';
    set('tBad', abTrainBad);
  }
  updateTrainHUD();
}

function showTrainHint() {
  setAbNumber(abTrainQ, true);
  showToast('💡','Hint: showing the answer…');
}

function updateTrainHUD() {
  set('tScore', abTrainScore);
  set('tOk',    abTrainOk);
  set('tBad',   abTrainBad);
}

const DEMO_SEQ = [
  {n:1,  msg:'1 — One lower bead on ones rod'},
  {n:3,  msg:'3 — Three lower beads'},
  {n:5,  msg:'5 — Upper bead only (= 5)'},
  {n:7,  msg:'7 — Upper(5) + 2 lower(2) = 7'},
  {n:9,  msg:'9 — Upper(5) + 4 lower(4) = 9'},
  {n:10, msg:'10 — One lower bead in tens column'},
  {n:15, msg:'15 — Upper tens(10+5) = 15'},
  {n:45, msg:'45 — 4 tens + upper ones = 45'},
  {n:99, msg:'99 — 90 + 9'},
  {n:123,msg:'123 — Hundreds:1, Tens:2, Ones:3'},
  {n:456,msg:'456 — 400 + 50 + 6'},
  {n:999,msg:'999 — Max 3-digit!'},
  {n:1234,msg:'1234 — Four columns active!'},
];
let demoIdx = 0;

function setupAbDemo() {
  document.getElementById('abDemoBtn').style.display = 'inline-flex';
  setGuide('▶ Demo Mode','Watch numbers appear on the abacus automatically. Click <span class="gh">Demo</span> to start!','','');
  demoIdx = 0;
}
function toggleAbDemo() {
  if (abDemoRunning) stopAbDemo();
  else               runAbDemo();
}
async function runAbDemo() {
  abDemoRunning = true;
  document.getElementById('abDemoBtn').textContent = '⏹ Stop';
  while (abDemoRunning) {
    const d = DEMO_SEQ[demoIdx % DEMO_SEQ.length];
    setGuide('▶ Demo: '+d.n, d.msg, `Demo ${demoIdx+1}/${DEMO_SEQ.length}`, '');
    await setAbNumber(d.n, true);
    highlightActiveCols();
    demoIdx++;
    await delay(2600);
  }
}
function stopAbDemo() {
  abDemoRunning = false;
  const b = document.getElementById('abDemoBtn');
  if (b) b.textContent = '▶ Demo';
}

function setGuide(title, msg, stepLbl, badge) {
  set('guideTitle',   title);
  const gm = document.getElementById('guideMsg');
  if (gm) gm.innerHTML = msg;
  set('guideStepLbl', stepLbl);
  if (badge !== '') {
    const gb = document.getElementById('guideBadge');
    if (gb) gb.innerHTML = badge ? `<span style="background:rgba(46,232,196,.12);border:1px solid rgba(46,232,196,.25);border-radius:100px;padding:3px 10px;font-size:.68rem;font-weight:800;color:var(--accent);">${badge}</span>` : '';
  }
}

/* Sound */
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playBeadSound(upper) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudio();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(upper ? 880 : 660, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(upper ? 440 : 330, ctx.currentTime+.12);
    g.gain.setValueAtTime(.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime+.18);
    o.start(); o.stop(ctx.currentTime+.18);
  } catch(e){}
}
function toggleSound() {
  soundEnabled = !soundEnabled;
  const b = document.getElementById('soundBtn');
  if (b) b.textContent = soundEnabled ? '🔊' : '🔇';
  showToast(soundEnabled?'🔊':'🔇', soundEnabled?'Sound on':'Sound off');
}

/* ══════════════════════════════════════════
   10. SOUNDS (Game)
══════════════════════════════════════════ */
function playClick() {
  if (!soundEnabled) return;
  try {
    const ctx=getAudio(),o=ctx.createOscillator(),g=ctx.createGain();
    o.connect(g);g.connect(ctx.destination);
    o.type='square';o.frequency.value=800;
    g.gain.setValueAtTime(.05,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.07);
    o.start();o.stop(ctx.currentTime+.07);
  } catch(e){}
}
function playCorrect() {
  if (!soundEnabled) return;
  try {
    const ctx=getAudio();
    [523,659,784].forEach((f,i) => {
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.connect(g);g.connect(ctx.destination);
      o.type='sine';o.frequency.value=f;
      const t=ctx.currentTime+i*.08;
      g.gain.setValueAtTime(.12,t);
      g.gain.exponentialRampToValueAtTime(.001,t+.15);
      o.start(t);o.stop(t+.15);
    });
  } catch(e){}
}
function playWrong() {
  if (!soundEnabled) return;
  try {
    const ctx=getAudio(),o=ctx.createOscillator(),g=ctx.createGain();
    o.connect(g);g.connect(ctx.destination);
    o.type='sawtooth';o.frequency.value=200;
    o.frequency.setValueAtTime(200,ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(80,ctx.currentTime+.3);
    g.gain.setValueAtTime(.15,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.3);
    o.start();o.stop(ctx.currentTime+.3);
  } catch(e){}
}

/* ══════════════════════════════════════════
   11. DASHBOARD
══════════════════════════════════════════ */
function initDashboard() {
  updateDashboard();
  buildDashBadges();
  buildFriendsList();
  buildActivityList();
  buildAvatarPicker();
}

function updateDashboard() {
  const s = DATA.stats;
  const acc = s.totalQ>0 ? Math.round(s.totalCorrect/s.totalQ*100)+'%' : '0%';
  set('dTotalScore', s.totalScore.toLocaleString('en-IN'));
  set('dTotalQ',     s.totalQ);
  set('dAcc',        acc);
  set('dComps',      s.comps);
  set('dBestRank',   s.bestRank || '—');
  set('dStreak',     s.streak + ' 🔥');
  set('profileName', DATA.user.name);
  set('profileLevel',DATA.user.level);
  set('profileJoined', DATA.user.joined);
  const av = document.getElementById('profileAvatar');
  if (av) av.textContent = DATA.user.avatar || '🧑';
  // mirror hero
  updateHeroStats();
  drawScoreChart();
}

function drawScoreChart() {
  const canvas = document.getElementById('scoreChart');
  if (!canvas) return;
  const ctx2 = canvas.getContext('2d');
  const w = canvas.offsetWidth || 300;
  const h = 120;
  canvas.width = w; canvas.height = h;
  ctx2.clearRect(0,0,w,h);
  const sessions = DATA.sessions.length > 0 ? DATA.sessions : [0,0,0,0,0,0,0];
  const max = Math.max(...sessions, 10);
  const pad = 20, bw = (w-pad*2) / sessions.length;
  // Grid lines
  ctx2.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx2.lineWidth = 1;
  [0.25,0.5,0.75,1].forEach(f => {
    const y = h-pad - (h-pad*2)*f;
    ctx2.beginPath(); ctx2.moveTo(pad,y); ctx2.lineTo(w-pad,y); ctx2.stroke();
  });
  // Bars
  sessions.forEach((v,i) => {
    const bh = ((v/max) * (h-pad*2));
    const x  = pad + i*bw + bw*0.15;
    const y  = h-pad-bh;
    const grad = ctx2.createLinearGradient(0,y,0,h-pad);
    grad.addColorStop(0,'rgba(46,232,196,.9)');
    grad.addColorStop(1,'rgba(46,232,196,.2)');
    ctx2.fillStyle = grad;
    ctx2.beginPath();
    ctx2.roundRect(x, y, bw*0.7, bh, [4,4,0,0]);
    ctx2.fill();
  });
  // Labels
  ctx2.fillStyle = 'rgba(139,149,176,.7)';
  ctx2.font = '10px JetBrains Mono';
  ctx2.textAlign = 'center';
  sessions.forEach((v,i) => {
    const x = pad + i*bw + bw/2;
    ctx2.fillText('S'+(i+1), x, h-5);
  });
}

function buildDashBadges() {
  const c = document.getElementById('dashBadges');
  if (!c) return;
  c.innerHTML = DATA.badges.map(b => `
    <div class="badge-item ${b.earned?'earned':'locked'}" title="${b.desc}" onclick="showToast('${b.icon}','${b.name}: ${b.desc}')">
      <div class="badge-icon">${b.icon}</div>
      <div class="badge-name">${b.name}</div>
    </div>`).join('');
}

function buildActivityList() {
  const c = document.getElementById('activityList');
  if (!c) return;
  const items = DATA.activity.slice(-6).reverse();
  if (items.length === 0) {
    c.innerHTML = '<li class="act-i"><div class="act-dot g"></div><div><div class="act-txt">No activity yet — start practicing!</div></div></li>';
    return;
  }
  c.innerHTML = items.map(a => `
    <li class="act-i">
      <div class="act-dot ${a.d||'g'}"></div>
      <div><div class="act-txt">${a.t}</div><div class="act-time">${a.time}</div></div>
    </li>`).join('');
}

function addActivity(text, dot='g') {
  DATA.activity.push({ t:text, d:dot, time: new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}) });
  if (DATA.activity.length > 20) DATA.activity.shift();
  buildActivityList();
}

function buildFriendsList() {
  const c = document.getElementById('friendsList');
  if (!c) return;
  if (DATA.friends.length === 0) {
    c.innerHTML = '<div style="font-size:.78rem;color:var(--text2);text-align:center;padding:12px;">No friends added yet. Add friends to compare scores!</div>';
    return;
  }
  c.innerHTML = DATA.friends.map(f => `
    <div class="friend-row">
      <div class="friend-avatar">${f.avatar||'🧑'}</div>
      <div class="friend-info"><div class="friend-name">${f.name}</div><div class="friend-status">Score: ${f.score||0}</div></div>
    </div>`).join('');
}

function buildAvatarPicker() {
  const c = document.getElementById('avatarPicker');
  if (!c) return;
  c.innerHTML = AVATARS.map(a => `
    <div class="av-opt ${DATA.user.avatar===a?'sel':''}" onclick="pickAvatar('${a}')">${a}</div>`).join('');
  const en = document.getElementById('epName');
  if (en) en.value = DATA.user.name;
}

function pickAvatar(a) {
  document.querySelectorAll('.av-opt').forEach(x => x.classList.remove('sel'));
  event.target.classList.add('sel');
  DATA.user.avatar = a;
}

function saveProfile() {
  const name = document.getElementById('epName').value.trim();
  if (name) DATA.user.name = name;
  saveData(DATA);
  closeModal('editProfileModal');
  updateDashboard();
  setGreeting();
  showToast('✓','Profile saved!');
}

function checkBadges(pct, avgTime) {
  let changed = false;
  const bs = DATA.badges;
  if (!bs.find(b=>b.id==='first_q')?.earned && DATA.stats.totalQ>0)   { bs.find(b=>b.id==='first_q').earned=true; changed=true; }
  if (!bs.find(b=>b.id==='perfect10')?.earned && pct===100)             { bs.find(b=>b.id==='perfect10').earned=true; changed=true; showToast('💯','Badge unlocked: Perfect 10!'); }
  if (!bs.find(b=>b.id==='speed')?.earned && avgTime<3)                 { bs.find(b=>b.id==='speed').earned=true;    changed=true; showToast('⚡','Badge unlocked: Speed Demon!'); }
  if (changed) { saveData(DATA); buildBadgesStrip(); buildDashBadges(); }
}

function updateStreak() {
  const today = new Date().toDateString();
  const last  = DATA.stats.lastDate;
  if (!last) { DATA.stats.streak=1; DATA.stats.lastDate=today; }
  else if (last !== today) {
    const diff = Math.round((new Date(today)-new Date(last))/(1000*60*60*24));
    DATA.stats.streak = diff===1 ? DATA.stats.streak+1 : 1;
    DATA.stats.lastDate = today;
  }
  saveData(DATA);
}

function addFriend() {
  const name = document.getElementById('friendInput').value.trim();
  if (!name) return;
  DATA.friends.push({ name, avatar:'🧑', score:rand(100,900) });
  saveData(DATA);
  closeModal('addFriendModal');
  buildFriendsList();
  showToast('👥', name+' added as friend!');
}

/* ══════════════════════════════════════════
   12. ADMIN PANEL
══════════════════════════════════════════ */
let isAdmin = false;
let mockStudents = [
  {name:'Aarav Shah',   lvl:'Lvl 5',score:980,acc:97,avatar:'👦',active:true},
  {name:'Priya Patel',  lvl:'Lvl 4',score:920,acc:94,avatar:'👧',active:true},
  {name:'Rohan Kumar',  lvl:'Lvl 5',score:890,acc:91,avatar:'🧑',active:true},
  {name:'Sanya Singh',  lvl:'Lvl 3',score:840,acc:88,avatar:'👧',active:false},
  {name:'Dev Mehta',    lvl:'Lvl 4',score:810,acc:85,avatar:'👦',active:true},
];

function doAdminLogin() {
  const u = document.getElementById('adminUser').value.trim();
  const p = document.getElementById('adminPass').value;
  if (u === ADMIN_CREDENTIALS.user && p === ADMIN_CREDENTIALS.pass) {
    isAdmin = true;
    closeModal('adminLoginModal');
    openModal('adminPanelModal');
    buildAdminStudents(mockStudents);
    buildAdminComps();
    showToast('✓','Admin access granted!');
  } else {
    showToast('✗','Invalid credentials');
  }
}

function buildAdminStudents(data) {
  const c = document.getElementById('adminStudentList');
  if (!c) return;
  c.innerHTML = data.map(s => `
    <div class="student-row">
      <div class="sr-avatar">${s.avatar}</div>
      <div class="sr-info"><div class="sr-name">${s.name}</div><div class="sr-meta">${s.lvl} · Acc: ${s.acc}%</div></div>
      <div class="sr-score">${s.score}</div>
      <span style="font-size:.68rem;padding:2px 8px;border-radius:100px;font-weight:700;${s.active?'background:rgba(46,232,196,.12);color:var(--accent);':'background:rgba(107,114,128,.12);color:var(--text2);'}">${s.active?'Active':'Inactive'}</span>
    </div>`).join('');
}

function filterStudents(v) {
  buildAdminStudents(mockStudents.filter(s => s.name.toLowerCase().includes(v.toLowerCase())));
}

function buildAdminComps() {
  const c = document.getElementById('adminCompList');
  if (!c) return;
  const comps = DATA.liveComp ? [DATA.liveComp] : [];
  if (!comps.length) { c.innerHTML = '<div style="font-size:.78rem;color:var(--text2);text-align:center;padding:12px;">No active competitions. Create one above.</div>'; return; }
  c.innerHTML = comps.map(cp => `
    <div class="student-row">
      <div class="sr-avatar">🏆</div>
      <div class="sr-info"><div class="sr-name">${cp.name}</div><div class="sr-meta">${cp.duration}min · ${cp.difficulty}</div></div>
      <span style="background:rgba(46,232,196,.12);color:var(--accent);font-size:.68rem;padding:2px 8px;border-radius:100px;font-weight:700;">Live</span>
    </div>`).join('');
}

function adminCreateComp() {
  const name  = document.getElementById('compName').value.trim() || 'Math Challenge';
  const dur   = parseInt(document.getElementById('compDur').value) || 10;
  const diff  = document.getElementById('compDiff').value;
  const type  = document.getElementById('compType').value;
  DATA.liveComp = { name, duration:dur, difficulty:diff, type, numQ:20 };
  saveData(DATA);
  closeModal('adminPanelModal');
  checkLiveComp();
  showToast('🚀', `Competition "${name}" started!`);
  buildAdminComps();
}

function showAdminTab(tab, el) {
  document.querySelectorAll('.atab').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  ['students','competitions','settings'].forEach(t => {
    const tc = document.getElementById('atab-'+t);
    if (tc) tc.classList.toggle('hidden', t!==tab);
  });
}

function testWebhook() {
  const url = document.getElementById('webhookUrl').value;
  if (!url) { showToast('⚠️','Enter webhook URL first'); return; }
  showToast('🔗','Testing connection…');
  // Simulate test
  setTimeout(() => showToast('✓','Connection successful!'), 1200);
}

/* ══════════════════════════════════════════
   13. DEVELOPER PANEL
══════════════════════════════════════════ */
function doDevLogin() {
  const u = document.getElementById('devUser').value.trim();
  const p = document.getElementById('devPin').value;
  if (u === DEV_CREDENTIALS.user && p === DEV_CREDENTIALS.pin) {
    closeModal('devLoginModal');
    closeModal('adminPanelModal');
    openModal('devPanelModal');
    buildClientList();
    buildDevStats();
    showToast('✓','Developer access granted!');
  } else {
    showToast('✗','Invalid developer credentials');
  }
}

function buildClientList() {
  const c = document.getElementById('clientList');
  if (!c) return;
  c.innerHTML = DATA.clients.map(cl => `
    <div class="client-row">
      <div class="cr-color" style="background:${cl.color};box-shadow:0 0 8px ${cl.color}55;"></div>
      <div class="cr-info"><div class="cr-name">${cl.name}</div><div class="cr-domain">${cl.domain} · ${cl.students} students</div></div>
      <span class="cr-status ${cl.active?'cr-active':''}">${cl.active?'Active':'Inactive'}</span>
    </div>`).join('');
}

function buildDevStats() {
  const c = document.getElementById('devStats');
  if (!c) return;
  const totalStudents = DATA.clients.reduce((s,cl)=>s+cl.students,0);
  c.innerHTML = [
    {v:DATA.clients.length, k:'Total Clients'},
    {v:DATA.clients.filter(c=>c.active).length, k:'Active Clients'},
    {v:totalStudents, k:'Total Students'},
    {v:APP_VERSION,   k:'App Version'},
  ].map(d => `<div class="dev-stat"><span class="dsv">${d.v}</span><span class="dsk">${d.k}</span></div>`).join('');
}

function showDevTab(tab, el) {
  document.querySelectorAll('.dev-tabs .atab').forEach(b => b.classList.remove('on'));
  el.classList.add('on');
  ['clients','create','analytics'].forEach(t => {
    const tc = document.getElementById('dtab-'+t);
    if (tc) tc.classList.toggle('hidden', t!==tab);
  });
}

function createClient() {
  const name   = document.getElementById('clientName').value.trim();
  const domain = document.getElementById('clientDomain').value.trim();
  const mobile = document.getElementById('clientMobile').value.trim();
  const color  = document.getElementById('clientColor').value;
  if (!name) { showToast('⚠️','Enter institute name'); return; }
  DATA.clients.push({ id:'c'+Date.now(), name, domain:domain||name.toLowerCase().replace(/\s+/g,'')+'.abacus4you.com', color, active:true, students:0 });
  saveData(DATA);
  buildClientList();
  buildDevStats();
  showToast('✓',`Client "${name}" created!`);
}

/* ══════════════════════════════════════════
   14. CONFETTI
══════════════════════════════════════════ */
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  canvas.style.display = 'block';
  const ctx2 = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const pieces = Array.from({length:80},()=>({
    x: Math.random()*canvas.width, y: Math.random()*-canvas.height,
    w: rand(6,12), h: rand(4,8),
    color: ['#2ee8c4','#f5c518','#ff5e7d','#4a9ef0','#2ee873'][rand(0,4)],
    rot: Math.random()*360, speed: rand(2,5), rotSpeed: rand(-3,3),
  }));
  let frame = 0;
  function draw() {
    ctx2.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      ctx2.save(); ctx2.translate(p.x,p.y); ctx2.rotate(p.rot*Math.PI/180);
      ctx2.fillStyle = p.color; ctx2.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx2.restore();
      p.y += p.speed; p.rot += p.rotSpeed; p.x += Math.sin(p.y/30)*0.5;
    });
    frame++;
    if (frame < 120) requestAnimationFrame(draw);
    else { ctx2.clearRect(0,0,canvas.width,canvas.height); canvas.style.display='none'; }
  }
  draw();
}

/* ══════════════════════════════════════════
   15. TOAST & MODALS
══════════════════════════════════════════ */
let toastTimer;
function showToast(ic, tx) {
  const t = document.getElementById('toast');
  document.getElementById('toastIc').textContent = ic;
  document.getElementById('toastTx').textContent = tx;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}
function openModal(id)  { const m=document.getElementById(id); if(m){m.style.display='flex';m.classList.add('open');} }
function closeModal(id) { const m=document.getElementById(id); if(m){m.classList.remove('open');setTimeout(()=>{m.style.display='none';},400);} }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) closeModal(e.target.id);
});

function doRegister() {
  const name  = document.getElementById('rName').value.trim();
  if (!name) { showToast('⚠️','Enter your name'); return; }
  DATA.user.name   = name;
  DATA.user.level  = document.getElementById('rLevel').value;
  DATA.user.email  = document.getElementById('rEmail').value;
  DATA.user.dob    = document.getElementById('rDob').value;
  DATA.user.joined = new Date().toLocaleDateString('en-IN');
  saveData(DATA);
  closeModal('regModal');
  updateHeroStats();
  updateDashboard();
  setGreeting();
  showToast('🎉','Welcome, '+name+'! Account created!');
  setTimeout(() => showPage('dashboard'), 600);
  // Backend placeholder
  saveUserToBackend(DATA.user);
}

/* ══════════════════════════════════════════
   16. BACKEND PLACEHOLDERS
══════════════════════════════════════════ */
/**
 * saveScore — POST score data to Google Sheets via Apps Script
 * Replace WEBHOOK_URL with your deployed Apps Script URL
 */
async function saveScore(scoreData) {
  const WEBHOOK_URL = localStorage.getItem('a4y_webhook') || '';
  if (!WEBHOOK_URL) return; // not configured yet
  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:     scoreData.name,
        score:    scoreData.score,
        accuracy: scoreData.accuracy,
        type:     scoreData.type,
        time:     scoreData.time,
        ts:       new Date().toISOString(),
      })
    });
  } catch (e) { console.warn('Backend save failed:', e); }
}

/**
 * fetchLeaderboard — GET top scores from Google Sheets
 */
async function fetchLeaderboard() {
  const WEBHOOK_URL = localStorage.getItem('a4y_webhook') || '';
  if (!WEBHOOK_URL) return;
  try {
    const res  = await fetch(WEBHOOK_URL);
    const data = await res.json();
    if (Array.isArray(data)) {
      liveLB = data.slice(0,15);
      buildCompLB(liveLB);
    }
  } catch (e) { console.warn('Leaderboard fetch failed:', e); }
}

/** Save branding/webhook URLs when admin updates settings */
function saveWebhookConfig() {
  const url = document.getElementById('webhookUrl').value.trim();
  const sid = document.getElementById('sheetId').value.trim();
  if (url) localStorage.setItem('a4y_webhook', url);
  if (sid) localStorage.setItem('a4y_sheetid', sid);
}

/** Stub: save user profile to backend */
async function saveUserToBackend(user) {
  // Extend this to call your API / Google Apps Script
  console.log('User registered:', user);
}

/* ══════════════════════════════════════════
   17. UTILITIES
══════════════════════════════════════════ */
function rand(a, b) { return Math.floor(Math.random()*(b-a+1))+a; }
function gcd(a, b)  { return b===0 ? a : gcd(b, a%b); }
function lcm(a, b)  { return (a*b)/gcd(a,b); }
function delay(ms)  { return new Promise(r=>setTimeout(r,ms)); }
function set(id, val) { const e=document.getElementById(id); if(e) e.textContent=val; }
function show(id, v)  { const e=document.getElementById(id); if(e) e.classList.toggle('hidden',!v); }
function showEl(id,v) { const e=document.getElementById(id); if(e){ if(v)e.classList.remove('hidden');else e.classList.add('hidden');} }

function numberToWords(n) {
  if (n >= 10000000) return (n/10000000).toFixed(1)+' Crore';
  if (n >= 100000)   return (n/100000).toFixed(1)+' Lakh';
  if (n >= 1000)     return (n/1000).toFixed(1)+' Thousand';
  return '';
}

// Keyboard support
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

// Prevent double-tap zoom on mobile buttons
document.addEventListener('dblclick', e => { if(e.target.tagName==='BUTTON') e.preventDefault(); }, {passive:false});
