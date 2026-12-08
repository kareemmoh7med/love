/* ============ إعدادات سهلة التعديل ============ */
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

/* ============ الموسيقى (أغنيتين) ============ */
const musicBtn = $("#musicBtn");
const TRACKS = [
  { el: $("#bgm"),  name: "إنت حبيبي — تووليت" },
  { el: $("#bgm2"), name: "نفسي أقولك — عامر منيب" }
];
let curTrack = 0, wantsMusic = false;
const toastEl = $("#toast"); let toastT = null;
function showToast(msg) {
  toastEl.textContent = "🎵 " + msg; toastEl.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 4200);
}
function fadeTo(el, to, ms, done) {
  const id = el._f = (el._f || 0) + 1, from = el.volume, t0 = performance.now();
  (function step(t) {
    if (el._f !== id) return;
    const k = Math.min(1, (t - t0) / ms);
    try { el.volume = from + (to - from) * k; } catch (e) {}
    if (k < 1) requestAnimationFrame(step); else if (done) done();
  })(t0);
}
function startTrack(i) {
  const el = TRACKS[i].el;
  try { el.volume = 0; } catch (e) {}
  el.play().then(() => { musicBtn.classList.add("on"); fadeTo(el, .85, 1000); })
    .catch(() => { wantsMusic = false; musicBtn.classList.remove("on"); });
}
function stopTrack(i, fade = true) {
  const el = TRACKS[i].el;
  if (fade) fadeTo(el, 0, 700, () => el.pause()); else { el._f = (el._f || 0) + 1; el.pause(); }
}
function setMusic(on) {
  wantsMusic = on;
  if (on) startTrack(curTrack);
  else { TRACKS.forEach((_, i) => stopTrack(i, false)); musicBtn.classList.remove("on"); }
}
function switchTrack(i) {
  if (i === curTrack) return;
  const old = curTrack; curTrack = i;
  if (!wantsMusic) return;
  stopTrack(old); startTrack(i); showToast(TRACKS[i].name);
}
musicBtn.addEventListener("click", e => { e.stopPropagation(); setMusic(!wantsMusic); });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) TRACKS.forEach((_, i) => stopTrack(i, false));
  else if (wantsMusic) startTrack(curTrack);
});
// نخلّي الأغنية التانية تشتغل لما قسم "أول خروجة" يظهر
function watchOuting() {
  const sec = $("#outing");
  new IntersectionObserver(es => es.forEach(e => switchTrack(e.isIntersecting ? 1 : 0)),
    { rootMargin: "-30% 0px -30% 0px", threshold: 0 }).observe(sec);
}

/* ============ فتح المفاجأة ============ */
$("#openBtn").addEventListener("click", () => {
  // نفتح قفل الأغنية التانية بنفس الضغطة (شرط المتصفحات)
  const b2 = TRACKS[1].el; b2.muted = true;
  b2.play().then(() => { b2.pause(); b2.currentTime = 0; b2.muted = false; }).catch(() => { b2.muted = false; });
  setMusic(true);
  document.body.classList.add("opened");
  watchOuting();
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


/* ============ التواريخ والعدّادات ============ */
const DATES = {
  met:        { y: 2026, m: 8,  d: 16 },   // أول يوم عرفتها فيه
  together:   { y: 2026, m: 11, d: 28 },   // يوم الارتباط
  outing:     { y: 2026, m: 12, d: 7  },   // أول خروجة (الاتنين)
  kareemBday: { y: 2006, m: 8,  d: 16 },   // عيد ميلاد كريم
  haninBday:  { y: 2008, m: 5,  d: 10 }    // عيد ميلاد نينو
};
const MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const WEEKDAYS = ["الأحد","الاتنين","التلات","الأربع","الخميس","الجمعة","السبت"];
const mk = o => new Date(o.y, o.m - 1, o.d);
const todayD = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const daysBetween = (a, b) => Math.round((b - a) / 864e5);
const fmtDate = o => `${WEEKDAYS[mk(o).getDay()]} ${o.d} ${MONTHS[o.m - 1]} ${o.y}`;
const U = { y: ["سنة","سنتين","سنين","سنة"], m: ["شهر","شهرين","شهور","شهر"], d: ["يوم","يومين","أيام","يوم"] };
function unit(n, w) { return n === 1 ? w[0] : n === 2 ? w[1] : (n >= 3 && n <= 10) ? n + " " + w[2] : n + " " + w[3]; }
function diffYMD(a, b) {            // a <= b
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  return { y, m, d };
}
function ymdText(r) {
  const p = [];
  if (r.y) p.push(unit(r.y, U.y)); if (r.m) p.push(unit(r.m, U.m)); if (r.d) p.push(unit(r.d, U.d));
  return p.join(" و ");
}
function sinceBlock(o, labelPast, labelFuture) {
  const t = todayD(), s = mk(o), n = daysBetween(s, t);
  if (n === 0) return `<div class="big"><b>النهاردة 🎉</b></div>`;
  if (n < 0) return `<div class="lbl">${labelFuture}</div><div class="big"><b>${ymdText(diffYMD(t, s))}</b></div><span class="chip">يعني ${-n} يوم</span>`;
  return `<div class="lbl">${labelPast}</div><div class="big"><b>${ymdText(diffYMD(s, t))}</b></div><span class="chip">يعني ${n} يوم بالظبط 💗</span>`;
}
function birthdayBlock(o, who) {   // who: "k" كريم | "h" نينو
  const t = todayD(), born = mk(o);
  let nxt = new Date(t.getFullYear(), o.m - 1, o.d); if (nxt < t) nxt = new Date(t.getFullYear() + 1, o.m - 1, o.d);
  const left = daysBetween(t, nxt), age = diffYMD(born, t), nextAge = nxt.getFullYear() - o.y;
  const me = who === "k";
  const prog = Math.max(0, Math.min(100, Math.round((365 - left) / 365 * 100)));
  const nd = `${WEEKDAYS[nxt.getDay()]} ${nxt.getDate()} ${MONTHS[nxt.getMonth()]} ${nxt.getFullYear()}`;
  const head = `<div class="lbl">${me ? "عمري دلوقتي" : "عمرك دلوقتي"}</div><div class="big"><b>${ymdText(age)}</b></div><div class="sep"></div>`;
  if (left === 0) return head + `<div class="big"><b>${me ? "النهاردة عيد ميلادي" : "النهاردة عيد ميلادك"} 🎂🎉</b></div>`;
  return head + `<div class="lbl">فاضل على ${me ? "عيد ميلادي" : "عيد ميلادك"} الجاي</div><div class="big"><b>${unit(left, U.d)}</b></div>
    <div class="prog"><i style="width:${prog}%"></i></div>
    <div class="note">${me ? "هبقى" : "هتبقي"} ${nextAge} سنة يوم ${nd}</div>`;
}
function liveClock() {
  const ms = Math.max(0, Date.now() - mk(DATES.together).getTime()), s = Math.floor(ms / 1000);
  const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
  return `<div class="live">${["يوم","ساعة","دقيقة","ثانية"].map((l, i) => `<div><b>${v[i]}</b><span>${l}</span></div>`).join("")}</div>`;
}
const CARDS = [
  { id: "together", cls: "feat", ic: "💞", title: "ارتبطنا", o: DATES.together,
    body: () => sinceBlock(DATES.together, "بقالنا مع بعض", "فاضل على ارتباطنا") + (todayD() >= mk(DATES.together) ? liveClock() : "") },
  { id: "met", ic: "🌱", title: "أول يوم عرفتك فيه", o: DATES.met,
    body: () => sinceBlock(DATES.met, "بقالنا نعرف بعض", "فاضل") + `<div class="note">وكان نفس يوم عيد ميلادي كمان… أحلى هدية 🎁</div>` },
  { id: "outing", ic: "📸", title: "أول خروجة لينا", o: DATES.outing,
    body: () => sinceBlock(DATES.outing, "عدّى على أول خروجة", "فاضل على أول خروجة") },
  { id: "kb", ic: "🎂", title: "عيد ميلادي", o: DATES.kareemBday, body: () => birthdayBlock(DATES.kareemBday, "k") },
  { id: "hb", ic: "🎀", title: "عيد ميلادك يا نينو", o: DATES.haninBday, body: () => birthdayBlock(DATES.haninBday, "h") }
];
function buildDates() {
  const grid = $("#dateGrid");
  grid.innerHTML = CARDS.map(c => `<article class="dcard ${c.cls || ""}" data-reveal data-card="${c.id}">
      <div class="ic">${c.ic}</div><h3>${c.title}</h3><div class="dt">${fmtDate(c.o)}</div><div class="dyn"></div></article>`).join("");
}
function tickDates() {
  CARDS.forEach(c => { const el = $(`[data-card="${c.id}"] .dyn`); if (el) el.innerHTML = c.body(); });
  // عنوان قسم أول خروجة
  const n = daysBetween(mk(DATES.outing), todayD());
  const when = n < 0 ? `فاضل ${unit(-n, U.d)}` : n === 0 ? "النهاردة 🎉" : n === 1 ? "من إمبارح" : n === 2 ? "من يومين" : `من ${unit(n, U.d)}`;
  $("#outingSub").textContent = `اليوم اللي بقى فيه حبنا ذكريات… (${when})`;
}
buildDates();
$("#outingBadge").textContent = "📅 " + fmtDate(DATES.outing);
tickDates(); setInterval(tickDates, 1000);

/* ============ معرض أول خروجة + لايت بوكس ============ */
const OUTING_COUNT = 19;
const gal = $("#gallery"), lb = $("#lb"), lbImg = $("#lbImg"), lbCount = $("#lbCount");
const outingSrc = i => `assets/o${String(i + 1).padStart(2, "0")}.jpg`;
gal.innerHTML = Array.from({ length: OUTING_COUNT }, (_, i) =>
  `<figure class="shot" data-reveal style="transition-delay:${(i % 4) * 90}ms"><button class="pol" type="button" data-i="${i}" aria-label="افتح الصورة ${i + 1}"><img src="${outingSrc(i)}" alt="أول خروجة لينا ${i + 1}" loading="lazy" decoding="async"></button></figure>`).join("");
let lbI = 0;
function lbShow(i) {
  lbI = (i + OUTING_COUNT) % OUTING_COUNT;
  lbImg.src = outingSrc(lbI); lbCount.textContent = `${lbI + 1} / ${OUTING_COUNT}  ·  7/12/2026 💗`;
}
function lbOpen(i) { lbShow(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; }
function lbClose() { lb.classList.remove("open"); document.body.style.overflow = ""; }
gal.addEventListener("click", e => { const b = e.target.closest(".pol"); if (b) lbOpen(+b.dataset.i); });
$(".lb-close", lb).addEventListener("click", lbClose);
$(".lb-next", lb).addEventListener("click", e => { e.stopPropagation(); lbShow(lbI + 1); });
$(".lb-prev", lb).addEventListener("click", e => { e.stopPropagation(); lbShow(lbI - 1); });
lb.addEventListener("click", e => { if (e.target === lb) lbClose(); });
addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") lbClose();
  if (e.key === "ArrowLeft") lbShow(lbI + 1);
  if (e.key === "ArrowRight") lbShow(lbI - 1);
});
let lbX = null;
lb.addEventListener("pointerdown", e => { lbX = e.clientX; });
lb.addEventListener("pointerup", e => {
  if (lbX === null) return; const dx = e.clientX - lbX; lbX = null;
  if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1));
});

/* ============ النافبار (تمييز القسم الحالي) ============ */
const NAV_IDS = ["top", "us", "dates", "outing", "letter", "why", "finale"];
const navLinks = $$("#nav a");
let spyRaf = 0;
function spy() {
  spyRaf = 0;
  let cur = "top";
  const line = innerHeight * .4;
  [...NAV_IDS, "meter"].forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) cur = id === "meter" ? "why" : id; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = "finale";
  navLinks.forEach(a => a.classList.toggle("on", a.dataset.t === cur));
}
addEventListener("scroll", () => { if (!spyRaf) spyRaf = requestAnimationFrame(spy); }, { passive: true });
spy();
