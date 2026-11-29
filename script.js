/* ============ إعدادات سهلة التعديل ============ */
// لو عايز عدّاد "بنحب بعض من"، اكتب تاريخ بدايتكم هنا بالشكل ده: "2025-01-30"
// سيبه فاضي "" لو مش عايز العدّاد.
const START_DATE = "";

const HERO_PHRASES = [
  "يا نينو… إنتِ أحلى صدفة في عمري",
  "كل ورد الدنيا مش قد ضحكتك",
  "بحبك أكتر من إمبارح، وأقل من بكرة"
];

const LETTER = `يا نينو،

مش عارف أبدأ منين… بس اللي أنا متأكد منه إن من يوم ما دخلتي حياتي والدنيا ألوانها بقت أحلى.

ضحكتك بتصلّح يومي كله، وصوتك بيطمّني حتى لو الدنيا مقلوبة.
إنتِ مش بس حبيبتي، إنتِ صاحبتي وأماني وبيتي.

وعد مني أفضل جنبك في الفرح وفي الحزن، وأحاول كل يوم أخليكي أسعد واحدة في الدنيا.

بحبك يا حنين… بحبك أكتر من أي كلام ممكن يتقال.

— كريم 💗`;

/* ============ أدوات ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const HEART_D = "M50 88C20 66 6 48 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 16-14 34-44 56z";
const HEART_PATH = new Path2D(HEART_D);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============ ورد (SVG) ============ */
function mix(a, b, t) { return a.map((v, i) => Math.round(v + (b[i] - v) * t)); }
function roseSVG(size, dark = [176, 18, 79], light = [255, 190, 215]) {
  const layers = 11;
  let g = "";
  for (let i = 0; i < layers; i++) {
    const t = i / (layers - 1);
    const r = 47 - t * 38;
    const c = mix(dark, light, t);
    const d = `M0 ${-r}C${r * .95} ${-r * .9} ${r} ${r * .35} 0 ${r * .6}C${-r} ${r * .35} ${-r * .95} ${-r * .9} 0 ${-r}Z`;
    const rot = i * 137.5;
    g += `<path d="${d}" fill="rgb(${c})" stroke="rgba(90,5,40,.35)" stroke-width=".6" transform="rotate(${rot})"/>`;
    g += `<path d="${d}" fill="rgb(${c})" stroke="rgba(90,5,40,.35)" stroke-width=".6" transform="rotate(${rot + 180}) scale(.96)"/>`;
  }
  g += `<circle r="3" fill="rgb(${mix(dark, light, .3)})"/>`;
  return `<svg class="rose" width="${size}" height="${size}" viewBox="-50 -50 100 100" aria-hidden="true">${g}</svg>`;
}
function placeRoses() {
  $$("[data-rose]").forEach(el => {
    const v = el.dataset.rose;
    if (v === "gate") {
      for (let i = 0; i < 8; i++) {
        const s = rand(90, 220);
        const w = document.createElement("div");
        w.className = "rose";
        w.style.cssText = `left:${rand(-5, 95)}%;top:${rand(-5, 95)}%;animation:none`;
        w.innerHTML = roseSVG(s, [150, 15, 70], [255, 150, 195]);
        w.firstChild.style.animationDuration = rand(60, 120) + "s";
        el.appendChild(w);
      }
    } else {
      el.innerHTML = roseSVG(+v);
    }
  });
}
placeRoses();

/* ============ جزيئات الخلفية (بتلات وقلوب) ============ */
const fx = $("#fx"), fctx = fx.getContext("2d");
let FW = 0, FH = 0, DPR = Math.min(devicePixelRatio || 1, 2);
function sizeFx() {
  FW = innerWidth; FH = innerHeight;
  fx.width = FW * DPR; fx.height = FH * DPR;
  fctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
sizeFx(); addEventListener("resize", sizeFx);

const parts = [];
const PETAL_COLORS = ["#ff5c9a", "#ff8fba", "#ffb3d1", "#e91e78", "#ffc2dc"];
const HEART_COLORS = ["#ff5c9a", "#ffd3e4", "#ff8fba", "#ff7eb3", "#ffb3d1"];
function addPetal() {
  parts.push({ t: "p", x: rand(0, FW), y: -20, vx: rand(-.3, .5), vy: rand(.5, 1.3), s: rand(5, 11), r: rand(0, 6.28), vr: rand(-.03, .03), sw: rand(0, 6.28), c: PETAL_COLORS[(Math.random() * 5) | 0], a: rand(.55, .95), life: Infinity });
}
function addFloatHeart() {
  parts.push({ t: "h", x: rand(0, FW), y: FH + 20, vx: rand(-.25, .25), vy: -rand(.5, 1.2), s: rand(8, 20), r: 0, vr: 0, sw: rand(0, 6.28), c: HEART_COLORS[(Math.random() * 5) | 0], a: rand(.25, .6), life: Infinity });
}
function burst(x, y, n = 12, power = 3.2) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, 6.28), sp = rand(1, power);
    parts.push({ t: "h", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, s: rand(8, 18), r: 0, vr: 0, sw: 0, c: HEART_COLORS[(Math.random() * 5) | 0], a: 1, life: 70 + Math.random() * 40, g: .06 });
  }
}
function drawPetal(p) {
  const s = p.s;
  fctx.beginPath();
  fctx.moveTo(0, -s);
  fctx.bezierCurveTo(s * .9, -s * .6, s * .8, s * .6, 0, s);
  fctx.bezierCurveTo(-s * .8, s * .6, -s * .9, -s * .6, 0, -s);
  fctx.fill();
}
function loopFx() {
  fctx.clearRect(0, 0, FW, FH);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.sw += .02;
    p.x += p.vx + (p.t === "p" ? Math.sin(p.sw) * .6 : 0);
    p.y += p.vy; p.r += p.vr;
    if (p.g) p.vy += p.g;
    if (p.life !== Infinity) { p.life--; p.a = Math.max(0, Math.min(1, p.life / 40)); }
    fctx.save();
    fctx.globalAlpha = p.a;
    fctx.translate(p.x, p.y);
    fctx.fillStyle = p.c;
    if (p.t === "p") { fctx.rotate(p.r); drawPetal(p); }
    else { fctx.scale(p.s / 100, p.s / 100); fctx.translate(-50, -50); fctx.fill(HEART_PATH); }
    fctx.restore();
    if (p.life <= 0 || p.y > FH + 40 || p.y < -60 || p.x < -40 || p.x > FW + 40) parts.splice(i, 1);
  }
  requestAnimationFrame(loopFx);
}
let ambient = null;
function startAmbient() {
  if (reduce) return;
  loopFx();
  ambient = setInterval(() => {
    if (parts.length < 90) { addPetal(); if (Math.random() < .5) addFloatHeart(); }
  }, 420);
  for (let i = 0; i < 14; i++) { addPetal(); parts[parts.length - 1].y = rand(0, FH); }
}

/* لمس / ضغط = قلوب */
let lastTrail = 0;
addEventListener("pointerdown", e => { if (!$("#gate").classList.contains("out")) return; burst(e.clientX, e.clientY, 10); });
addEventListener("pointermove", e => {
  const now = performance.now();
  if (now - lastTrail < 70 || !$("#gate").classList.contains("out")) return;
  lastTrail = now;
  parts.push({ t: "h", x: e.clientX, y: e.clientY, vx: rand(-.4, .4), vy: rand(-.8, -.2), s: rand(7, 13), r: 0, vr: 0, sw: 0, c: HEART_COLORS[(Math.random() * 5) | 0], a: .9, life: 45 });
});

/* ============ قلب من نقاط (زي الفيديو) ============ */
const hc = $("#heartCanvas"), hctx = hc.getContext("2d");
let HW = 0, pts = [], heartStart = 0, heartOn = false;
function heartXY(t) {
  return [16 * Math.pow(Math.sin(t), 3),
    -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
}
function buildHeart() {
  HW = hc.clientWidth || 360;
  hc.width = HW * DPR; hc.height = HW * DPR;
  hctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const unit = HW / 40;
  pts = [];
  const N = 850;
  for (let i = 0; i < N; i++) {
    const t = rand(0, Math.PI * 2);
    const sc = i < 220 ? 1 : Math.sqrt(Math.random()) * .98;
    const [hx, hy] = heartXY(t);
    const tx = hx * unit * sc + rand(-1, 1) * (i < 220 ? 1.5 : 3);
    const ty = hy * unit * sc + rand(-1, 1) * (i < 220 ? 1.5 : 3);
    pts.push({
      tx, ty, sx: rand(-HW, HW * 1.5), sy: rand(-HW, HW * 1.5),
      d: rand(0, 1.8), sz: i < 220 ? rand(1.4, 2.6) : rand(1, 2.2),
      c: ["#ffd3e4", "#ff5c9a", "#ff8fba", "#ff7eb3", "#ffb3d1"][(Math.random() * 5) | 0],
      ph: rand(0, 6.28)
    });
  }
}
function ease(x) { return 1 - Math.pow(1 - x, 3); }
function drawHeart(ts) {
  if (!heartOn) return;
  const el = (ts - heartStart) / 1000;
  hctx.clearRect(0, 0, HW, HW);
  hctx.globalCompositeOperation = "lighter";
  const beat = el > 2.6 ? 1 + .055 * Math.pow(Math.max(0, Math.sin((el - 2.6) * 5)), 3) + .02 * Math.sin((el - 2.6) * 2.5) : 1;
  const cx = HW / 2, cy = HW / 2 + HW * .02;
  for (const p of pts) {
    const k = ease(Math.min(1, Math.max(0, (el - p.d * .6) / 1.5)));
    const x = p.sx + (p.tx - p.sx) * k;
    const y = p.sy + (p.ty - p.sy) * k;
    const wob = k >= 1 ? Math.sin(el * 2 + p.ph) * .8 : 0;
    hctx.globalAlpha = .35 + .65 * k;
    hctx.fillStyle = p.c;
    hctx.beginPath();
    hctx.arc(cx + x * beat + wob, cy + y * beat + wob, p.sz * (1 + (beat - 1) * 4), 0, 6.283);
    hctx.fill();
  }
  hctx.globalCompositeOperation = "source-over"; hctx.globalAlpha = 1;
  requestAnimationFrame(drawHeart);
}
function startHeart() {
  buildHeart(); heartOn = true; heartStart = performance.now();
  requestAnimationFrame(drawHeart);
}
addEventListener("resize", () => { if (heartOn) buildHeart(); });

/* ============ كتابة متحركة ============ */
function typeInto(el, text, speed = 45) {
  return new Promise(res => {
    let i = 0; el.textContent = "";
    const iv = setInterval(() => {
      el.textContent = text.slice(0, ++i);
      if (i >= text.length) { clearInterval(iv); res(); }
    }, speed);
  });
}
async function heroLoop() {
  const el = $("#heroTyped");
  let i = 0;
  while (true) {
    await typeInto(el, HERO_PHRASES[i % HERO_PHRASES.length], 55);
    await new Promise(r => setTimeout(r, 2200));
    i++;
  }
}

/* ============ الموسيقى ============ */
const bgm = $("#bgm"), musicBtn = $("#musicBtn");
function setMusic(on) {
  if (on) { bgm.play().then(() => musicBtn.classList.add("on")).catch(() => musicBtn.classList.remove("on")); }
  else { bgm.pause(); musicBtn.classList.remove("on"); }
}
musicBtn.addEventListener("click", e => { e.stopPropagation(); setMusic(bgm.paused); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) bgm.pause();
  else if (musicBtn.classList.contains("on")) bgm.play().catch(() => {});
});

/* ============ فتح المفاجأة ============ */
$("#openBtn").addEventListener("click", () => {
  bgm.volume = .85;
  setMusic(true);
  $("#gate").classList.add("out");
  $("#site").classList.remove("hidden");
  startAmbient();
  setTimeout(() => {
    startHeart();
    $("#nameH").animate(
      [{ opacity: 0, transform: "translateY(40px) scale(.8)", filter: "blur(10px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }],
      { duration: 1800, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both", delay: 900 });
    setTimeout(heroLoop, 2600);
  }, 500);
  setTimeout(() => burst(innerWidth / 2, innerHeight / 2, 28, 5), 700);
  initScrollStuff();
});

/* ============ ما يحصل مع السكرول ============ */
function initScrollStuff() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("paper")) writeLetter();
    if (e.target.classList.contains("meter")) runMeter();
    io.unobserve(e.target);
  }), { threshold: .25 });
  $$("[data-reveal]").forEach(el => io.observe(el));
}

let letterDone = false;
function writeLetter() {
  if (letterDone) return; letterDone = true;
  const el = $("#letter-text");
  let i = 0;
  const iv = setInterval(() => {
    el.textContent = LETTER.slice(0, ++i);
    if (i >= LETTER.length) clearInterval(iv);
  }, 42);
}

let meterDone = false;
function runMeter() {
  if (meterDone) return; meterDone = true;
  const fill = $("#fill"), pct = $("#pct"), msg = $("#pctMsg");
  let v = 0;
  const iv = setInterval(() => {
    v += 1; pct.textContent = v; fill.style.width = v + "%";
    if (v >= 100) {
      clearInterval(iv);
      msg.textContent = "100%؟ لا… ده مش كفاية خالص";
      setTimeout(() => { pct.textContent = "∞"; msg.textContent = "حبي ليكي ملوش آخر يا نينو 💗"; burst(innerWidth / 2, innerHeight * .6, 24, 4.5); }, 1500);
    }
  }, 28);
}

/* كروت ليه بحبك */
$$(".card").forEach(c => c.addEventListener("click", () => {
  c.classList.toggle("flip");
  const r = c.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 8, 2.5);
}));

/* ميلان الصور */
$$(".tilt").forEach(el => {
  el.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; });
});

/* عدّاد الحب */
if (START_DATE) {
  const start = new Date(START_DATE + "T00:00:00");
  if (!isNaN(start)) {
    $("#counter").hidden = false;
    const tick = () => {
      let s = Math.max(0, Math.floor((Date.now() - start) / 1000));
      $("#cd").textContent = Math.floor(s / 86400);
      $("#ch").textContent = Math.floor(s % 86400 / 3600);
      $("#cm").textContent = Math.floor(s % 3600 / 60);
      $("#cs").textContent = s % 60;
    };
    tick(); setInterval(tick, 1000);
  }
}

/* القلب الكبير في الآخر */
$("#bigHeart").addEventListener("click", () => {
  $("#final").classList.add("show");
  for (let i = 0; i < 6; i++) setTimeout(() => burst(rand(FW * .15, FW * .85), rand(FH * .15, FH * .7), 22, 5.5), i * 260);
  for (let i = 0; i < 30; i++) setTimeout(addPetal, i * 60);
});


/* ============ سلايد شو الصور ============ */
const PHOTOS = {
  hanin: [
    ["h01.jpg","45% 20%"],["h02.jpg","50% 23%"],["h03.jpg","50% 0%"],["h04.jpg","50% 28%"],
    ["h05.jpg","50% 6%"],["h06.jpg","50% 0%"],["h07.jpg","50% 5%"],["h08.jpg","50% 30%"],
    ["h09.jpg","50% 40%"],["h10.jpg","50% 10%"],["h11.jpg","65% 30%"],["h12.jpg","40% 50%"]
  ],
  kareem: [["k01.jpg","50% 15%"],["k02.jpg","50% 25%"],["k03.jpg","50% 0%"],["k04.jpg","42% 50%"]]
};
const SLIDE_MS = { hanin: 4200, kareem: 4800 };   // مدة بقاء كل صورة بالملي ثانية

function initSlider(fig) {
  const key = fig.dataset.slider, list = PHOTOS[key];
  const box = $(".slides", fig), dots = $(".dots", fig);
  const imgs = list.map(([f, pos], i) => {
    const im = new Image();
    im.src = "assets/" + f; im.className = "slide"; im.alt = key === "hanin" ? "حنين" : "كريم";
    im.style.objectPosition = pos; im.draggable = false;
    if (i > 0) im.loading = "lazy";
    box.appendChild(im); return im;
  });
  const dts = list.map((_, i) => {
    const d = document.createElement("i");
    d.addEventListener("click", () => { go(i); restart(); });
    dots.appendChild(d); return d;
  });
  let cur = 0, timer = null;
  function go(i) {
    cur = (i + list.length) % list.length;
    imgs.forEach((im, k) => im.classList.toggle("active", k === cur));
    dts.forEach((d, k) => d.classList.toggle("on", k === cur));
  }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), SLIDE_MS[key]); }
  $(".next", fig).addEventListener("click", e => { e.stopPropagation(); go(cur + 1); restart(); });
  $(".prev", fig).addEventListener("click", e => { e.stopPropagation(); go(cur - 1); restart(); });
  // سحب بالإصبع / الماوس
  const arch = $(".arch", fig); let sx = null;
  arch.addEventListener("pointerdown", e => { sx = e.clientX; });
  arch.addEventListener("pointerup", e => {
    if (sx === null) return;
    const dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
  });
  arch.addEventListener("pointercancel", () => { sx = null; });
  go(0); restart();
}
$$("[data-slider]").forEach(initSlider);
