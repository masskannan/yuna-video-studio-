const OWNER = "masskannan";
const REPO = "yuna-video-studio-";




function officeMiniAppHtml(pin) {
  const safePinJson = JSON.stringify(String(pin || ""));
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>YUNA Studio 2050</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<style>
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  body{margin:0;background:#050811;color:#F8FAFC;font-family:system-ui,-apple-system,sans-serif;padding:16px 16px 92px}
  .wrap{max-width:520px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
  .top{display:flex;justify-content:space-between;align-items:center}
  .brand{font-size:17px;font-weight:800}
  .pill{font-size:11px;font-weight:700;padding:5px 11px;border-radius:999px;background:#0F172A;border:1px solid #38BDF8;color:#38BDF8}
  .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
  .sp{background:#0B1120;border:1px solid #1E293B;border-radius:10px;padding:8px 4px;text-align:center;font-size:11px;font-weight:700;color:#64748B;cursor:pointer}
  .sp.on{background:#0C4A6E;border-color:#38BDF8;color:#fff}
  .sp.done{border-color:#10B981;color:#34D399}
  .page{display:none;flex-direction:column;gap:14px}
  .page.on{display:flex}
  .card{background:#0B1120;border:1px solid #1E293B;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px}
  .h2{font-size:15px;font-weight:800;color:#F8FAFC;margin:0}
  .sub{font-size:12px;color:#94A3B8;margin:0}
  .lbl{font-size:11px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.5px}
  .scroll{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}
  .ccard{min-width:142px;scroll-snap-align:start;background:#111827;border:2px solid #1E293B;border-radius:16px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;text-align:center}
  .ccard.on{border-color:#38BDF8;background:#0C1E35}
  .cname{font-size:13px;font-weight:800;color:#F8FAFC}
  .crole{font-size:10px;color:#94A3B8;line-height:1.25}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .tile{padding:12px 8px;border-radius:14px;border:1.5px solid #1E293B;background:#111827;color:#CBD5E1;font-size:12.5px;font-weight:700;cursor:pointer;text-align:center;display:flex;flex-direction:column;gap:3px;align-items:center;min-height:54px;justify-content:center}
  .tile.on{background:#0284C7;border-color:#38BDF8;color:#fff}
  .tile small{font-size:10px;font-weight:600;opacity:.8}
  textarea{width:100%;height:150px;border-radius:14px;border:1.5px solid #334155;background:#020617;color:#F8FAFC;padding:12px;font-size:14px;line-height:1.45;resize:none;font-family:inherit}
  .wc{font-size:11px;color:#38BDF8;text-align:right;font-weight:700}
  .swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  .sw{padding:10px 6px;border-radius:12px;border:1.5px solid #1E293B;background:#111827;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;font-weight:700;cursor:pointer;color:#CBD5E1}
  .sw.on{border-color:#38BDF8;background:#0F172A;color:#fff}
  .dot{width:22px;height:22px;border-radius:999px;border:2px solid #475569}
  .track{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
  .step{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;color:#94A3B8;font-weight:700}
  .sico{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:#111827;border:1px solid #334155;color:#94A3B8}
  .sico.ok{border-color:#10B981;color:#34D399;background:#052E16}
  .sico.run{border-color:#F59E0B;color:#FBBF24;background:#2E1A05}
  .sico.err{border-color:#EF4444;color:#F87171;background:#2E0505}
  .sum{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px}
  .kv{background:#020617;border:1px solid #1E293B;border-radius:10px;padding:8px 10px}
  .kv b{color:#38BDF8;display:block;font-size:10px;text-transform:uppercase}
  .log{font-family:monospace;font-size:12px;color:#34D399;background:#020617;border:1px solid #1E293B;border-radius:12px;padding:10px;min-height:44px}
  .nav{position:fixed;left:0;right:0;bottom:0;background:rgba(5,8,17,.94);backdrop-filter:blur(10px);border-top:1px solid #1E293B;padding:12px 16px;display:flex;gap:10px;max-width:552px;margin:0 auto}
  .btn{flex:1;padding:14px;border-radius:12px;border:0;font-size:14px;font-weight:800;cursor:pointer}
  .back{flex:0 0 105px;background:#111827;color:#CBD5E1;border:1px solid #334155}
  .next{background:linear-gradient(90deg,#0EA5E9,#6366F1);color:#fff}
  .next:disabled{opacity:.55}
</style></head><body>
<div class="wrap">
  <div class="top">
    <div class="brand">🎬 YUNA Studio <span style="font-size:11px;color:#64748B">2050</span></div>
    <div class="pill" id="runPill">LIVE</div>
  </div>
  <div class="steps" id="steps">
    <div class="sp on" onclick="goStep(1)">1.Cast</div>
    <div class="sp" onclick="goStep(2)">2.Script</div>
    <div class="sp" onclick="goStep(3)">3.Motion</div>
    <div class="sp" onclick="goStep(4)">4.Send</div>
  </div>

  <div class="page on" id="p1">
    <div class="card">
      <div class="h2">Step 1: Real-Time Character Cast</div>
      <div class="sub">Scroll செய்து கதாபாத்திரங்களின் நிஜ SVG தோற்றத்தைப் பார்த்து தேர்வு செய்யவும்.</div>
      <div class="scroll" id="charScroll"></div>
      <div class="lbl">Cast Lineup</div>
      <div class="grid2" id="castRow">
        <div class="tile" data-v="0" onclick="setCameo(false)">🔒 2-Char Lock<small>KANNAN + YUNA</small></div>
        <div class="tile" data-v="1" onclick="setCameo(true)">🎭 +Cameo Guest<small>+ BUGGY (3rd)</small></div>
      </div>
    </div>
  </div>

  <div class="page" id="p2">
    <div class="card">
      <div class="h2">Step 2: Voice Script &amp; Dialogue</div>
      <div class="sub">கதாபாத்திரங்கள் என்ன பேச வேண்டும்? Preset தட்டவும் அல்லது Paste செய்யவும்.</div>
      <div class="grid2">
        <div class="tile" onclick="fill('AI வேலைவாய்ப்பை எப்படி மாற்றும்? 2 நண்பர்கள் உரையாடல்')">🔥 Tech Debate<small>KANNAN vs YUNA</small></div>
        <div class="tile" onclick="fill('இந்த 3 தவறுகள் Mobile-ல் செய்யாதீங்க! Quick tips')">⚠️ 3 Mistakes<small>Viral Hook</small></div>
        <div class="tile" onclick="fill('புதிய AI Tool 30 நொடியில் வீடியோ எடிட்டிங் demo')">💻 Tool Demo<small>UI/UX Style</small></div>
        <div class="tile" onclick="surprise()">🎲 Viral Idea<small>Auto Topic</small></div>
      </div>
      <textarea id="txt" oninput="countWords()" placeholder="Paste your Tamil / English script here..."></textarea>
      <div class="wc" id="wc">0 words (~30s)</div>
    </div>
  </div>

  <div class="page" id="p3">
    <div class="card">
      <div class="h2">Step 3: Motions, 2D/3D &amp; Look</div>
      <div class="lbl">Stage &amp; Motion Style</div>
      <div class="grid2" id="modeRow">
        <div class="tile" data-v="cartoon" onclick="setMode('cartoon')">🎭 Studio Debate<small>1.38x Close-Up + Desk</small></div>
        <div class="tile" data-v="ui_ux" onclick="setMode('ui_ux')">💻 Tech &amp; Code<small>UI Cards + Cursor</small></div>
        <div class="tile" data-v="cinema" onclick="setMode('cinema')">🎬 Cinema Stage<small>Letterbox + Cast</small></div>
        <div class="tile" data-v="split_pip" onclick="setMode('split_pip')">🔀 Split B-Roll<small>Visuals + Host</small></div>
      </div>
      <div class="lbl">Platform &amp; Dimension</div>
      <div class="grid3" id="tgtRow">
        <div class="tile" data-v="reel" onclick="setTgt('reel')">📱 9:16 Reel<small>Fast</small></div>
        <div class="tile" data-v="yt" onclick="setTgt('yt')">📺 16:9 YT<small>Wide HD</small></div>
        <div class="tile" data-v="both" onclick="setTgt('both')">🎬 Both<small>Reel + YT</small></div>
      </div>
      <div class="grid2" id="dimRow">
        <div class="tile" data-v="2d" onclick="setDim('2d')">📐 2D Fast (~90s)</div>
        <div class="tile" data-v="5d" onclick="setDim('5d')">✨ 5D (2D+Manim+3D)</div>
      </div>
      <div class="lbl">Color Grade &amp; Duration</div>
      <div class="swatches" id="gradeRow">
        <div class="sw" data-v="none" onclick="setGrade('none')"><div class="dot" style="background:#E2E8F0"></div>Clean</div>
        <div class="sw" data-v="cyber" onclick="setGrade('cyber')"><div class="dot" style="background:#7C3AED"></div>Cyber</div>
        <div class="sw" data-v="warm" onclick="setGrade('warm')"><div class="dot" style="background:#F59E0B"></div>Warm</div>
        <div class="sw" data-v="noir" onclick="setGrade('noir')"><div class="dot" style="background:#18181B"></div>Noir</div>
      </div>
      <div class="grid3" id="durRow">
        <div class="tile" data-v="30" onclick="setDur(30)">⚡ 30s</div>
        <div class="tile" data-v="45" onclick="setDur(45)">📱 45s</div>
        <div class="tile" data-v="60" onclick="setDur(60)">🎯 60s</div>
      </div>
      <div class="lbl">Language, Script Mode &amp; Cast</div>
      <div class="grid3" id="langRow">
        <div class="tile" data-v="ta" onclick="setLang('ta')">🇮🇳 தமிழ்</div>
        <div class="tile" data-v="en" onclick="setLang('en')">🇬🇧 English</div>
        <div class="tile" data-v="hi" onclick="setLang('hi')">🇮🇳 हिन्दी</div>
      </div>
      <div class="grid3" id="scriptModeRow">
        <div class="tile" data-v="auto" onclick="setScriptMode('auto')">⚡ Auto</div>
        <div class="tile" data-v="exact" onclick="setScriptMode('exact')">📜 Exact Script</div>
        <div class="tile" data-v="expand" onclick="setScriptMode('expand')">✨ AI Expand</div>
      </div>
      <div class="grid2" id="castModeRow">
        <div class="tile" data-v="auto" onclick="setCastMode('auto')">🤖 Auto AI Cast</div>
        <div class="tile" data-v="fixed" onclick="setCastMode('fixed')">🎭 KANNAN &amp; YUNA</div>
      </div>
      <div class="lbl">Sky &amp; Time Cycle</div>
      <div class="grid2" id="todRow">
        <div class="tile" data-v="auto" onclick="setTod('auto')">🌅 Auto Cycle</div>
        <div class="tile" data-v="morning" onclick="setTod('morning')">☀️ Morning</div>
        <div class="tile" data-v="sunset" onclick="setTod('sunset')">🌇 Sunset</div>
        <div class="tile" data-v="night" onclick="setTod('night')">🌙 Night</div>
      </div>
    </div>
  </div>

  <div class="page" id="p4">
    <div class="card">
      <div class="h2">Step 4: Send &amp; Watch in Telegram</div>
      <div class="sum" id="sumBox"></div>
      <div class="track" id="track"></div>
      <div class="log" id="log">&gt; Ready. Tap Send &amp; Render — Video will arrive in Telegram!</div>
    </div>
  </div>
</div>

<div class="nav">
  <button class="btn back" id="backBtn" onclick="prevStep()" style="display:none">← Back</button>
  <button class="btn next" id="nextBtn" onclick="nextStep()">Next: Script →</button>
</div>

<script>
const PIN = ${safePinJson};
try { if (window.Telegram && Telegram.WebApp) { Telegram.WebApp.ready(); Telegram.WebApp.expand(); } } catch {}
function buzz(){ try { Telegram.WebApp.HapticFeedback.impactOccurred('light'); } catch {} }
function notify(m){ try { if (window.Telegram && Telegram.WebApp && Telegram.WebApp.showAlert) { Telegram.WebApp.showAlert(m); return; } } catch {} alert(m); }
function svgChar(color, dress, hat, glasses, worm){
  if (worm) return '<svg width="78" height="86" viewBox="0 0 200 220"><circle cx="75" cy="185" r="24" fill="'+color+'" stroke="#0F172A" stroke-width="4"/><circle cx="100" cy="155" r="28" fill="'+color+'" stroke="#0F172A" stroke-width="4"/><path d="M56 96 C56 58 144 58 144 96 C144 130 130 144 100 146 C70 144 56 130 56 96 Z" fill="'+color+'" stroke="#38BDF8" stroke-width="5"/><rect x="65" y="88" width="30" height="18" rx="4" fill="#0F172A"/><rect x="105" y="88" width="30" height="18" rx="4" fill="#0F172A"/><path d="M86 128 Q100 138 114 128" stroke="#0F172A" stroke-width="4" fill="none"/></svg>';
  const suitPart = dress === 'suit' ? '<polygon points="84,158 100,192 116,158" fill="#F8FAFC"/><polygon points="100,162 93,200 100,218 107,200" fill="#EF4444"/>' : '<path d="M76 158 Q100 175 124 158" fill="none" stroke="#F8FAFC" stroke-width="4"/>';
  const hatPart = hat === 'cap' ? '<path d="M52 78 C58 42 142 42 148 78 Z" fill="#38BDF8" stroke="#0F172A" stroke-width="3"/><path d="M48 78 L164 84 L48 82 Z" fill="#38BDF8"/>' : '<path d="M50 92 C48 44 152 44 150 92 C138 66 116 62 100 66 C82 62 62 68 50 92 Z" fill="#1E293B"/>';
  const glPart = glasses === 'round' ? '<circle cx="81" cy="98" r="13" fill="none" stroke="#0F172A" stroke-width="3.5"/><circle cx="119" cy="98" r="13" fill="none" stroke="#0F172A" stroke-width="3.5"/><line x1="94" y1="98" x2="106" y2="98" stroke="#0F172A" stroke-width="3"/>' : '';
  return '<svg width="78" height="86" viewBox="0 0 200 220"><path d="M42 220 C44 176 60 158 100 158 C140 158 156 176 158 220 Z" fill="#0284C7" stroke="#0F172A" stroke-width="4"/>'+suitPart+'<rect x="86" y="138" width="28" height="24" rx="8" fill="'+color+'" stroke="#0F172A" stroke-width="3"/><path d="M52 94 C52 54 148 54 148 94 C148 130 132 148 100 150 C68 148 52 130 52 94 Z" fill="'+color+'" stroke="#38BDF8" stroke-width="4"/>'+hatPart+'<ellipse cx="81" cy="98" rx="10" ry="9" fill="#fff" stroke="#0F172A" stroke-width="2"/><ellipse cx="119" cy="98" rx="10" ry="9" fill="#fff" stroke="#0F172A" stroke-width="2"/><circle cx="82" cy="98" r="5" fill="#0F172A"/><circle cx="120" cy="98" r="5" fill="#0F172A"/>'+glPart+'<path d="M86 128 Q100 136 114 128" stroke="#0F172A" stroke-width="4" fill="none"/></svg>';
}
const CAST = [
  { name: "KANNAN", role: "Curious Tech Host · Suit", svg: svgChar("#38BDF8","suit","none","round",false), cameo: false },
  { name: "YUNA", role: "Smart AI Co-Host · Hoodie", svg: svgChar("#A855F7","hoodie","cap","none",false), cameo: false },
  { name: "BUGGY", role: "Comedy Cameo · Shades", svg: svgChar("#22C55E","none","none","shades",true), cameo: true }
];
const SVGS = [
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.3 6l-.7 3H9l-.7-3A7 7 0 0 1 12 2z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 9l5 3-5 3V9z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8v13H3V8"/><path d="M1 3h22v5H1z"/></svg>',
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
];
const LBLS = ["Director", "Voice", "3D/FX", "Render", "Merge", "Pack"];
let step = 1;
let cfg = { tgt: "reel", dim: "2d", cameo: true, mode: "cartoon", fx: "HYBRID", grade: "cyber", dur: 45, lang: "ta", script_mode: "auto", cast_mode: "auto", tod: "auto" };
try { const s = JSON.parse(localStorage.getItem("yuna_cfg7") || "null"); if (s) cfg = Object.assign(cfg, s); } catch {}
function saveCfg(){ try { localStorage.setItem("yuna_cfg7", JSON.stringify(cfg)); } catch {} syncUi(); }
function renderChars(){
  document.getElementById('charScroll').innerHTML = CAST.map(c => {
    const active = !c.cameo || cfg.cameo;
    return '<div class="ccard '+(active?'on':'')+'" onclick="setCameo('+(c.cameo?'true':'cfg.cameo')+')">'+c.svg+'<div class="cname">'+c.name+'</div><div class="crole">'+c.role+'</div></div>';
  }).join('');
}
function countWords(){
  const w = document.getElementById('txt').value.trim().split(/\s+/).filter(Boolean).length;
  document.getElementById('wc').textContent = w + ' words (~' + Math.max(25, Math.min(90, Math.round(w * 0.45))) + 's)';
}
function syncUi(){
  renderChars();
  const mark = (id, val) => document.querySelectorAll('#' + id + ' [data-v]').forEach(x => x.classList.toggle('on', x.getAttribute('data-v') === String(val)));
  mark('castRow', cfg.cameo ? '1' : '0');
  mark('modeRow', cfg.mode);
  mark('tgtRow', cfg.tgt);
  mark('dimRow', cfg.dim);
  mark('gradeRow', cfg.grade);
  mark('durRow', cfg.dur); mark('langRow', cfg.lang); mark('scriptModeRow', cfg.script_mode); mark('castModeRow', cfg.cast_mode); mark('todRow', cfg.tod);
  document.getElementById('sumBox').innerHTML =
    '<div class="kv"><b>Cast &amp; Mode</b>' + (cfg.cast_mode === 'auto' ? 'Auto AI Cast' : 'KANNAN + YUNA') + (cfg.cameo ? ' + BUGGY' : '') + ' · ' + cfg.lang.toUpperCase() + ' · ' + cfg.script_mode.toUpperCase() + '</div>' +
    '<div class="kv"><b>Motion</b>' + cfg.mode.toUpperCase() + ' (' + cfg.dim.toUpperCase() + ')</div>' +
    '<div class="kv"><b>Format</b>' + cfg.tgt.toUpperCase() + ' · ' + cfg.dur + 's</div>' +
    '<div class="kv"><b>Color &amp; FX</b>' + cfg.grade.toUpperCase() + ' · HYBRID</div>';
}
function goStep(n){
  buzz();
  step = Math.max(1, Math.min(4, n));
  document.querySelectorAll('.page').forEach((el, i) => el.classList.toggle('on', i + 1 === step));
  document.querySelectorAll('#steps .sp').forEach((el, i) => {
    el.classList.toggle('on', i + 1 === step);
    el.classList.toggle('done', i + 1 < step);
  });
  document.getElementById('backBtn').style.display = step > 1 ? 'block' : 'none';
  document.getElementById('nextBtn').textContent = step === 1 ? 'Next: Script →' : step === 2 ? 'Next: Motion →' : step === 3 ? 'Next: Review →' : '🚀 Send & Render';
  syncUi();
}
function prevStep(){ goStep(step - 1); }
function nextStep(){
  if (step < 4) {
    if (step === 2 && !document.getElementById('txt').value.trim()) { notify('Script அல்லது Idea முதலில் உள்ளிடவும்!'); return; }
    goStep(step + 1);
  } else {
    startRender();
  }
}
function setCameo(c){ cfg.cameo = Boolean(c); buzz(); saveCfg(); }
function setMode(m){ cfg.mode = m; buzz(); saveCfg(); }
function setTgt(t){ cfg.tgt = t; buzz(); saveCfg(); }
function setDim(d){ cfg.dim = d; buzz(); saveCfg(); }
function setGrade(g){ cfg.grade = g; buzz(); saveCfg(); }
function setDur(d){ cfg.dur = d; buzz(); saveCfg(); }
function setLang(l){ cfg.lang = l; buzz(); saveCfg(); }
function setScriptMode(s){ cfg.script_mode = s; buzz(); saveCfg(); }
function setCastMode(m){ cfg.cast_mode = m; buzz(); saveCfg(); }
function setTod(t){ cfg.tod = t; buzz(); saveCfg(); }
function fill(s){ buzz(); document.getElementById('txt').value = s; countWords(); }
function surprise(){
  const list = [
    "Doctor vs Patient: சர்க்கரை பற்றிய பெரிய கட்டுக்கதை & உண்மை!",
    "Boss vs Fresher: AI காலத்தில் வேலை தப்பிக்க 3 முக்கிய Skills!",
    "UPI Payment நடுவுல நின்னா ஏன் ₹500 தானா திரும்ப வருது?",
    "Tea Stall-ல 2 நண்பர்கள்: Smartphone Battery 2x நீடிக்க 3 Tricks!"
  ];
  fill(list[Math.floor(Math.random() * list.length)]);
}
function stCls(s){
  s = String(s || "").toLowerCase();
  if (s === "completed" || s === "success" || s === "ready") return "ok";
  if (s === "in_progress" || s === "queued") return "run";
  if (s === "failure" || s === "cancelled") return "err";
  return "";
}
function renderTrack(desks){
  document.getElementById('track').innerHTML = LBLS.map((l, i) => {
    const st = (desks && desks[i] && desks[i].status) || "idle";
    return '<div class="step"><div class="sico ' + stCls(st) + '">' + SVGS[i] + '</div><div>' + l + '</div></div>';
  }).join('');
}
renderTrack([]); syncUi();
const es = new EventSource('/api/stream?pin=' + encodeURIComponent(PIN));
es.onmessage = (e) => {
  try {
    const d = JSON.parse(e.data);
    if (d.run_id) document.getElementById('runPill').textContent = 'RUN #' + d.run_id;
    if (d.desks) renderTrack(d.desks);
  } catch {}
};
async function startRender(){
  const topic = document.getElementById('txt').value.trim();
  const log = document.getElementById('log');
  const nb = document.getElementById('nextBtn');
  if (!topic) { goStep(2); return; }
  buzz();
  nb.disabled = true; nb.textContent = '⏳ Sending...';
  log.textContent = '> AI Director building scenes...';
  try {
    const r = await fetch('/api/miniapp/render?pin=' + encodeURIComponent(PIN), {
      method: 'POST', headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ topic, target: cfg.tgt, dim: cfg.dim, cameo: cfg.cameo, mode: cfg.mode, fx_mode: "HYBRID", grade: cfg.grade, reel_sec: cfg.dur, lang: cfg.lang, script_mode: cfg.script_mode, cast_mode: cfg.cast_mode, time_of_day: cfg.tod })
    });
    const d = await r.json();
    log.textContent = d.ok ? '> 🚀 Sent! Commit ' + d.sha + ' — Video will arrive in Telegram chat!' : '> ❌ ' + (d.error || 'Failed');
  } catch { log.textContent = '> ❌ Network error'; }
  nb.disabled = false; nb.textContent = '🚀 Send & Render';
}
</script></body></html>`;
}

function htmlPage() {
  return `<!doctype html>
<html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>YUNA Video Studio</title>
<style>
  body{margin:0;background:#070913;color:#F8FAFC;font-family:system-ui,sans-serif;padding:18px}
  .card{background:#111827;border:1px solid #1E293B;border-radius:16px;padding:18px;max-width:520px;margin:0 auto 16px}
  h1{font-size:20px;margin:0 0 6px;color:#38BDF8}
  .muted{color:#94A3B8;font-size:13px}
  .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
  button,a.btn{flex:1;min-width:130px;padding:12px 14px;border-radius:10px;border:0;font-weight:700;font-size:14px;cursor:pointer;text-align:center;text-decoration:none}
  .ok{background:#10B981;color:#052E16}
  .warn{background:#F59E0B;color:#1F1300}
  .pri{background:#38BDF8;color:#082F49}
  input{width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #334155;background:#0F172A;color:#fff;margin-top:10px}
  pre{background:#020617;padding:10px;border-radius:8px;font-size:12px;overflow:auto;color:#A5F3FC}
</style></head><body>
<div class="card">
  <h1>YUNA Video Studio</h1>
  <div class="muted">Cloud Render + Approve Gate (No Telegram, No D1)</div>
  <input id="pin" type="password" placeholder="Studio PIN (if set)">
  <div class="row">
    <button class="pri" onclick="loadStatus()">Refresh Status</button>
    <a id="dl" class="btn pri" href="#" style="display:none">Download Pack ZIP</a>
  </div>
  <div class="row">
    <button class="ok" onclick="act('/api/approve',{})">Approve &amp; Tag</button>
    <button class="warn" onclick="act('/api/revise',{chunk:'000'})">Revise 000</button>
    <button class="warn" onclick="act('/api/revise',{chunk:'001'})">Revise 001</button>
  </div>
  <pre id="out">Loading...</pre>
</div>
<script>
const out = document.getElementById('out');
const dl = document.getElementById('dl');
const hdr = () => ({'Content-Type':'application/json','X-Studio-Pin':document.getElementById('pin').value});
async function loadStatus(){
  out.textContent = 'Checking GitHub Actions...';
  const r = await fetch('/api/status', {headers: hdr()});
  const d = await r.json();
  out.textContent = JSON.stringify(d, null, 2);
  if(d.artifact_id){
    dl.style.display='block';
    dl.href='/api/artifact/' + d.artifact_id + '?pin=' + encodeURIComponent(document.getElementById('pin').value);
  }
}
async function act(url, body){
  out.textContent = 'Running...';
  const r = await fetch(url, {method:'POST', headers: hdr(), body: JSON.stringify(body)});
  out.textContent = JSON.stringify(await r.json(), null, 2);
}
loadStatus();
</script><script>if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js");</script></body></html>`;
}

async function gh(path, env, opts = {}) {
  return fetch(`https://api.github.com/repos/${OWNER}/${REPO}${path}`, {
    ...opts,
    headers: {
      "Authorization": `Bearer ${env.GITHUB_TOKEN}`,
      "Accept": "application/vnd.github+json",
      "User-Agent": "YUNA-Video-Studio",
      ...(opts.headers || {}),
    },
  });
}

function checkPin(req, url, env) {
  if (!env.STUDIO_PIN) return true;
  const p = req.headers.get("X-Studio-Pin") || url.searchParams.get("pin") || "";
  return p === env.STUDIO_PIN;
}

async function tgApi(env, method, body) {
  return fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/${method}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body)
  });
}

async function runDirectorAndCommit(env, topic) {
  const VOICES = ["ta-IN-ValluvarNeural","ta-IN-PallaviNeural","ta-SG-VenbaNeural","en-US-AndrewNeural","en-US-AvaNeural","en-IN-PrabhatNeural","en-IN-NeerjaNeural"];
  let cleanScript = topic;
  try {
    const optRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(7000),
      headers: { "Authorization": `Bearer ${env.GROQ_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ model: "llama-3.3-70b-versatile", temperature: 0.3, max_tokens: 600, messages: [
        { role: "system", content: "You are a Script Optimizer Agent. Convert ANY raw ChatGPT/Gemini article, notes, or topic into a crisp 90-second 2-or-3-character dialogue script (max 160 words, 6-10 short alternating lines). Strip markdown/URLs/hashtags. Keep the same language (Tamil or English). Format: SPEAKER: line." },
        { role: "user", content: topic }
      ] })
    });
    if (optRes.ok) { const od = await optRes.json(); const t = od.choices?.[0]?.message?.content?.trim(); if (t) cleanScript = t; }
  } catch (_) {}
  const sys = "You are YUNA Video Studio Director. Write Tamil dialogue in pure Tamil Unicode script (தமிழ்) with English tech words like AI/UPI/OTP (NEVER Romanized Tanglish). Return ONLY valid JSON with keys: timeline (fps=30, total_sec=90, reel_sec=30, mode in cartoon|cinema|ui_ux, scenes list of 3 scenes part 1..3 covering 0..total_sec with heading,accent), characters (ALWAYS 2 to 3 DISTINCT speakers with different type character|worm, body_color, dress_style hoodie|suit|casual, dress_color, expression, hat none|cap|crown|beanie, hat_color, mustache, hair_color, glasses none|round|shades), dialogue_pipe (6-10 alternating lines: 'SPEAKER|VOICE|PITCH|COLOR|SFX|TEXT', voices ONLY from: ta-IN-ValluvarNeural, ta-IN-PallaviNeural, ta-SG-VenbaNeural, en-US-AndrewNeural, en-US-AvaNeural, en-IN-PrabhatNeural, en-IN-NeerjaNeural).";
  let out = null, lastErr = "unknown";
  for (const model of ["openai/gpt-oss-120b", "llama-3.3-70b-versatile", "llama-3.1-8b-instant"]) {
    try {
      const gr = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: { "Authorization": `Bearer ${env.GROQ_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ model, response_format: { type: "json_object" }, temperature: 0.2, messages: [{ role: "system", content: sys }, { role: "user", content: `Optimized Script:\n${cleanScript}` }] })
      });
      if (!gr.ok) { lastErr = `${model}:${gr.status}`; continue; }
      const gd = await gr.json();
      let raw = (gd.choices?.[0]?.message?.content || "").trim().replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
      out = JSON.parse(raw);
      if (out && out.timeline) break;
    } catch (e) { lastErr = String(e); }
  }
  if (!out || !out.timeline) throw new Error("Groq director failed: " + lastErr);
  out.timeline.fx_mode = "HYBRID";
  out.timeline.fps = 30;
  out.timeline.chunk_sec = 60;
  out.timeline.use_manim = false;
  out.timeline.use_blender = false;
  const tsec = Math.min(300, Math.max(30, parseInt(out.timeline.total_sec || 90, 10) || 90));
  out.timeline.total_sec = tsec;
  out.timeline.reel_sec = Math.min(60, Math.max(12, parseInt(out.timeline.reel_sec || 20, 10) || 20));
  if (!Array.isArray(out.timeline.scenes) || !out.timeline.scenes.length) {
    const s = Math.floor(tsec / 3);
    out.timeline.scenes = [{ part: 1, start_sec: 0, end_sec: s, heading: "Part 1: Hook", accent: "#38BDF8" }, { part: 2, start_sec: s, end_sec: s * 2, heading: "Part 2: Core", accent: "#A855F7" }, { part: 3, start_sec: s * 2, end_sec: tsec, heading: "Part 3: Takeaway", accent: "#22C55E" }];
  } else {
    out.timeline.scenes[0].start_sec = 0;
    out.timeline.scenes[out.timeline.scenes.length - 1].end_sec = tsec;
  }
  if (Array.isArray(out.dialogue_pipe)) {
    const parsed = out.dialogue_pipe.map(r => String(r).split("|", 6).map(x => x.trim())).filter(p => p.length === 6 && p[5]).map(p => ({ speaker: p[0] || "YUNA", voice: VOICES.includes(p[1]) ? p[1] : "ta-IN-ValluvarNeural", pitch: Math.min(1.25, Math.max(0.75, parseFloat(p[2] || "1") || 1.0)), color: /^#[0-9A-Fa-f]{6}$/.test(p[3]) ? p[3] : "#38BDF8", sfx: p[4] || "none", text: p[5] }));
    if (parsed.length) out.dialogue = parsed;
  }
  if (!Array.isArray(out.dialogue) || !out.dialogue.length) {
    out.dialogue = [{ speaker: "KANNAN", voice: "ta-IN-ValluvarNeural", pitch: 1.0, color: "#38BDF8", sfx: "whoosh", text: cleanScript.slice(0, 140) }, { speaker: "YUNA", voice: "ta-IN-PallaviNeural", pitch: 1.05, color: "#A855F7", sfx: "none", text: "Let us explore this step by step!" }];
  } else {
    out.dialogue = out.dialogue.map(d => ({ speaker: String(d.speaker || "YUNA"), voice: VOICES.includes(d.voice) ? d.voice : "ta-IN-ValluvarNeural", pitch: Math.min(1.25, Math.max(0.75, parseFloat(d.pitch || 1) || 1.0)), color: /^#[0-9A-Fa-f]{6}$/.test(d.color || "") ? d.color : "#38BDF8", sfx: d.sfx || "none", text: String(d.text || "").slice(0, 300) }));
  }
  out.characters = (out.characters && typeof out.characters === "object") ? out.characters : {};
  const defaults = [
    { type: "character", body_color: "#38BDF8", dress_style: "suit", dress_color: "#0F172A", expression: "happy", hat: "none", hat_color: "#F59E0B", mustache: "none", hair_color: "#1E293B", glasses: "round" },
    { type: "character", body_color: "#A855F7", dress_style: "hoodie", dress_color: "#312E81", expression: "surprised", hat: "cap", hat_color: "#22C55E", mustache: "none", hair_color: "#0F172A", glasses: "none" }
  ];
  let di = 0;
  for (const d of out.dialogue) { if (!out.characters[d.speaker]) out.characters[d.speaker] = defaults[di++ % 2]; }
  if (Object.keys(out.characters).length < 2) out.characters["YUNA_COHOST"] = defaults[1];
  const ref = await (await gh("/git/ref/heads/main", env)).json();
  const baseSha = ref.object.sha;
  const baseCommit = await (await gh(`/git/commits/${baseSha}`, env)).json();
  const files = { "timeline.json": JSON.stringify(out.timeline, null, 2) + "\n", "characters.json": JSON.stringify(out.characters, null, 2) + "\n", "dialogue.json": JSON.stringify(out.dialogue, null, 2) + "\n", "shot_list.json": JSON.stringify(buildShotList(out.dialogue, out.shots, out.timeline), null, 2) + "\n" };
  const treeRes = await (await gh("/git/trees", env, { method: "POST", body: JSON.stringify({ base_tree: baseCommit.tree.sha, tree: Object.entries(files).map(([path, content]) => ({ path, mode: "100644", type: "blob", content })) }) })).json();
  const newCommit = await (await gh("/git/commits", env, { method: "POST", body: JSON.stringify({ message: `feat(director): ${topic.slice(0, 50).replace(/\s+/g, " ")}`, tree: treeRes.sha, parents: [baseSha] }) })).json();
  const patchRes = await gh("/git/refs/heads/main", env, { method: "PATCH", body: JSON.stringify({ sha: newCommit.sha }) });
  return { ok: patchRes.ok, status: patchRes.status, sha: (newCommit.sha || "").slice(0, 7) };
}


const escH = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function callAiPool(env, messages, wantJson = false) {
  const groqKeys = [env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].filter(Boolean);
  const models = wantJson ? ["llama-3.3-70b-versatile", "openai/gpt-oss-120b"] : ["llama-3.1-8b-instant", "llama-3.3-70b-versatile"];
  for (const key of groqKeys) {
    for (const model of models) {
      try {
        const payload = { model, temperature: 0.25, messages };
        if (wantJson) payload.response_format = { type: "json_object" };
        const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (r.ok) {
          const d = await r.json();
          const c = d?.choices?.[0]?.message?.content;
          if (c) return c;
        }
      } catch {}
    }
  }
  if (env.NVIDIA_API_KEY) {
    try {
      const r = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.NVIDIA_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "meta/llama-3.3-70b-instruct", temperature: 0.2, messages })
      });
      if (r.ok) {
        const d = await r.json();
        const c = d?.choices?.[0]?.message?.content;
        if (c) return c;
      }
    } catch {}
  }
  throw new Error("All AI pool keys exhausted");
}



async function sendJobStatusCard(env, cid, runId = null) {
  let run = null;
  if (runId) {
    run = await gh(`/actions/runs/${runId}`, env).then(r => r.json()).catch(() => null);
  } else {
    const d = await gh("/actions/runs?per_page=1", env).then(r => r.json()).catch(() => ({}));
    run = (d.workflow_runs || [])[0];
  }
  if (!run || !run.id) { await tgApi(env, "sendMessage", { chat_id: cid, text: "No runs found." }); return; }
  const jd = await gh(`/actions/runs/${run.id}/jobs`, env).then(r => r.json()).catch(() => ({}));
  const jobs = jd.jobs || [];
  const lines = jobs.map(j => {
    const ic = j.conclusion === "success" ? "✅" : j.conclusion === "failure" ? "❌" : j.conclusion === "skipped" ? "⏭️" : j.status === "in_progress" ? "🟡" : "⏸️";
    const sec = j.started_at ? Math.max(0, Math.round(((j.completed_at ? Date.parse(j.completed_at) : Date.now()) - Date.parse(j.started_at)) / 1000)) + "s" : "";
    const failStep = (j.steps || []).find(s => s.conclusion === "failure");
    return `${ic} <b>${escH(j.name)}</b> ${sec ? `(${sec})` : ""}${failStep ? ` → <i>${escH(failStep.name)}</i>` : ""}`;
  });
  const hasFail = jobs.some(j => j.conclusion === "failure");
  const kb = hasFail ? { inline_keyboard: [[{ text: "🔍 View Error Log", callback_data: `view_logs:${run.id}` }, { text: "🔁 Re-Run Failed", callback_data: `rerun_failed:${run.id}` }], [{ text: "🛡️ Retry SAFE Mode", callback_data: "retry_safe" }]] } : undefined;
  await tgApi(env, "sendMessage", {
    chat_id: cid,
    parse_mode: "HTML",
    text: `📊 <b>Run #${escH(run.id)}</b> — <code>${escH(run.conclusion || run.status)}</code>\n${lines.join("\n") || "Starting..."}`,
    ...(kb ? { reply_markup: kb } : {})
  });
}

async function sendFailLogCard(env, cid, runId = null) {
  let rid = runId;
  if (!rid) {
    const d = await gh("/actions/runs?per_page=3", env).then(r => r.json()).catch(() => ({}));
    const fr = (d.workflow_runs || []).find(r => r.conclusion === "failure") || (d.workflow_runs || [])[0];
    rid = fr?.id;
  }
  if (!rid) { await tgApi(env, "sendMessage", { chat_id: cid, text: "No failed run found." }); return; }
  const jd = await gh(`/actions/runs/${rid}/jobs`, env).then(r => r.json()).catch(() => ({}));
  const fj = (jd.jobs || []).find(j => j.conclusion === "failure");
  if (!fj) { await tgApi(env, "sendMessage", { chat_id: cid, text: `Run #${rid} has no failed jobs.` }); return; }
  const fstep = (fj.steps || []).find(s => s.conclusion === "failure")?.name || "unknown";
  const logRes = await gh(`/actions/jobs/${fj.id}/logs`, env, { redirect: "manual" }).catch(() => null);
  const loc = logRes?.headers?.get("location");
  const rawLog = loc ? await fetch(loc).then(r => r.text()).catch(() => "") : (logRes ? await logRes.text().catch(() => "") : "");
  const tail = rawLog.split(/\r?\n/).filter(Boolean).slice(-12).join("\n").slice(-1600);
  let tamilTip = "";
  try {
    tamilTip = await callAiPool(env, [{ role: "system", content: "Explain this CI error in 1 simple Tamil sentence (with English technical terms). No markdown." }, { role: "user", content: tail }], false);
  } catch {}
  await tgApi(env, "sendMessage", {
    chat_id: cid,
    parse_mode: "HTML",
    text: `🚨 <b>Failed:</b> <code>${escH(fj.name)}</code> → <b>${escH(fstep)}</b>\n${tamilTip ? `💡 <b>காரணம்:</b> ${escH(tamilTip)}\n\n` : ""}<code>${escH(tail || "Log unavailable")}</code>`,
    reply_markup: { inline_keyboard: [[{ text: "🔁 Re-Run Failed Only", callback_data: `rerun_failed:${rid}` }, { text: "🛡️ Retry SAFE Mode", callback_data: "retry_safe" }]] }
  });
}

async function loadCharBible(env) {
  try {
    const r = await gh("/contents/characters_db.json?ref=main", env);
    if (r.ok) {
      const d = await r.json();
      return JSON.parse(decodeURIComponent(escape(atob(String(d.content || "").replace(/\s/g, "")))));
    }
  } catch {}
  return {
    main: { name: "KANNAN", type: "character", body_color: "#38BDF8", dress_style: "suit", expression: "happy", hat: "none", mustache: "none", glasses: "round", voice: "ta-IN-ValluvarNeural" },
    sub: { name: "YUNA", type: "character", body_color: "#A855F7", dress_style: "hoodie", expression: "surprised", hat: "cap", mustache: "none", glasses: "none", voice: "ta-IN-PallaviNeural" },
    cameo: { name: "BUGGY", type: "worm", body_color: "#22C55E", dress_style: "none", expression: "happy", hat: "none", mustache: "none", glasses: "shades", voice: "ta-SG-VenbaNeural" },
    custom: {}
  };
}

function parseJsonSafe(raw) {
  const m = String(raw || "").match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch (_) { return null; }
}

async function callGeminiVisionDNA(env, b64Img, mimeType, cname, hint) {
  if (!env.GEMINI_API_KEY) return null;
  const sysPrompt = "You are a 3D Character Designer. Observe the photo carefully and return ONLY valid JSON with keys: name, style, appearance, outfit, default_voice, sdxl_prompt. Keep appearance & outfit detailed for consistent SDXL+IP-Adapter generation.";
  const usrPrompt = `Character name: ${cname}. Extra instructions: ${hint || "Match exact face, hair, skin tone, and outfit."}`;
  for (const gm of ["gemini-3.6-flash", "gemini-2.5-flash", "gemini-3.5-flash-lite"]) {
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${gm}:generateContent`, {
        method: "POST",
        signal: AbortSignal.timeout(20000),
        headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sysPrompt }] },
          contents: [{ role: "user", parts: [{ text: usrPrompt }, { inlineData: { mimeType: mimeType || "image/jpeg", data: b64Img } }] }],
          generationConfig: { temperature: 0.25, responseMimeType: "application/json" }
        })
      });
      if (!r.ok) continue;
      const d = await r.json();
      const parsed = parseJsonSafe(d?.candidates?.[0]?.content?.parts?.[0]?.text);
      if (parsed) return parsed;
    } catch (_) {}
  }
  return null;
}

async function generateCharPreviewBytes(env, promptText) {
  if (env.NVIDIA_API_KEY) {
    try {
      const r = await fetch("https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.1-schnell", {
        method: "POST",
        signal: AbortSignal.timeout(22000),
        headers: { "Authorization": `Bearer ${env.NVIDIA_API_KEY}`, "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ prompt: promptText, width: 768, height: 1024, steps: 4, seed: Math.floor(Math.random() * 999999) })
      });
      if (r.ok) {
        const d = await r.json();
        const b64 = d?.artifacts?.[0]?.base64 || d?.image;
        if (b64) {
          const bin = atob(b64);
          const out = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
          return out;
        }
      }
    } catch (_) {}
  }
  try {
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(promptText)}?width=768&height=1024&nologo=true&seed=${Math.floor(Math.random() * 99999)}`;
    const r = await fetch(url, { signal: AbortSignal.timeout(22000) });
    if (r.ok) return new Uint8Array(await r.arrayBuffer());
  } catch (_) {}
  return null;
}

function u8ToB64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(bin);
}

async function callGeminiFirst(env, messages, jsonMode = false) {
  if (env.GEMINI_API_KEY) {
    const sysMsg = messages.filter(m => m.role === "system").map(m => m.content).join("\n");
    const usrMsg = messages.filter(m => m.role !== "system").map(m => m.content).join("\n");
    for (const gm of ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.8-flash"]) {
      try {
        const body = {
          contents: [{ role: "user", parts: [{ text: usrMsg }] }],
          generationConfig: { temperature: 0.35, ...(jsonMode ? { responseMimeType: "application/json" } : {}) }
        };
        if (sysMsg) body.systemInstruction = { parts: [{ text: sysMsg }] };
        const gr = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${gm}:generateContent`, {
          method: "POST",
          signal: AbortSignal.timeout(18000),
          headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
          body: JSON.stringify(body)
        });
        if (!gr.ok) continue;
        const gd = await gr.json();
        const txt = gd?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (txt) return txt;
      } catch (_) {}
    }
  }
  return callAiPool(env, messages, jsonMode);
}

async function callGroqAgent(env, sys, usr) {
  for (const gk of [env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].filter(Boolean)) {
    try {
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${gk}`, "content-type": "application/json" },
        body: JSON.stringify({ model: "llama-3.3-70b-versatile", response_format: { type: "json_object" }, temperature: 0.25, messages: [{ role: "system", content: sys }, { role: "user", content: usr }] })
      });
      if (!r.ok) continue;
      const d = await r.json();
      const t = d?.choices?.[0]?.message?.content?.trim();
      if (t) return JSON.parse(t);
    } catch (_) {}
  }
  return null;
}

async function callNvidiaAgent(env, sys, usr) {
  if (!env.NVIDIA_API_KEY) return null;
  try {
    const r = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${env.NVIDIA_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ model: "meta/llama-3.3-70b-instruct", temperature: 0.25, max_tokens: 700, messages: [{ role: "system", content: sys + " Return ONLY valid JSON." }, { role: "user", content: usr }] })
    });
    if (!r.ok) return null;
    const d = await r.json();
    const raw = (d?.choices?.[0]?.message?.content || "").trim();
    const m = raw.match(/\{[\s\S]*\}/);
    return m ? JSON.parse(m[0]) : null;
  } catch (_) { return null; }
}

function matchTermsV31(text, asciiTerms = [], tamilRoots = []) {
  let hits = 0;
  if

 (asciiTerms.length) {
    const reAscii = new RegExp(`(?<![A-Za-z0-9-])(${asciiTerms.join("|")})(?![A-Za-z0-9-])`, "gi");
    hits += (text.match(reAscii) || []).length;
  }
  if (tamilRoots.length) {
    const reTa = new RegExp(`(?<![\\p{L}\\p{M}])(${tamilRoots.join("|")})`, "giu");
    hits += (text.match(reTa) || []).length;
  }
  return hits;
}
const BG_PRESETS_V31 = {
  cyber_desk:      { en: ["hack", "scam", "otp", "cyber", "malware", "phishing", "password", "vpn", "ai", "coding", "server"], ta: ["மோசடி", "சைபர்", "ஹேக்"], rim: { color: "#22D3EE", intensity: 0.80 } },
  bank_counter:    { en: ["bank", "upi", "loan", "emi", "rbi", "credit", "account", "tax", "gst", "pf"], ta: ["வங்கி", "கடன்", "பணம்"], rim: { color: "#FBBF24", intensity: 0.25 } },
  tech_lab:        { en: ["gpu", "chip", "robot", "drone", "battery", "ev", "hardware", "5g", "gadget"], ta: ["தொழில்நுட்பம்", "ரோபோ"], rim: { color: "#38BDF8", intensity: 0.70 } },
  modern_office:   { en: ["job", "salary", "hr", "interview", "startup", "company", "manager", "office"], ta: ["வேலை", "சம்பளம்", "அலுவலகம்"], rim: { color: "#FDE68A", intensity: 0.28 } },
  mobile_studio:   { en: ["youtube", "reel", "shorts", "podcast", "creator", "edit", "video", "subscriber"], ta: ["வீடியோ", "ஷார்ட்ஸ்", "யூடியூப்"], rim: { color: "#F472B6", intensity: 0.85 } },
  classroom_board: { en: ["exam", "neet", "tnpsc", "study", "college", "student", "marks"], ta: ["பரீட்சை", "படிப்பு", "மாணவர்"], rim: { color: "#FEF08A", intensity: 0.20 } },
  clinic_consult:  { en: ["doctor", "health", "bp", "sugar", "sleep", "diet", "hospital"], ta: ["மருத்துவர்", "உடல்நலம்", "மருத்துவமனை"], rim: { color: "#5EEAD4", intensity: 0.35 } },
  street_market:   { en: ["price", "gold", "petrol", "market", "shop", "business"], ta: ["கடை", "விலை", "விற்பனை", "தங்கம்"], rim: { color: "#FB923C", intensity: 0.42 } },
};
const EMOTION_RULES_V31 = [
  { emotion: "surprised", en: ["shock", "unbelievable", "wait", "what"], ta: ["அடடா", "என்னது", "அதிர்ச்சி"], punct: /(\?\!|\!\!)/ },
  { emotion: "angry", en: ["scam", "fraud", "never", "warning", "stop", "danger", "fake", "hack"], ta: ["ஏமாற்றம்", "ஆபத்து", "வேண்டாம்", "மோசடி"] },
  { emotion: "thinking", en: ["why", "how", "secret", "reason"], ta: ["எப்படி", "ஏன்", "தெரியுமா", "யோசி"], punct: /\?$/ },
  { emotion: "happy", en: ["free", "win", "awesome", "profit", "save", "easy", "super"], ta: ["இலவசம்", "சூப்பர்", "லாபம்", "நல்லது"] },
];
const HAND_POSE_RULES_V31 = [
  { pose: "namaste", en: ["vanakkam", "namaste", "welcome"], ta: ["வணக்கம்", "நன்றி"] },
  { pose: "point", en: ["look", "step", "first", "check", "warning"], ta: ["பாருங்க", "முக்கியம்", "கவனிங்க"] },
  { pose: "fist", en: ["stop", "never", "scam", "fight", "hack"], ta: ["வேண்டாம்", "தப்பு", "ஆபத்து", "மோசடி"] },
  { pose: "thumbs_up", en: ["super", "free", "best", "profit", "awesome"], ta: ["சூப்பர்", "இலவசம்", "நல்லது"] },
];
function routeSceneBackgroundV31(lines) {
  const fullText = (lines || []).map(l => l.text || "").join(" ");
  let best = { niche: "modern_office", score: 0 };
  for (const [niche, cfg] of Object.entries(BG_PRESETS_V31)) {
    const score = matchTermsV31(fullText, cfg.en, cfg.ta);
    if (score > best.score) best = { niche, score };
  }
  return { bg_niche: best.niche, neon_rim: BG_PRESETS_V31[best.niche].rim };
}
function enrichDialogueV31(lines, castCount) {
  let prevEmotion = "neutral";
  return lines.map((line, idx) => {
    const text = String(line.text || "").trim();
    let emotion = "neutral", explicitTrigger = false;
    for (const r of EMOTION_RULES_V31) {
      if ((r.punct && r.punct.test(text)) || matchTermsV31(text, r.en, r.ta) > 0) { emotion = r.emotion; explicitTrigger = true; break; }
    }
    if (!explicitTrigger && text.length < 36 && prevEmotion !== "neutral") emotion = prevEmotion;
    else if (emotion === "neutral" && text.endsWith("!")) emotion = "happy";
    prevEmotion = emotion;
    let hand_pose = "open_palm";
    for (const r of HAND_POSE_RULES_V31) { if (matchTermsV31(text, r.en, r.ta) > 0) { hand_pose = r.pose; break; } }
    let pair_action = line.pair_action || "none";
    if (castCount >= 2 && pair_action === "none") {
      if (matchTermsV31(text, ["deal", "high five", "win"], ["ஜெயிச்சாச்சு"]) > 0) { pair_action = "pair_high_five"; hand_pose = "open_palm"; }
      else if (matchTermsV31(text, ["welcome", "agree", "partner"], ["வணக்கம்", "நன்றி"]) > 0) { pair_action = "pair_handshake"; hand_pose = "handshake"; }
      else if (matchTermsV31(text, ["no way", "wrong", "wait a minute"], ["இல்லையே", "தப்பு", "பொய்"]) > 0) { pair_action = "pair_argue_face_to_face"; hand_pose = "point"; }
    }
    const camera_shot = idx === 0 ? "medium_punch" : emotion === "surprised" ? "closeup_snap" : "wide_two_shot";
    return { ...line, emotion: line.emotion || emotion, hand_pose: line.hand_pose || hand_pose, pair_action, camera_shot };
  });
}

async function runDirectorAndCommitV2(env, rawText, target = "both", useCameo = false, opts = {}) {
  const bible = await loadCharBible(env);
  let custom3dChars = [];
  try {
    const cmR = await gh("/contents/src/rig/chars_manifest.json?ref=main", env);
    if (cmR.ok) {
      const cmD = await cmR.json();
      const cmObj = JSON.parse(atob(String(cmD.content || "").replace(/\s+/g, "")));
      custom3dChars = Object.keys(cmObj || {}).map(k => k.toUpperCase());
    }
  } catch (_) {}
  let scriptText = String(rawText || "").trim();
  const hasSpeakerLines = /(?:^|\n)\s*[A-Za-z0-9_ ]{2,18}\s*:/.test(scriptText);
  if (scriptText.length > 2500 && !hasSpeakerLines && opts.script_mode !== "exact") {
    scriptText = await callAiPool(env, [
      { role: "system", content: "Condense this content into 3-5 punchy spoken scenes (max 200 words total) for 2-3 characters (ARUN, MAYA, BUGGY) in the same language (Tamil/English). Output plain dialogue lines." },
      { role: "user", content: scriptText.slice(0, 12000) }
    ], false);
  }
  let memeNames = [];
  try {
    const dbM = await gh("/contents/memes_db.json?ref=main", env).then(x => x.json());
    memeNames = dbM.content ? JSON.parse(atob(dbM.content.replace(/\s+/g, ""))) : [];
  } catch (_) {}
  const isHindi = opts.lang === "hi" || /[\u0900-\u097F]/.test(scriptText) || /\bhindi\b/i.test(scriptText);
  const isEngOnly = opts.lang === "en" || /\bin english\b/i.test(scriptText);
  const isExactScript = opts.script_mode === "exact" || (opts.script_mode !== "expand" && (hasSpeakerLines || scriptText.length >= 260));
  const langRule = isHindi
    ? "Write natural conversational Hindi (Devanagari script) with spaced English tech nouns."
    : isEngOnly
    ? "Write crisp, punchy conversational English."
    : "Write natural spoken Tamil (தமிழ் எழுத்துக்கள்) mixed ONLY with spaced English tech nouns (UPI, API, Server). Keep grammar clean for Instagram Auto-Translate.";
  if (!isExactScript) {
    const writerSys = `THINK LIKE AN OSCAR-CALIBER SHORT-FILM DIRECTOR & VIRAL REELS ARCHITECT. ${langRule}
Even if the user gives a tiny 2-word input (e.g. "UPI scam", "Tea shop AI"), AUTOMATICALLY EXPAND IT into a vivid, cinematic 3-to-4-beat micro-film.

ACTIVATION DIRECTIVES:
1. DYNAMIC CASTING: Cast 2-3 context-authentic characters fitting the story (e.g. DOCTOR & PATIENT, BOSS & JUNIOR, TEA_MASTER & STUDENT, INTERVIEWER & CANDIDATE, or ${bible.main.name} & ${bible.sub.name})${useCameo && bible.cameo ? ` + ${bible.cameo.name} (Jetpack AI Robot)` : ""}. Give each character distinct personality, rhythm, and contrasting emotion.
2. CINEMATIC SCENE SPLITTING: Split into 3 escalating beats (0-4s Shock Hook -> 4-24s Conflict + Visual Analogy -> 24-38s Aha! Twist + Loop Payoff). ZERO greetings ("Hi friends") or "Subscribe" endings.
3. KINETIC WORD TRIGGERS: Put 1-2 short ALL-CAPS English keywords or "!" / "?" per line where our Remotion camera should trigger Zoom Punch & Screen Shake.
4. TIMING DISCIPLINE: 8-9 strictly alternating lines, TOTAL MAX 75 WORDS for 35-42s so nothing clips.
Output ONLY plain dialogue lines as SPEAKER: line.`;
    const draft = await callGeminiFirst(env, [{ role: "system", content: writerSys }, { role: "user", content: `Expand into a cinematic multi-character Reel script: ${scriptText}` }], false);
    if (draft && draft.length > 30) scriptText = draft;
  }
  const exactRule = isExactScript ? "CRITICAL EXACT-SCRIPT RULE: User supplied a finished script. DO NOT rewrite, paraphrase, shorten, or translate their spoken lines—keep their EXACT speaker names and EXACT spoken text verbatim, and ONLY attach visual direction (pose, prop, setting, time_of_day, metaphor, topics, metaphor_items, sfx)." : "";
  const sys = `You are the Master Screenplay & Technical Director for YUNA Cloud Video Studio (Remotion 4.0.250 + Edge-TTS + 5-Band Safe Grid). ${exactRule}
${langRule}

OUR ENGINE CAPABILITIES (USE THESE FULLY):
- 3D Pixar Characters (prefer when fitting!): ${custom3dChars.join(", ") || "ARJUN"}
1. Cast: ${bible.main.name} (${bible.main.role || "Host"}: ${bible.main.personality || "Curious"}), ${bible.sub.name} (${bible.sub.role || "Co-Host"}: ${bible.sub.personality || "Witty"})${useCameo && bible.cameo ? `, ${bible.cameo.name} (Floating Jetpack AI Robot with glowing cyan visor & megaphone)` : ""}.
2. Environments & 2.5D Parallax:
   - setting: "village_street" | "tea_shop" | "house_room"
   - time_of_day: "morning" (sunbeams+birds) | "sunset" (string lights+lit windows) | "night" (stars+fireflies)
   - location: Short top-left pill matching topic (e.g., "YUNA STUDIO", "TEA STALL", "TECH HUB")
3. Character Choreography (Rig v6):
   - pose: "listen_ear" (hand to ear + animated sound waves) | "wave" | "arms_up" | "hand_on_hip" | "point_up"
   - prop: "camera" (DSLR on neck) | "headband" (red focus band) | "none"
   - char_pos: "around" | "left" | "right"
   - NOTE: Words ending with "!", "?" or ALL-CAPS trigger automatic Camera Punch/Shake!
4. 5 Visual Metaphor Widgets (populate topics[] & metaphor_items[] with real topic data!):
   - "card_rain": Falling concept cards (Hook)
   - "neon_topics": Up to 5 glowing badges from topics[]
   - "bus_balancer": Moving "YUNA EXPRESS" bus + 3 lane badges from metaphor_items[]
   - "hotel_menu": "YUNA STUDIO BRIEF" checklist from metaphor_items[]
   - "payment_stamp": 2-step summary + "VERIFIED ✓" stamp from metaphor_items[]
5. 3-Beat Viral Arc:
   - Scene 1 (morning, 0-12s): Hook Question/Myth (pose: "listen_ear", metaphor: "neon_topics"|"bus_balancer")
   - Scene 2 (sunset, 12-28s): Fast Debate + Concrete Metaphor (pose: "wave", metaphor: "hotel_menu"|"neon_topics")
   - Scene 3 (night, 28-40s): Twist + Loop Punchline (pose: "arms_up", prop: "headband", metaphor: "payment_stamp") — NO boring "Subscribe" ending.

Return ONLY valid JSON:
- timeline: { fps: 30, total_sec: "auto", reel_sec: 40, mode: "cartoon"|"cinema"|"ui_ux"|"split_pip", grade: "none"|"cyber"|"warm"|"noir", fx_mode: "HYBRID", render_target: "${target}", use_manim: false, use_blender: false, scenes: [{ part: 1, start_sec: 0, end_sec: 14, setting: "village_street", time_of_day: "morning", location: "YUNA STUDIO", pose: "listen_ear", prop: "camera", char_pos: "around", metaphor: "card_rain", topics: ["K1","K2","K3"], metaphor_items: ["Item 1","Item 2","Item 3"], heading: "...", accent: "#38BDF8", bgTop: "#0F172A" }] }
- characters: dict of 2-3 speakers with distinct voices.
- dialogue: ${isExactScript ? "ALL lines from the user exact script verbatim (DO NOT drop or rewrite)" : "8-10 strictly alternating punchy lines (TOTAL MAX 75 WORDS for Reel)"}, each { speaker, text, sfx: ""|"pop"|"whoosh"|"click"|"ding"|"boing"${memeNames.length ? `, meme: ""|${memeNames.map(m => `"${m}"`).join("|")}` : ""} }.`;
  const usrSlice = scriptText.slice(0, 8000);
  const a2Sys = 'You are Agent 2 (Visual & 3D Asset Director). Return ONLY JSON: { scenes_visual: [{ part: 1, gpu_prompt: "Pixar 3D environment no people no text...", metaphor: "card_rain|neon_topics|bus_balancer|hotel_menu|payment_stamp", metaphor_items: ["Item 1","Item 2","Item 3"] }] }.';
  const a3Sys = 'You are Agent 3 (Audio & Packaging Director). Return ONLY JSON: { title: "Catchy Title", hashtags: ["#TamilTech","#Shorts"], sfx_mood: "tech|comedy|dramatic" }.';
    const exact_script = /^(\/exact|EXACT:)/i.test(String(usrSlice || "").trim());
  const sysEff = exact_script ? sys + "\nCRITICAL EXACT_SCRIPT MODE: Preserve user dialogue lines verbatim word-for-word without rewriting; only assign speakers, timings, and visual fx." : sys;
  const [p1Res, p2Res, p3Res] = await Promise.allSettled([
    callGeminiFirst(env, [{ role: "system", content: sysEff }, { role: "user", content: usrSlice }], true),
    callGroqAgent(env, a2Sys, usrSlice.slice(0, 2000)),
    callNvidiaAgent(env, a3Sys, usrSlice.slice(0, 1500))
  ]);
  const rawJson = (p1Res.status === "fulfilled" && p1Res.value) ? p1Res.value : await callAiPool(env, [{ role: "system", content: sys }, { role: "user", content: usrSlice }], true);
  const a2Vis = (p2Res.status === "fulfilled" && p2Res.value) ? (p2Res.value.scenes_visual || []) : [];
  const a3Pkg = (p3Res.status === "fulfilled" && p3Res.value) ? p3Res.value : {};
  let parsed = safeParseAiJson(rawJson);
  if (!parsed) { const fbRaw = await callAiPool(env, [{ role: "system", content: sysEff }, { role: "user", content: usrSlice }], true).catch(() => ""); parsed = safeParseAiJson(fbRaw); }
  if (!parsed) throw new Error("AI_JSON_PARSE_FAILED");
  const tl = parsed.timeline || {};
  if (a3Pkg.title && !tl.title) tl.title = String(a3Pkg.title).slice(0, 90);
  if (Array.isArray(a3Pkg.hashtags) && a3Pkg.hashtags.length) tl.hashtags = a3Pkg.hashtags.slice(0, 6);
  if (Array.isArray(tl.scenes) && a2Vis.length) {
    tl.scenes = tl.scenes.map((sc, idx) => ({ ...sc, gpu_prompt: sc.gpu_prompt || a2Vis[idx]?.gpu_prompt || "" }));
  }
  tl.fps = 30;
  tl.total_sec = "auto";
  tl.fx_mode = "HYBRID";
  tl.render_target = ["reel", "yt", "both"].includes(target) ? target : "both";
  tl.use_manim = false;
  tl.use_blender = false;
  if (opts.mode && ["cinema", "cartoon", "ui_ux", "split_pip", "stickman"].includes(opts.mode)) tl.mode = opts.mode;
  if (!["cinema", "cartoon", "ui_ux", "split_pip", "stickman"].includes(tl.mode)) tl.mode = "cartoon";
  if (opts.grade && ["none", "cyber", "warm", "noir"].includes(opts.grade)) tl.grade = opts.grade;
  if (opts.reel_sec) tl.reel_sec = Math.min(90, Math.max(20, Number(opts.reel_sec) || 45));
  if (opts.fx_mode && ["SAFE", "HYBRID", "PRO"].includes(opts.fx_mode)) tl.fx_mode = opts.fx_mode;
  if (opts.dim === "manim" || opts.dim === "5d") tl.use_manim = true;
  if (opts.dim === "blender" || opts.dim === "5d") tl.use_blender = true;
  if (opts.tg_msg_id) tl.tg_msg_id = String(opts.tg_msg_id);
  if (!["none", "cyber", "warm", "noir"].includes(tl.grade)) tl.grade = "cyber";
  if (!["upbeat", "tech", "suspense", "default"].includes(tl.bgm)) tl.bgm = (opts.dim === "manim" || opts.dim === "5d" || opts.mode === "ui_ux") ? "tech" : "upbeat";
  tl.hook_text = String(tl.hook_text || tl.title || "").slice(0, 72);
  tl.counters = Array.isArray(tl.counters) ? tl.counters : [];
  if (!Array.isArray(tl.scenes) || !tl.scenes.length) tl.scenes = [{ part: 1, heading: "YUNA Studio", accent: "#38BDF8", bgTop: "#0F172A" }];
  tl.scenes = tl.scenes.map((s, i) => { const rawSt = Number(s.start_sec); const st = Number.isFinite(rawSt) ? rawSt : i * 15; const rawEn = Number(s.end_sec); const en = (Number.isFinite(rawEn) && rawEn > st) ? rawEn : st + 15; const _acts = ["talk_casual_gesture", "explain_point_board", "happy_fist_pump", "shock_jaw_drop_pop", "confused_head_scratch", "wave_hello_energetic"]; const _mets = ["neon_topics", "bus_balancer", "hotel_menu", "payment_stamp"]; return { ...s, part: s.part || i + 1, action: String(s.action || _acts[i % _acts.length]), metaphor: (!s.metaphor || s.metaphor === "card_rain") ? _mets[i % _mets.length] : s.metaphor, media_name: s.media_name || s.setting || "village_street", start_sec: st, end_sec: en, time_of_day: (opts.time_of_day && opts.time_of_day !== "auto") ? opts.time_of_day : (s.time_of_day || (i === 0 ? "morning" : i === 1 ? "sunset" : "night")) }; });
  const parsedChars = (parsed.characters && typeof parsed.characters === "object") ? parsed.characters : {};
  const chars = {};
  const pKeys = Object.keys(parsedChars).slice(0, useCameo ? 2 : 3);
  if (opts.cast_mode !== "fixed" && pKeys.length >= 2) {
    for (const k of pKeys) {
      const c = parsedChars[k] || {};
      chars[k.toUpperCase().slice(0, 14)] = {
        type: ["character", "worm", "robot"].includes(c.type) ? c.type : "character",
        body_color: /^#[0-9A-Fa-f]{6}$/.test(c.body_color || "") ? c.body_color : "#D99B66",
        dress_style: ["suit", "hoodie", "casual", "none"].includes(c.dress_style) ? c.dress_style : "casual",
        dress_color: /^#[0-9A-Fa-f]{6}$/.test(c.dress_color || "") ? c.dress_color : "#0284C7",
        expression: ["happy", "angry", "surprised", "neutral"].includes(c.expression) ? c.expression : "happy",
        hat: ["none", "cap", "crown", "beanie"].includes(c.hat) ? c.hat : "none",
        mustache: ["none", "handlebar", "thick", "pencil"].includes(c.mustache) ? c.mustache : "none",
        glasses: ["none", "round", "shades"].includes(c.glasses) ? c.glasses : "none",
        voice: c.voice || "ta-IN-ValluvarNeural"
      };
    }
    if (useCameo && bible.cameo && Object.keys(chars).length < 3) chars[bible.cameo.name || "BUGGY"] = bible.cameo;
  } else {
    chars[bible.main.name || "KANNAN"] = bible.main;
    chars[bible.sub.name || "YUNA"] = bible.sub;
    if (useCameo && bible.cameo) chars[bible.cameo.name || "BUGGY"] = bible.cameo;
  }
  const dlgStr = (JSON.stringify(parsed.dialogue || []) + " " + scriptText).toUpperCase();
  const mentioned3d = custom3dChars.filter(c => dlgStr.includes(c));
  for (const [ci, c3d] of mentioned3d.entries()) {
    if (!chars[c3d]) {
      if (ci === 0 && chars["KANNAN"] && !/\bKANNAN\b/i.test(topic)) {
        delete chars["KANNAN"];
        dlg.forEach(d => { if (String(d.speaker || "").toUpperCase() === "KANNAN") d.speaker = c3d; });
      }
      if (ci === 1 && chars["YUNA"] && !dlgStr.includes("YUNA")) delete chars["YUNA"];
      chars[c3d] = { type: "character", body_color: ci % 2 === 0 ? "#38BDF8" : "#A855F7", dress_style: "casual", dress_color: ci % 2 === 0 ? "#0284C7" : "#BE123C", expression: "happy", hat: "none", mustache: "none", glasses: "none", voice: ci % 2 === 0 ? "ta-IN-ValluvarNeural" : "ta-IN-PallaviNeural" };
    }
  }
  const dlgRaw = Array.isArray(parsed.dialogue) && parsed.dialogue.length ? parsed.dialogue : [{ speaker: Object.keys(chars)[0], text: scriptText.slice(0, 140), sfx: "pop" }];
  const castKeys = Object.keys(chars);
  const vDefaults = isHindi
    ? ["hi-IN-MadhurNeural", "hi-IN-SwaraNeural", "en-IN-PrabhatNeural"]
    : isEngOnly
    ? ["en-IN-PrabhatNeural", "en-IN-NeerjaNeural", "en-US-AndrewNeural"]
    : ["ta-IN-ValluvarNeural", "ta-IN-PallaviNeural", "ta-SG-VenbaNeural"];
  const exactParsed = (isExactScript && hasSpeakerLines) ? scriptText.split(/\r?\n/).map(l => l.match(/^\s*([A-Za-z0-9_ ]{2,18})\s*:\s*(.+)$/)).filter(Boolean).map(m => ({ speaker: m[1].trim().toUpperCase().slice(0, 14), text: m[2].trim() })) : [];
  const srcDlg = exactParsed.length >= 2 ? exactParsed.map((ep, i) => ({ ...(dlgRaw[i] || {}), speaker: ep.speaker, text: ep.text })) : dlgRaw;
  const dlg = srcDlg.slice(0, isExactScript ? 24 : 10).map((d, i) => {
    const sp = castKeys.includes(d.speaker) ? d.speaker : castKeys[i % castKeys.length];
    const spIdx = Math.max(0, castKeys.indexOf(sp));
    return {
      ...d,
      speaker: sp,
      voice: (() => { const VALID_V = ["ta-IN-ValluvarNeural","ta-IN-PallaviNeural","ta-SG-VenbaNeural","en-US-AndrewNeural","en-US-AvaNeural","en-IN-PrabhatNeural","en-IN-NeerjaNeural","hi-IN-MadhurNeural","hi-IN-SwaraNeural"]; const cv = chars[sp]?.voice; return (!isHindi && !isEngOnly && VALID_V.includes(cv)) ? cv : vDefaults[spIdx % vDefaults.length]; })(),
      pitch: spIdx === 0 ? 0.96 : spIdx === 1 ? 1.06 : 1.14,
      sfx: ["", "pop", "whoosh", "click", "ding", "boing"].includes(d.sfx) ? d.sfx : "pop",
      meme: d.meme ? String(d.meme).replace(/[^a-z0-9_-]/gi, "_").toLowerCase() : ""
    };
  });
  const dlgV31 = enrichDialogueV31(dlg, castKeys.length);
  dlg.splice(0, dlg.length, ...dlgV31);
  const _bgRoute = routeSceneBackgroundV31(dlg);
  if (!tl.bg_niche) tl.bg_niche = _bgRoute.bg_niche;
  if (!tl.neon_rim) tl.neon_rim = _bgRoute.neon_rim;
  const totalWords = dlg.map(d => String(d.text || "").trim().split(/\s+/).length).reduce((a, b) => a + b, 0);
  const autoReelSec = Math.min(85, Math.max(12, Math.ceil(totalWords / 1.85) + 4));
  tl.reel_sec = autoReelSec;
  if (tl.scenes.length) {
    const prevEnd = Number(tl.scenes[tl.scenes.length - 1].end_sec) || tl.reel_sec;
    const ratio = tl.reel_sec / Math.max(1, prevEnd);
    tl.scenes = tl.scenes.map((sc, idx) => ({
      ...sc,
      start_sec: idx === 0 ? 0 : Math.round((Number(sc.start_sec) || 0) * ratio),
      end_sec: idx === tl.scenes.length - 1 ? tl.reel_sec : Math.max(1, Math.round((Number(sc.end_sec) || 0) * ratio))
    }));
  }

  const shotsObj = buildShotList(dlg, null, tl);
  const actionCount = shotsObj.shots.filter(x => x.motion_type === "i2v_action").length;
  tl.render_lane = opts.render_lane || (actionCount > 0 ? "kaggle_heavy" : "github_fast");
  tl.flow_stats = { total_shots: shotsObj.shots.length, action_shots: actionCount, talking_shots: shotsObj.shots.filter(x => x.motion_type === "talking_closeup").length };
  let upRes = { ok: false }, ncData = {};
  for (let attempt = 0; attempt < 3; attempt++) {
    const refRes = await gh("/git/ref/heads/main", env);
    const refData = await refRes.json();
    const baseSha = refData?.object?.sha;
    if (!baseSha) throw new Error("Missing main ref");
    const commitRes = await gh(`/git/commits/${baseSha}`, env);
    const baseTree = (await commitRes.json())?.tree?.sha;
    const treeRes = await gh("/git/trees", env, {
      method: "POST",
      body: JSON.stringify({
        base_tree: baseTree,
        tree: [
          { path: "timeline.json", mode: "100644", type: "blob", content: JSON.stringify(tl, null, 2) },
          { path: "characters.json", mode: "100644", type: "blob", content: JSON.stringify(chars, null, 2) },
          { path: "dialogue.json", mode: "100644", type: "blob", content: JSON.stringify(dlg, null, 2) },
          { path: "shot_list.json", mode: "100644", type: "blob", content: JSON.stringify(shotsObj, null, 2) }
        ]
      })
    });
    const treeData = await treeRes.json();
    const ncRes = await gh("/git/commits", env, {
      method: "POST",
      body: JSON.stringify({ message: `feat(director): [${target}] [${tl.mode}]`, tree: treeData.sha, parents: [baseSha] })
    });
    ncData = await ncRes.json();
    upRes = await gh("/git/refs/heads/main", env, { method: "PATCH", body: JSON.stringify({ sha: ncData.sha }) });
    if (upRes.ok) break;
    await new Promise(r => setTimeout(r, 400));
  }
  return { ok: upRes.ok, sha: String(ncData.sha || "").slice(0, 7), mode: tl.mode, grade: tl.grade, lines: dlg.length, target, render_lane: tl.render_lane, action_shots: tl.flow_stats?.action_shots || 0 };
}

function classifyShotFlowV2(text, action, tool, mode) {
  const hay = `${text || ""} ${action || ""}`.toLowerCase();
  const isAction = /\b(jog|jogging|run|running|walk|walking|cook|cooking|drive|driving|ride|riding|gym|office|road|street|beach|kitchen|cafe|park|rain)\b/i.test(hay) || /(நட|ஓடு|சமை|ஆபீஸ்|ரோடு|தெரு|கார்|பைக்|பீச்|மழை)/.test(hay);
  let envTag = "studio";
  if (/\b(office|desk|laptop)\b|ஆபீஸ்/.test(hay)) envTag = "office";
  else if (/\b(jog|run|walk|road|street|park|ride|drive)\b|நட|ஓடு|ரோடு|தெரு/.test(hay)) envTag = "road_outdoor";
  else if (/\b(cook|kitchen)\b|சமை/.test(hay)) envTag = "kitchen";
  else if (/\b(cafe|coffee|tea)\b|டீ|காபி/.test(hay)) envTag = "cafe";
  else if (/\b(beach)\b|பீச்/.test(hay)) envTag = "beach";
  else if (/\b(home|house|room)\b|வீடு/.test(hay)) envTag = "home_indoor";
  const motionType = isAction ? "i2v_action" : (tool === "manim" || mode === "ui_ux" ? "remotion_2d" : "talking_closeup");
  return { motionType, envTag };
}

function buildShotList(dlgArr, rawShots, tl = null) {
  const TOOLS = new Set(["remotion", "manim", "blender"]);
  const LOCS = new Set(["village_street", "tea_shop", "house_room"]);
  const TODS = new Set(["morning", "sunset", "night"]);
  const POSES = new Set(["idle", "hand_on_hip", "listen_ear", "wave", "arms_up", "point_up"]);
  const PROPS = new Set(["none", "camera", "headband", "mic"]);
  const EXPRS = new Set(["happy", "angry", "surprised", "neutral"]);
  const SFXS = new Set(["", "pop", "whoosh", "click", "ding", "boing"]);
  const normLook = (v) => {
    if (typeof v === "number" && Number.isFinite(v)) return Math.max(-1, Math.min(1, v));
    const s = String(v || "").trim().toLowerCase();
    if (s === "left") return -1;
    if (s === "right") return 1;
    const n = Number(s);
    return Number.isFinite(n) ? Math.max(-1, Math.min(1, n)) : 0;
  };
  const src = Array.isArray(rawShots) && rawShots.length ? rawShots : (Array.isArray(dlgArr) ? dlgArr : []);
  const shots = src.map((item, i) => {
    const d = (Array.isArray(dlgArr) && dlgArr[i]) ? dlgArr[i] : {};
    const s = (item && typeof item === "object") ? item : {};
    let defTool = "remotion";
    if (tl?.use_manim && i >= 2 && i <= 3) defTool = "manim";
    else if (tl?.use_blender && i >= 4 && i <= 5) defTool = "blender";
    const tool = String(s.tool || defTool).toLowerCase();
    const loc = String(s.location || (i % 3 === 0 ? "village_street" : i % 3 === 1 ? "tea_shop" : "house_room"));
    const tod = String(s.time_of_day || (i === 0 ? "morning" : i === 1 ? "sunset" : "night"));
    const sfx = String(s.sfx || d.sfx || "");
    const spk = String(s.line?.speaker || d.speaker || "KANNAN");
    const ACT_CYCLE = ["talk_casual_gesture", "explain_point_board", "happy_fist_pump", "shock_jaw_drop_pop", "confused_head_scratch", "wave_hello_energetic"];
    const castIn = Array.isArray(s.cast) && s.cast.length ? s.cast : [{ name: spk, pose: "hand_on_hip", action: String(s.action || ACT_CYCLE[i % ACT_CYCLE.length]), expression: "happy", lookDir: i % 2 === 0 ? 1 : -1, prop: "mic" }];
    const cast = castIn.map((c) => ({
      name: String(c?.name || spk),
      pose: POSES.has(c?.pose) ? c.pose : "hand_on_hip",
      expression: EXPRS.has(c?.expression) ? c.expression : "happy",
      lookDir: normLook(c?.lookDir ?? 0),
      prop: PROPS.has(c?.prop) ? c.prop : "none"
    }));
    return {
      id: String(i).padStart(3, "0"),
      duration_s: Math.max(2, Math.min(20, Number(s.duration_s) || 5)),
      tool: TOOLS.has(tool) ? tool : "remotion",
      fallback: "preset",
      location: LOCS.has(loc) ? loc : "house_room",
      time_of_day: TODS.has(tod) ? tod : "morning",
      camera: (s.camera && typeof s.camera === "object") ? s.camera : { move: "punch_in", focus: spk },
      cast,
      line: {
        speaker: spk,
        text: String(s.line?.text || d.text || ""),
        voice: String(s.line?.voice || d.voice || "ta-IN-ValluvarNeural")
      },
      widget: String(s.widget || "NeonTopicRow"),
      sfx: SFXS.has(sfx) ? sfx : "",
      notes: String(s.notes || ""),
      motion_type: classifyShotFlowV2(s.line?.text || d.text, s.action || d.action, tool, tl?.mode).motionType,
      env_tag: classifyShotFlowV2(s.line?.text || d.text, s.action || d.action, tool, tl?.mode).envTag,
      scene_prompt: `3D Pixar style, ${spk}, ${classifyShotFlowV2(s.line?.text || d.text, s.action || d.action, tool, tl?.mode).envTag}, ${String(s.notes || s.line?.text || d.text || "").slice(0, 120)}`
    };
  });
  return { version: "1.0", shots };
}

function safeParseAiJson(raw) {
  if (!raw || typeof raw !== "string") return null;
  const s = raw.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/i, "").trim();
  try { return JSON.parse(s); } catch (_) {}
  const m = s.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
  return null;
}

export default {
  async fetch(req, env, ctx) {
    try {
      const url = new URL(req.url);
      if (url.pathname === "/api/tg/fail") {
        if (!checkPin(req, url, env)) return new Response("Invalid PIN", { status: 401 });
        const rid = url.searchParams.get("run_id") || null;
        if (env.TG_CHAT_ID) await sendFailLogCard(env, String(env.TG_CHAT_ID), rid);
        return Response.json({ ok: true });
      }
      if (url.pathname === "/office") {
        if (!checkPin(req, url, env)) return new Response("Invalid PIN", { status: 401 });
        return new Response(officeMiniAppHtml(url.searchParams.get("pin") || ""), { headers: { "content-type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/api/miniapp/render" && req.method === "POST") {
        if (!checkPin(req, url, env)) return Response.json({ error: "Invalid PIN" }, { status: 401 });
        const b = await req.json().catch(() => ({}));
        const topic = String(b.topic || "").trim();
        if (!topic) return Response.json({ error: "Empty topic" }, { status: 400 });
        const res = await runDirectorAndCommitV2(env, topic, String(b.target || "reel"), Boolean(b.cameo), b);
        return Response.json(res);
      }

      if (url.pathname === "/") {
        return new Response(htmlPage(), { headers: { "Content-Type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/manifest.json") return new Response(JSON.stringify({ name: "YUNA Studio", short_name: "YUNA", start_url: "/office", display: "standalone", background_color: "#070913", theme_color: "#38BDF8" }), { headers: { "content-type": "application/manifest+json" } });
      if (url.pathname === "/sw.js") return new Response("self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));", { headers: { "content-type": "application/javascript" } });
      if (url.pathname === "/office") {
        const html = `<!doctype html><html><head><link rel="manifest" href="/manifest.json"><meta name="theme-color" content="#38BDF8"></head><body style="background:#0f172a;color:#f8fafc;font-family:sans-serif;padding:24px"><h2>YUNA Virtual AI Office (6 Desks)</h2><div id="desks" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px"></div><script>const es=new EventSource('/api/stream'+location.search);es.onmessage=e=>{const j=JSON.parse(e.data);document.getElementById('desks').innerHTML=(j.desks||[]).map(d=>'<div style="padding:14px;border-radius:12px;background:#1e293b"><b>'+d.desk+'</b><div>'+d.status+'</div></div>').join('');};</script><script>if("serviceWorker"in navigator)navigator.serviceWorker.register("/sw.js");</script></body></html>`;
        return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
      }
      if (url.pathname === "/api/stream") {
        const r = await gh("/actions/runs?per_page=1", env);
        const run = (await r.json()).workflow_runs?.[0] || {};
        const desks = [
          { desk: "1. Director (Groq)", status: run.status || "idle" },
          { desk: "2. Voice + Beats", status: run.status || "idle" },
          { desk: "3. Manim / Blender", status: "conditional" },
          { desk: "4. Remotion 4.0.250", status: run.conclusion || run.status || "idle" },
          { desk: "5. Merge + -14 LUFS", status: run.conclusion || "pending" },
          { desk: "6. Social + APK", status: "ready" }
        ];
        return new Response("retry: 15000\ndata: " + JSON.stringify({ run_id: run.id, desks }) + "\n\n", { headers: { "content-type": "text/event-stream", "cache-control": "no-cache" } });
      }
      if (url.pathname === "/api/apk/dispatch" && req.method === "POST") {
        const b = await req.json();
        const mode = ["SAFE", "HYBRID", "PRO"].includes(b.fx_mode) ? b.fx_mode : "SAFE";
        const res = await gh("/actions/workflows/render.yml/dispatches", env, { method: "POST", body: JSON.stringify({ ref: "main", inputs: { only_chunk: String(b.only_chunk || "") } }) });
        return new Response(JSON.stringify({ ok: res.ok, fx_mode: mode }), { status: res.ok ? 200 : 502, headers: { "content-type": "application/json" } });
      }
      if (url.pathname === "/api/ig/webhook") {
        if (req.method === "GET") {
          if (url.searchParams.get("hub.verify_token") === env.IG_VERIFY_TOKEN) return new Response(url.searchParams.get("hub.challenge") || "ok");
          return new Response("Forbidden", { status: 403 });
        }
        const ev = await req.json().catch(() => ({}));
        const cid = ev?.entry?.[0]?.changes?.[0]?.value?.id;
        if (cid && env.IG_USER_ID && env.IG_ACCESS_TOKEN) {
          await fetch(`https://graph.facebook.com/v21.0/${env.IG_USER_ID}/messages?access_token=${env.IG_ACCESS_TOKEN}`, {
            method: "POST", headers: { "content-type": "application/json" },
            body: JSON.stringify({ recipient: { comment_id: cid }, message: { text: "Check your DM for the YUNA Studio link!" } })
          });
        }
        return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
      }
      if (url.pathname === "/api/tg/webhook" && req.method === "POST") {
        const upd = await req.json().catch(() => ({}));
        const work = (async () => {
          try {
            const cb = upd.callback_query;
            if (cb) {
              const cid = String(cb.message?.chat?.id || "");
              if (!env.TG_CHAT_ID || cid !== String(env.TG_CHAT_ID)) return;
              if (cb.data && (cb.data.startsWith("nc_app:") || cb.data.startsWith("nc_tweak:") || cb.data.startsWith("nc_no:"))) {
          const [nAct, draftId] = cb.data.split(":", 2);
          const tgAns = async (txt) => fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/answerCallbackQuery`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ callback_query_id: cb.id, text: txt }) });
          const tgLock = async (label) => fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/editMessageReplyMarkup`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: cid, message_id: cb.message?.message_id, reply_markup: { inline_keyboard: [[{ text: label, callback_data: "noop" }]] } }) });
          if (nAct === "nc_no") {
            await tgAns("Cancelled ❌");
            await tgLock("❌ Cancelled");
            return;
          }
          if (nAct === "nc_tweak") {
            await tgAns("Reply with /tweakchar");
            await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `✏️ மாற்றங்களை இப்படிக் கொடுங்கள்:\n<code>/tweakchar ${escH(draftId)} blue hoodie and glasses</code>` });
            return;
          }
          if (nAct === "nc_app") {
            await tgAns("Saving Character to Bank...");
            const dRes = await gh(`/contents/assets/char_drafts/${draftId}.json?ref=main`, env).then(r => r.ok ? r.json() : null).catch(() => null);
            if (!dRes?.content) { await tgLock("⚠️ Draft Expired"); return; }
            const dna = JSON.parse(decodeURIComponent(escape(atob(dRes.content.replace(/\n/g, "")))));
            const cname = String(dna.name || "char").toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 24);
            const photos = cb.message?.photo || [];
            if (photos.length) {
              const fid = photos[photos.length - 1].file_id;
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${encodeURIComponent(fid)}`).then(r => r.json()).catch(() => null);
              if (gf?.ok && gf.result?.file_path) {
                const buf = new Uint8Array(await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${gf.result.file_path}`).then(r => r.arrayBuffer()));
                const refPath = `public/approved/chars/${cname}/ref.jpg`;
                const exR = await gh(`/contents/${refPath}?ref=main`, env).then(r => r.ok ? r.json() : null).catch(() => null);
                await gh(`/contents/${refPath}`, env, { method: "PUT", body: JSON.stringify({ message: `feat(chars): approve ${cname} ref.jpg [skip ci]`, content: u8ToB64(buf), ...(exR?.sha ? { sha: exR.sha } : {}) }) });
              }
            }
            const dbF = await gh("/contents/src/rig/characters_db.json?ref=main", env).then(r => r.ok ? r.json() : null).catch(() => null);
            const dbObj = dbF?.content ? JSON.parse(decodeURIComponent(escape(atob(dbF.content.replace(/\n/g, ""))))) : {};
            dbObj[cname] = { ...dna, ref_image: `public/approved/chars/${cname}/ref.jpg`, approved_at: new Date().toISOString(), status: "approved" };
            await gh("/contents/src/rig/characters_db.json", env, { method: "PUT", body: JSON.stringify({ message: `feat(chars): save ${cname} in characters_db.json [skip ci]`, content: btoa(unescape(encodeURIComponent(JSON.stringify(dbObj, null, 2) + "\n"))), ...(dbF?.sha ? { sha: dbF.sha } : {}) }) });
            const totalC = Object.keys(dbObj).length;
            await tgLock(`✅ Approved: ${cname} (${totalC}/15)`);
            await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `🎉 <b>Character Saved!</b>\n👤 <code>${escH(cname)}</code> (${totalC}/15)\n📁 <code>public/approved/chars/${escH(cname)}/ref.jpg</code>` });
            return;
          }
        }
        if (cb.data && (cb.data.startsWith("gpu_app:") || cb.data.startsWith("gpu_reg:") || cb.data.startsWith("gpu_skip:"))) {
                const tgAns = async (txt) => fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/answerCallbackQuery`, {
                  method: "POST", headers: { "content-type": "application/json" },
                  body: JSON.stringify({ callback_query_id: cb.id, text: txt })
                });
                const tgLock = async (label) => fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/editMessageReplyMarkup`, {
                  method: "POST", headers: { "content-type": "application/json" },
                  body: JSON.stringify({ chat_id: cid, message_id: cb.message?.message_id, reply_markup: { inline_keyboard: [[{ text: label, callback_data: "noop" }]] } })
                });
                const [act, rawKey] = cb.data.split(":", 2);
                const assetKey = (rawKey || "asset").replace(/[^a-zA-Z0-9_-]/g, "");
                if (act === "gpu_skip") {
                  await tgAns("Skipped ❌");
                  await tgLock("❌ Skipped");
                  return;
                }
                if (act === "gpu_reg") {
                  await tgAns("Queued for next Kaggle GPU run 🔄");
                  await tgLock("🔄 Queued for Regenerate");
                  return;
                }
                if (act === "gpu_app") {
                  await tgAns("Saving to GitHub Library...");
                  const ghH = { "Authorization": `Bearer ${env.GITHUB_TOKEN}`, "Accept": "application/vnd.github+json", "User-Agent": "YUNA-Video-Studio" };
                  const photos = cb.message?.photo || [];
                  if (photos.length && env.GITHUB_TOKEN) {
                    const fid = photos[photos.length - 1].file_id;
                    const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${encodeURIComponent(fid)}`).then(r => r.json()).catch(() => null);
                    if (gf?.ok && gf.result?.file_path) {
                      const buf = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${gf.result.file_path}`).then(r => r.arrayBuffer());
                      const bytes = new Uint8Array(buf);
                      let bin = "";
                      for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
                      const b64 = btoa(bin);
                      const apPath = `assets/approved/${assetKey}.jpg`;
                      const ex = await fetch(`https://api.github.com/repos/masskannan/yuna-video-studio-/contents/${apPath}`, { headers: ghH }).then(r => r.ok ? r.json() : null).catch(() => null);
                      await fetch(`https://api.github.com/repos/masskannan/yuna-video-studio-/contents/${apPath}`, {
                        method: "PUT", headers: { ...ghH, "content-type": "application/json" },
                        body: JSON.stringify({ message: `feat(assets): approve GPU asset ${assetKey}`, content: b64, ...(ex?.sha ? { sha: ex.sha } : {}) })
                      });
                    }
                  }
                  if (env.GITHUB_TOKEN) {
                    const mf = await fetch("https://api.github.com/repos/masskannan/yuna-video-studio-/contents/assets_manifest.json", { headers: ghH }).then(r => r.ok ? r.json() : null).catch(() => null);
                    if (mf?.content) {
                      const mObj = JSON.parse(atob(mf.content.replace(/\n/g, "")));
                      mObj.approved_gpu_assets = mObj.approved_gpu_assets || {};
                      mObj.approved_gpu_assets[assetKey] = { approved_at: new Date().toISOString(), status: "approved", msg_id: cb.message?.message_id || 0 };
                      const mB64 = btoa(unescape(encodeURIComponent(JSON.stringify(mObj, null, 2) + "\n")));
                      await fetch("https://api.github.com/repos/masskannan/yuna-video-studio-/contents/assets_manifest.json", {
                        method: "PUT", headers: { ...ghH, "content-type": "application/json" },
                        body: JSON.stringify({ message: `chore(manifest): approve ${assetKey}`, content: mB64, sha: mf.sha })
                      });
                    }
                  }
                  await tgLock(`✅ Approved: ${assetKey}`);
                  return;
                }
              }
              if (cb.data === "approve") {
                const r = await gh("/actions/runs?per_page=1", env);
                const run = ((await r.json()).workflow_runs || [])[0];
                const tag = `approved-${run ? run.id : Date.now()}`;
                await gh("/releases", env, { method: "POST", body: JSON.stringify({ tag_name: tag, name: `Approved ${tag}`, target_commitish: "main" }) });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `✅ <b>Approved &amp; Tagged:</b> <code>${escH(tag)}</code>` });
                            } else if (cb.data.startsWith("rerun_failed:")) {
                const rid = cb.data.split(":")[1];
                const rr = await gh(`/actions/runs/${rid}/rerun-failed-jobs`, env, { method: "POST" });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: rr.ok ? `🔁 <b>Re-running failed jobs for #${escH(rid)}!</b>` : `❌ Re-run failed (${rr.status})` });
              } else if (cb.data.startsWith("view_logs:")) {
                await sendFailLogCard(env, cid, cb.data.split(":")[1]);
              } else if (cb.data === "retry_safe") {
                const f = await gh("/contents/timeline.json?ref=main", env).then(x => x.json());
                const tl = JSON.parse(decodeURIComponent(escape(atob(String(f.content || "").replace(/\s/g, "")))));
                tl.fx_mode = "SAFE"; tl.use_manim = false; tl.use_blender = false;
                await gh("/contents/timeline.json", env, { method: "PUT", body: JSON.stringify({ message: "chore(retry): SAFE mode fallback", content: btoa(unescape(encodeURIComponent(JSON.stringify(tl, null, 2)))), sha: f.sha }) });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: "🛡️ <b>Retrying in SAFE Mode!</b>" });
              }
              await tgApi(env, "answerCallbackQuery", { callback_query_id: cb.id });
              return;
            }
            const msg = upd.message;
            const cid = String(msg?.chat?.id || "");
            if (!cid || !env.TG_CHAT_ID || cid !== String(env.TG_CHAT_ID)) return;
            let txt = String(msg?.text || msg?.caption || "").trim();
            // WORKER_MENU_CMD
            if (/^\/\s*menu\b/i.test(txt) && env.TG_BOT_TOKEN) {
              const mTxt = "🎬 <b>YUNA Studio Quick Menu</b>\n\n• <code>/reel &lt;topic&gt;</code> — Auto 9:16 Reel\n• <code>/mix &lt;topic&gt;</code> — All-in-One (Story + Tech + Manim + 3D)\n• <code>/charprompt [idea]</code> — 3D Character Chart Prompt\n• <code>/newchar &lt;name&gt; &lt;idea/Photo&gt;</code> — Approve-First Character\n• <code>/chars</code> — Saved Character Bank (10–15)\n• <code>/setchar &lt;name&gt;</code> + Photo — Save Character Sheet\n• <code>EXACT: &lt;lines&gt;</code> — Exact Script Mode\n\n<b>Combo Tags (2-3 கலக்க):</b>\n<code>/reel +story +math AI 2026</code>\n<code>/reel +story +tech +3d Future Jobs</code>\nTags: <code>+stickman</code> <code>+story</code> <code>+tech</code> <code>+math</code> <code>+3d</code> <code>+fast</code>\n\n<b>Tools:</b> <code>/gpu</code> • <code>/status</code> • <code>/cast</code> • <code>/memes</code> • <code>/cancel</code>";
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: mTxt });
              return;
            }
            // WORKER_GPU_CMD
            if (/^\/\s*gpu\b/i.test(txt) && env.TG_BOT_TOKEN) {
              const ghH = { "Authorization": `Bearer ${env.GITHUB_TOKEN}`, "Accept": "application/vnd.github+json", "User-Agent": "YUNA-Video-Studio" };
              const mfR = await fetch("https://api.github.com/repos/masskannan/yuna-video-studio-/contents/assets_manifest.json", { headers: ghH }).then(r => r.ok ? r.json() : null).catch(() => null);
              let gMsg = "⚡ Kaggle 2x T4 GPU Studio: https://www.kaggle.com/code/masskannan/yuna-gpu-render";
              if (mfR?.content) {
                const mObj = JSON.parse(atob(mfR.content.replace(/\n/g, "")));
                gMsg += `\n🎨 Approved Assets: ${Object.keys(mObj.approved_gpu_assets || {}).length} / ${(mObj.backgrounds || []).length}`;
              }
              await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
                method: "POST", headers: { "content-type": "application/json" },
                body: JSON.stringify({ chat_id: cid, text: gMsg })
              });
              return;
            }
            // WORKER_CHARS_LIST_CMD
            if (/^\/\s*chars\b/i.test(txt) && env.TG_BOT_TOKEN) {
              const dbF = await gh("/contents/src/rig/characters_db.json?ref=main", env).then(r => r.ok ? r.json() : null).catch(() => null);
              const dbObj = dbF?.content ? JSON.parse(decodeURIComponent(escape(atob(dbF.content.replace(/\n/g, ""))))) : {};
              const keys = Object.keys(dbObj);
              const listTxt = keys.length ? keys.map((k, i) => `${i + 1}. <b>${escH(k)}</b> — ${escH(dbObj[k].style || "3D")} (${escH(dbObj[k].default_voice || "ta-IN")})`).join("\n") : "இன்னும் கதாபாத்திரங்கள் சேமிக்கப்படவில்லை. <code>/newchar &lt;name&gt; &lt;idea&gt;</code> அனுப்புங்கள்.";
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `🎭 <b>Approved Character Bank (${keys.length}/15):</b>\n\n${listTxt}` });
              return;
            }
            // WORKER_NEWCHAR_CMD
            if (/^\/\s*(newchar|tweakchar)\b/i.test(txt) && env.TG_BOT_TOKEN) {
              const isTweak = /^\/\s*tweakchar\b/i.test(txt);
              const rest = txt.replace(/^\/\s*(newchar|tweakchar)\s*/i, "").trim();
              const parts = rest.split(/\s+/);
              const firstTok = (parts[0] || "").toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 24);
              const idea = parts.slice(1).join(" ").trim();
              const hasPhoto = (Array.isArray(msg?.photo) && msg.photo.length) || msg?.document;
              await tgApi(env, "sendMessage", { chat_id: cid, text: isTweak ? "✏️ மாற்றங்களுடன் Character Preview உருவாகிறது..." : "🎨 Character DNA & Preview உருவாகிறது..." });
              let dna = null;
              let imgBytes = null;
              if (isTweak && firstTok) {
                const dRes = await gh(`/contents/assets/char_drafts/${firstTok}.json?ref=main`, env).then(r => r.ok ? r.json() : null).catch(() => null);
                if (dRes?.content) {
                  const oldDna = JSON.parse(decodeURIComponent(escape(atob(dRes.content.replace(/\n/g, "")))));
                  const twRaw = await callGeminiFirst(env, [{ role: "system", content: "Update this Character DNA JSON with the requested tweak. Write Tamil dialogue in pure Tamil Unicode script (தமிழ்) with English tech words like AI/UPI/OTP (NEVER Romanized Tanglish). Return ONLY valid JSON with keys: name, style, appearance, outfit, default_voice, sdxl_prompt." }, { role: "user", content: `Current DNA: ${JSON.stringify(oldDna)}\nRequested tweak: ${idea}` }], true);
                  dna = parseJsonSafe(twRaw) || { ...oldDna, sdxl_prompt: `${oldDna.sdxl_prompt}, ${idea}` };
                }
              } else if (hasPhoto) {
                const fid = (Array.isArray(msg?.photo) && msg.photo.length) ? msg.photo[msg.photo.length - 1].file_id : msg.document?.file_id;
                const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fid}`).then(r => r.json()).catch(() => null);
                if (gf?.result?.file_path) {
                  imgBytes = new Uint8Array(await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${gf.result.file_path}`).then(r => r.arrayBuffer()));
                  dna = await callGeminiVisionDNA(env, u8ToB64(imgBytes), "image/jpeg", firstTok || "hero", idea);
                }
              }
              if (!dna) {
                const cname = firstTok || ("char_" + Date.now().toString().slice(-4));
                const gRaw = await callGeminiFirst(env, [{ role: "system", content: "You are a 3D Pixar Character Designer. Write Tamil dialogue in pure Tamil Unicode script (தமிழ்) with English tech words like AI/UPI/OTP (NEVER Romanized Tanglish). Return ONLY valid JSON with keys: name, style, appearance, outfit, default_voice (e.g. ta-IN-ValluvarNeural or ta-IN-PallaviNeural), sdxl_prompt (single detailed portrait prompt for 3D Pixar style on clean studio background)." }, { role: "user", content: `Name: ${cname}\nDescription: ${idea || rest || "Friendly Tamil tech creator"}` }], true);
                dna = parseJsonSafe(gRaw) || { name: cname, style: "3D Pixar", appearance: idea || rest, outfit: "casual smart attire", default_voice: "ta-IN-ValluvarNeural", sdxl_prompt: `3D Pixar character portrait of ${cname}, ${idea || rest}, studio lighting, clean background` };
                dna.name = cname;
              }
              if (!imgBytes) imgBytes = await generateCharPreviewBytes(env, dna.sdxl_prompt || `3D Pixar portrait of ${dna.name}`);
              const draftId = isTweak && firstTok ? firstTok : `d_${Date.now().toString(36)}`;
              const exD = await gh(`/contents/assets/char_drafts/${draftId}.json?ref=main`, env).then(r => r.ok ? r.json() : null).catch(() => null);
              await gh(`/contents/assets/char_drafts/${draftId}.json`, env, { method: "PUT", body: JSON.stringify({ message: `chore(char_draft): ${draftId} [skip ci]`, content: btoa(unescape(encodeURIComponent(JSON.stringify(dna, null, 2)))), ...(exD?.sha ? { sha: exD.sha } : {}) }) });
              const cap = `🎭 <b>${escH(dna.name)}</b> (${escH(dna.style || "3D")})\n👕 ${escH(dna.outfit || "-")}\n🗣️ <code>${escH(dna.default_voice || "ta-IN-ValluvarNeural")}</code>`.slice(0, 950);
              const kb = { inline_keyboard: [[{ text: "✅ Approve & Save", callback_data: `nc_app:${draftId}` }, { text: "✏️ Tweak", callback_data: `nc_tweak:${draftId}` }, { text: "❌ Cancel", callback_data: `nc_no:${draftId}` }]] };
              if (imgBytes) {
                const fd = new FormData();
                fd.append("chat_id", cid);
                fd.append("photo", new Blob([imgBytes], { type: "image/jpeg" }), "preview.jpg");
                fd.append("caption", cap);
                fd.append("parse_mode", "HTML");
                fd.append("reply_markup", JSON.stringify(kb));
                await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendPhoto`, { method: "POST", body: fd });
              } else {
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: cap + `\n\n📝 <code>${escH(dna.sdxl_prompt || "")}</code>`, reply_markup: kb });
              }
              return;
            }
            // WORKER_CHARPROMPT_CMD
            if (/^\/\s*charprompt\b/i.test(txt) && env.TG_BOT_TOKEN) {
              const idea = txt.replace(/^\/\s*charprompt\s*/i, "").trim() || "Write your character look, outfit, and style here";
              const promptTxt = `Create a 3D-ready Character Turnaround Reference Sheet in 16:9 horizontal layout on a pure solid white (#FFFFFF) background with soft even studio lighting (no cast shadows, no text labels, no grid lines, no watermarks).\n\n[CHARACTER DESCRIPTION: ${idea}]\n\nStrict Layout Rules (must match exact 2-row arrangement with clear white gaps between each figure):\n- TOP ROW (4 Full-Body Orthographic Views, left-to-right, same height scale, full head-to-foot visible, natural dynamic poses, NO stiff A-pose, no overlapping):\n  1. Front View (0 deg, relaxed natural standing talking pose)\n  2. 3/4 Side View (45 deg, confident pointing/explaining gesture)\n  3. Side Profile View (90 deg facing right, natural walking pose)\n  4. Back View (180 deg, natural standing pose)\n- BOTTOM ROW (6 Front-Facing Face-Cut Close-Ups, left-to-right, consistent head angle):\n  1. Neutral\n  2. Happy Smile\n  3. Angry\n  4. Surprised\n  5. Eyes Closed (Blink)\n  6. Talking Mouth Open`;
              const reply = `🎨 <b>Tap below to copy Master 3D Character Prompt:</b>\n\n<pre>${escH(promptTxt)}</pre>\n\n📌 Gemini / ChatGPT-இல் இதை உருவாக்கி, வரும் படத்தை <code>/setchar &lt;name&gt;</code> என்ற தலைப்புடன் இங்கே அனுப்புங்கள்!`;
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: reply });
              return;
            }
            // WORKER_SETCHAR_CMD
            if (/^\/\s*setchar\b/i.test(txt) && ((Array.isArray(msg?.photo) && msg.photo.length) || msg?.document) && env.TG_BOT_TOKEN) {
              const cname = (txt.replace(/^\/\s*setchar\s*/i, "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 24)) || ("char_" + Date.now().toString().slice(-4));
              const fid = (Array.isArray(msg?.photo) && msg.photo.length) ? msg.photo[msg.photo.length - 1].file_id : msg.document?.file_id;
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fid}`).then(r => r.json());
              const fp = gf?.result?.file_path || "";
              if (fp) {
                const ext = (fp.split(".").pop() || "png").toLowerCase();
                const ab = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${fp}`).then(r => r.arrayBuffer());
                const bytes = new Uint8Array(ab);
                let bin = "";
                for (let i = 0; i < bytes.length; i += 8192) {
                  bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
                }
                const path = `assets/raw_chars/${cname}_sheet.${ext}`;
                const exC = await gh(`/contents/${path}?ref=main`, env).then(x => x.json()).catch(() => ({}));
                await gh(`/contents/${path}`, env, { method: "PUT", body: JSON.stringify({ message: `feat(char): upload ${cname} turnaround sheet`, content: btoa(bin), sha: exC.sha }) });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `✅ <b>Character Sheet Saved:</b> <code>${escH(cname)}</code>\n📁 <code>${escH(path)}</code>\n⚙️ GitHub Actions-இல் 4 Angles + 6 Face Cuts + Auto-Rig தானாக வெட்டப்பட்டு வருகிறது!` });
              }
              return;
            }
            if (/^\/\s*addmeme\b/i.test(txt) && (msg?.voice || msg?.audio || msg?.document) && env.TG_BOT_TOKEN) {
              const mname = (txt.replace(/^\/\s*addmeme\s*/i, "").trim().toLowerCase().replace(/[^a-z0-9_-]/g, "_").slice(0, 24)) || ("meme_" + Date.now().toString().slice(-4));
              const fid = msg.voice?.file_id || msg.audio?.file_id || msg.document?.file_id;
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fid}`).then(r => r.json());
              const fp = gf?.result?.file_path || "";
              if (fp) {
                const ext = (fp.split(".").pop() || "ogg").toLowerCase();
                const ab = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${fp}`).then(r => r.arrayBuffer());
                const bytes = new Uint8Array(ab);
                let bin = "";
                for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
                const exM = await gh(`/contents/assets/memes/${mname}.${ext}?ref=main`, env).then(x => x.json()).catch(() => ({}));
                await gh(`/contents/assets/memes/${mname}.${ext}`, env, { method: "PUT", body: JSON.stringify({ message: `chore(meme): add ${mname} [skip ci]`, content: btoa(bin), sha: exM.sha }) });
                const dbMeta = await gh("/contents/memes_db.json?ref=main", env).then(x => x.json()).catch(() => ({}));
                let mlist = [];
                try { mlist = dbMeta.content ? JSON.parse(atob(dbMeta.content.replace(/\s+/g, ""))) : []; } catch (_) {}
                if (!mlist.includes(mname)) mlist.push(mname);
                await gh("/contents/memes_db.json", env, { method: "PUT", body: JSON.stringify({ message: `chore(meme): index ${mname} [skip ci]`, content: btoa(JSON.stringify(mlist, null, 2)), sha: dbMeta.sha }) });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `✅ <b>Meme Saved:</b> <code>${escH(mname)}</code> (<code>${escH(mname)}.${escH(ext)}</code>)` });
              }
              return;
            }
            if (!txt && msg?.voice && env.TG_BOT_TOKEN) {
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${msg.voice.file_id}`).then(r => r.json());
              const fp = gf?.result?.file_path;
              if (fp) {
                const audioBlob = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${fp}`).then(r => r.blob());
                for (const gk of [env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].filter(Boolean)) {
                  const fd = new FormData();
                  fd.append("file", audioBlob, "voice.ogg");
                  fd.append("model", "whisper-large-v3-turbo");
                  const tr = await fetch("https://api.groq.com/openai/v1/audio/transcriptions", { method: "POST", headers: { "Authorization": `Bearer ${gk}` }, body: fd }).then(r => r.json()).catch(() => ({}));
                  if (tr?.text) { txt = "/reel " + tr.text; break; }
                }
              }
            }
            if (!txt && Array.isArray(msg?.photo) && msg.photo.length && env.TG_BOT_TOKEN) {
              const fid = msg.photo[msg.photo.length - 1].file_id;
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${fid}`).then(r => r.json());
              const fp = gf?.result?.file_path;
              if (fp) {
                const imgUrl = `https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${fp}`;
                for (const gk of [env.GROQ_API_KEY, env.GROQ_API_KEY_2, env.GROQ_API_KEY_3].filter(Boolean)) {
                  const vr = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: { "Authorization": `Bearer ${gk}`, "Content-Type": "application/json" },
                    body: JSON.stringify({ model: "meta-llama/llama-4-scout-17b-16e-instruct", temperature: 0.3, messages: [{ role: "user", content: [{ type: "text", text: "Write a punchy 60-sec Tamil+English product promo script with 2 speakers (KANNAN, YUNA) for this product." }, { type: "image_url", image_url: { url: imgUrl } }] }] })
                  }).then(r => r.json()).catch(() => ({}));
                  const desc = vr?.choices?.[0]?.message?.content;
                  if (desc) { txt = "/reel " + desc; break; }
                }
              }
            }
            if (!txt && msg?.document && env.TG_BOT_TOKEN) {
              const gf = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/getFile?file_id=${msg.document.file_id}`).then(r => r.json());
              const fp = gf?.result?.file_path;
              if (fp) txt = await fetch(`https://api.telegram.org/file/bot${env.TG_BOT_TOKEN}/${fp}`).then(r => r.text()).then(t => t.slice(0, 15000));
            }
            if (!txt) { await tgApi(env, "sendMessage", { chat_id: cid, text: "Text, Script, or .txt file அனுப்புங்கள் (/reel, /yt, /both, /status, /cancel)." }); return; }
            if (txt === "/start" || txt === "/help") {
              await tgApi(env, "sendMessage", {
                chat_id: cid,
                parse_mode: "HTML",
                text: "🎬 <b>YUNA 2050 Studio Live!</b>\n• <code>/reel &lt;script&gt;</code> — 9:16 மட்டும் (அதிவேகம்)\n• <code>/yt &lt;script&gt;</code> — 16:9 மட்டும்\n• <code>/both &lt;script&gt;</code> — இரண்டும் (Text / .txt / Voice / Photo)\n• <code>/status</code> | <code>/cancel</code>",
                reply_markup: { inline_keyboard: [[{ text: "🎛️ Open Studio Mini App", web_app: { url: "https://yuna-video-studio.masskannan719.workers.dev/office?pin=yuna2026" } }]] }
              });
              return;
            }
            if (txt === "/cast") {
              const b = await loadCharBible(env);
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `🎭 <b>Saved Character Bible</b>\n• <b>Main:</b> <code>${escH(b.main.name)}</code> (${escH(b.main.dress_style)}, ${escH(b.main.voice)})\n• <b>Sub:</b> <code>${escH(b.sub.name)}</code> (${escH(b.sub.dress_style)}, ${escH(b.sub.voice)})\n• <b>Cameo:</b> <code>${escH(b.cameo?.name || "BUGGY")}</code> (${escH(b.cameo?.type || "worm")})\n\nUse <code>/cameo &lt;script&gt;</code> for 3rd guest, or <code>/addchar NAME suit cap shades</code>` });
              return;
            }
            if (/^\/\s*addchar\b/i.test(txt)) {
              const parts = txt.replace(/^\/\s*addchar\s*/i, "").trim().split(/\s+/);
              const cname = (parts[0] || "GUEST").toUpperCase().slice(0, 14);
              const dress = ["suit","hoodie","casual","none"].includes(parts[1]) ? parts[1] : "casual";
              const hat = ["none","cap","crown","beanie"].includes(parts[2]) ? parts[2] : "none";
              const glasses = ["none","round","shades"].includes(parts[3]) ? parts[3] : "none";
              const stylePreset = ["energetic","calm","dramatic","chill","curious","happy"].includes(parts[4]) ? parts[4] : "energetic";
              const b = await loadCharBible(env);
              b.cameo = { name: cname, type: "character", body_color: "#F59E0B", dress_style: dress, expression: "happy", hat, mustache: "none", glasses, style_preset: stylePreset, voice: "ta-SG-VenbaNeural" };
              b.custom = b.custom || {}; b.custom[cname] = b.cameo;
              const r = await gh("/contents/characters_db.json?ref=main", env).then(x => x.json()).catch(() => ({}));
              await gh("/contents/characters_db.json", env, { method: "PUT", body: JSON.stringify({ message: `chore(cast): update cameo ${cname} [skip ci]`, content: btoa(unescape(encodeURIComponent(JSON.stringify(b, null, 2)))), sha: r.sha }) });
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `✅ <b>Cameo Saved:</b> <code>${escH(cname)}</code> (${dress}, ${hat}, ${glasses})` });
              return;
            }
            if (txt === "/gpu") {
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: "🚀 <b>Kaggle 2x T4 GPU Kernel (VER: 8)</b>\n• Depth-Anything-V2 Bokeh + MusicGen 3-Mood BGM + TripoSR 3D\n• Open &amp; click <b>Run All</b>: https://www.kaggle.com/code/masskannan/yuna-gpu-render" });
              return;
            }
            if (txt === "/memes") {
              const dbMeta = await gh("/contents/memes_db.json?ref=main", env).then(x => x.json()).catch(() => ({}));
              let mlist = [];
              try { mlist = dbMeta.content ? JSON.parse(atob(dbMeta.content.replace(/\s+/g, ""))) : []; } catch (_) {}
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: mlist.length ? `😂 <b>Meme Sound Vault (${mlist.length}):</b>\n` + mlist.map(m => `• <code>${escH(m)}</code>`).join("\n") + `\n\nAdd more: send Voice/MP3 with caption <code>/addmeme name</code>` : `😂 Meme Vault காலியாக உள்ளது!\nஒரு Voice Note அல்லது MP3 அனுப்பி Caption-ல் <code>/addmeme name</code> எனக் கொடுங்கள்.` });
              return;
            }
            if (/^\/\s*ideas\b/i.test(txt)) {
              const niche = txt.replace(/^\/\s*ideas\s*/i, "").trim() || "Tech, AI & Daily Money in Tamil";
              const ideaPrompt = `Generate 3 distinct, high-retention Tamil+English Reel concepts for: "${niche}". Score each out of 100 (Hook, Stakes, Clarity, Visuals). Pick the #1 WINNER and end with a 1-line ready-to-paste command starting with: /cameo `;
              const resIdeas = await callGeminiFirst(env, [{ role: "user", content: ideaPrompt }], false);
              await tgApi(env, "sendMessage", { chat_id: cid, text: String(resIdeas || "No ideas").slice(0, 3800) });
              return;
            }
            if (/^\/\s*fixscene\b/i.test(txt)) {
              const args = txt.replace(/^\/\s*fixscene\s*/i, "").trim().split(/\s+/);
              const partNum = parseInt(args[0] || "1", 10) || 1;
              const tlMeta = await gh("/contents/timeline.json?ref=main", env).then(x => x.json());
              const tlObj = JSON.parse(decodeURIComponent(escape(atob(tlMeta.content.replace(/\s+/g, "")))));
              const sc = (tlObj.scenes || []).find(s => (s.part || 1) === partNum);
              if (!sc) { await tgApi(env, "sendMessage", { chat_id: cid, text: `Scene ${partNum} கிடைக்கவில்லை.` }); return; }
              for (const kv of args.slice(1)) {
                const [k, ...rest] = kv.split("=");
                const key = (k || "").trim();
                if (key && rest.length) {
                  const val = rest.join("=");
                  sc[key] = (key === "location" || key === "heading") ? val.replace(/_/g, " ") : val;
                }
              }
              await gh("/contents/timeline.json", env, { method: "PUT", body: JSON.stringify({ message: `fix(scene): patch part ${partNum}`, content: btoa(unescape(encodeURIComponent(JSON.stringify(tlObj, null, 2)))), sha: tlMeta.sha }) });
              await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `🛠️ <b>Scene ${partNum} Updated &amp; Re-Render Queued!</b>` });
              return;
            }
            if (txt === "/status") {
              await sendJobStatusCard(env, cid);
              return;
            }
            if (txt === "/logs") {
              await sendFailLogCard(env, cid);
              return;
            }
            if (txt === "/cancel") {
              const r = await gh("/actions/runs?per_page=1", env);
              const run = ((await r.json()).workflow_runs || [])[0];
              if (run && run.status !== "completed") {
                await gh(`/actions/runs/${run.id}/cancel`, env, { method: "POST" });
                await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: `🛑 <b>Cancelled Run #${escH(run.id)}</b>` });
              } else {
                await tgApi(env, "sendMessage", { chat_id: cid, text: "தற்போது எந்த render-ம் ஓடவில்லை." });
              }
              return;
            }
            let target = "both";
            const useCameo = /^(\/\s*)?cameo\b/i.test(txt);
            if (/^(\/\s*)?(reel|cameo)\b/i.test(txt)) target = "reel";
            else if (/^(\/\s*)?yt\b/i.test(txt)) target = "yt";
            const isMix = /^(\/\s*)?mix\b/i.test(txt);
            if (isMix) target = "reel";
            const tgOpts = {};
            if (isMix) { tgOpts.dim = "5d"; tgOpts.mode = "ui_ux"; tgOpts.grade = "cyber"; }
            if (/\+story\b/i.test(txt)) { tgOpts.mode = "cartoon"; tgOpts.grade = "warm"; }
            if (/\+tech\b/i.test(txt)) { tgOpts.mode = "ui_ux"; tgOpts.grade = "cyber"; }
            if (/\+stickman\b/i.test(txt)) { tgOpts.mode = "stickman"; tgOpts.grade = "none"; tgOpts.render_lane = "github_fast"; }
            const hasMath = /\+math\b/i.test(txt);
            const has3d = /\+3d\b/i.test(txt);
            if (hasMath && has3d) tgOpts.dim = "5d";
            else if (hasMath && !tgOpts.dim) tgOpts.dim = "manim";
            else if (has3d && !tgOpts.dim) tgOpts.dim = "blender";
            if (/\+fast\b/i.test(txt)) { tgOpts.fx_mode = "SAFE"; tgOpts.render_lane = "github_fast"; }
            if (/\+(flow|kaggle|gpu)\b/i.test(txt)) tgOpts.render_lane = "kaggle_heavy";
            const topic = txt.replace(/^(\/\s*)?(reel|mix|cameo|yt|both|video|script)\s*/i, "").replace(/\+(story|tech|math|3d|fast|flow|kaggle|gpu|stickman)\b/gi, "").replace(/\s+/g, " ").trim();
            if (!topic) { await tgApi(env, "sendMessage", { chat_id: cid, text: "Topic அல்லது Script-ஐச் சேர்த்து அனுப்புங்கள்!" }); return; }
            const stMsg = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: cid, parse_mode: "HTML", text: `🧠 <b>Brain:</b> <code>${target.toUpperCase()}</code> | <b>FX:</b> <code>HYBRID</code>\nAI Director script &amp; shots தயாராகிறது...` }) }).then(r => r.json()).catch(() => null);
            if (stMsg?.result?.message_id) tgOpts.tg_msg_id = stMsg.result.message_id;
            const res = await runDirectorAndCommitV2(env, topic, target, useCameo, tgOpts);
            const finalTxt = res.ok ? `🧠 <b>Brain ✓</b> → 🎙 <b>Voice &amp; 🎨 Render Queued!</b>\nCommit: <code>${escH(res.sha)}</code> | Mode: <code>${escH(res.mode)}</code> | Grade: <code>${escH(res.grade)}</code>\nShots: ${res.lines} | Route: <code>${escH(res.render_lane || "github_fast")}</code> (${res.action_shots || 0} action) | Target: <code>${escH(res.target)}</code>` : `❌ GitHub commit failed! (HTTP ${res.status || "?"})`;
            const mid = stMsg?.result?.message_id;
            if (mid) await tgApi(env, "editMessageText", { chat_id: cid, message_id: mid, parse_mode: "HTML", text: finalTxt }).catch(() => tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: finalTxt }));
            else await tgApi(env, "sendMessage", { chat_id: cid, parse_mode: "HTML", text: finalTxt });
          } catch (err) {
            if (env.TG_CHAT_ID) await tgApi(env, "sendMessage", { chat_id: String(env.TG_CHAT_ID), text: `Director error: ${String(err).slice(0, 200)}` }).catch(() => {});
          }
        })();
        if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(work);
        else await work;
        return new Response("ok");
      }
      if (!checkPin(req, url, env)) {
        return Response.json({ error: "Invalid PIN" }, { status: 401 });
      }
      if (url.pathname === "/api/status") {
        const r = await gh("/actions/runs?per_page=1", env);
        const data = await r.json();
        const run = (data.workflow_runs || [])[0];
        if (!run) return Response.json({ error: "No runs found" });
        const ar = await gh(`/actions/runs/${run.id}/artifacts`, env);
        const ad = await ar.json();
        const pack = (ad.artifacts || []).find((a) => a.name === "pro-studio-delivery-pack");
        return Response.json({
          run_id: run.id, status: run.status, conclusion: run.conclusion,
          commit: (run.head_sha || "").slice(0, 7), artifact_id: pack ? pack.id : null,
        });
      }
      if (url.pathname.startsWith("/api/artifact/")) {
        const id = url.pathname.split("/").pop();
        const r = await gh(`/actions/artifacts/${id}/zip`, env, { redirect: "manual" });
        const loc = r.headers.get("location");
        if (!loc) return Response.json({ error: "Artifact unavailable" }, { status: 404 });
        return fetch(loc);
      }
      if (url.pathname === "/api/revise" && req.method === "POST") {
        const body = await req.json().catch(() => ({}));
        const r = await gh("/actions/workflows/render.yml/dispatches", env, {
          method: "POST",
          body: JSON.stringify({ ref: "main", inputs: { only_chunk: String(body.chunk || "") } }),
        });
        return Response.json({ ok: r.status === 204, status: r.status, chunk: body.chunk || "all" });
      }
      if (url.pathname === "/api/approve" && req.method === "POST") {
        const r = await gh("/actions/runs?per_page=1", env);
        const run = ((await r.json()).workflow_runs || [])[0];
        const tag = `approved-${run ? run.id : Date.now()}`;
        const rel = await gh("/releases", env, {
          method: "POST",
          body: JSON.stringify({ tag_name: tag, name: `Approved ${tag}`, target_commitish: "main" }),
        });
        return Response.json({ ok: rel.ok, tag, status: rel.status });
      }
      return Response.json({ error: "Not found" }, { status: 404 });
    } catch (e) {
      return Response.json({ error: String(e) }, { status: 500 });
    }
  },
};
