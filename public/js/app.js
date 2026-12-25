(function () {
"use strict";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const main = $("#main");
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Dữ liệu dẫn xuất ---------- */
const WORDS = LESSONS.flatMap((l, i) => l.words.map(w => ({ hz: w[0], py: w[1], vi: w[2], hv: w[3], lesson: i })));
const BY_HZ = new Map(WORDS.map(w => [w.hz, w]));
const lessonChars = i => [...new Set(LESSONS[i].words.flatMap(w => [...w[0]]))];
const NUM = "一二三四五六七八九十";

/* ---------- Lưu tiến độ ---------- */
const KEY = "net-dau-v1";
let state = { scores: {}, cards: {}, days: [], pinyin: true };
try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* bỏ qua dữ liệu hỏng */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* chế độ riêng tư */ } };
const dayStr = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-"); };
function studied() { if (!state.days.includes(dayStr())) state.days = state.days.concat(dayStr()).slice(-400); save(); }
function streak() { let off = state.days.includes(dayStr()) ? 0 : -1, n = 0; while (state.days.includes(dayStr(off))) { n++; off--; } return n; }
function addCards(i) { LESSONS[i].words.forEach(w => { if (!state.cards[w[0]]) state.cards[w[0]] = { box: 0, due: 0 }; }); save(); }
const dueCards = () => Object.keys(state.cards).filter(h => BY_HZ.has(h) && state.cards[h].due <= Date.now());

/* ---------- Pinyin tô màu theo thanh ---------- */
const V = "aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ";
const SYL = new RegExp("(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[" + V + "]+((ng|n|r)r?(?![" + V + "]))?", "gi");
const MARKS = ["āēīōūǖ", "áéíóúǘ", "ǎěǐǒǔǚ", "àèìòùǜ"];
const toneOf = s => { s = s.toLowerCase(); for (let i = 0; i < 4; i++) if ([...MARKS[i]].some(c => s.includes(c))) return i + 1; return 0; };
const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
const py = s => `<span class="py" lang="zh-Latn">${s.replace(SYL, m => `<span class="t${toneOf(m)}">${m}</span>`)}</span>`;
const zh = (s, cls = "hz") => `<span class="${cls}" lang="zh-CN">${s}</span>`;

/* ---------- Phát âm bằng giọng đọc của thiết bị ---------- */
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19.5 6a9 9 0 0 1 0 12"/></svg>';
const sayBtn = s => `<button class="say" type="button" data-say="${esc(s)}" aria-label="Nghe ${esc(s)}">${ICON}</button>`;
const synth = window.speechSynthesis;
let toastTimer;
function toast(msg) { const t = $("#toast"); t.textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.textContent = ""; }, 6000); }
function say(text) {
  const noVoice = "Thiết bị chưa có giọng đọc tiếng Trung. Hãy thêm giọng “Chinese (Mainland)” trong cài đặt, hoặc mở trang bằng Chrome.";
  if (!synth) return toast(noVoice);
  const voices = synth.getVoices();
  const zhVoices = voices.filter(v => /^(zh|cmn)/i.test(v.lang) && !/HK|yue/i.test(v.lang));
  if (voices.length && !zhVoices.length) return toast(noVoice);
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN"; u.rate = .8;
  const v = zhVoices.find(x => /CN/i.test(x.lang)) || zhVoices[0];
  if (v) u.voice = v;
  synth.cancel(); synth.speak(u);
}
if (synth) synth.getVoices();
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) say(b.dataset.say); });

/* ---------- Thành phần dùng lại ---------- */
const wordRow = w => `<li>${zh(w.hz)}
  <div>${py(w.py)}<br>${esc(w.vi)}${w.hv ? ` <span class="hv">(Hán Việt: ${w.hv})</span>` : ""}</div>
  <div class="act">${sayBtn(w.hz)}<a href="#/viet/${encodeURIComponent([...w.hz][0])}" lang="zh-CN" aria-label="Tập viết ${w.hz}" title="Tập viết">写</a></div></li>`;
const sentence = (h, p, v) => `<div>${zh(h)}<br>${py(p)}<div class="soft">${v}</div></div>`;

/* ---------- Trang chủ ---------- */
function home() {
  const done = Object.keys(state.scores).length;
  let next = LESSONS.findIndex((l, i) => state.scores[i] === undefined); if (next < 0) next = 0;
  const due = dueCards().length;
  main.innerHTML = `
  <section class="hero">
    <div><h1>Học tiếng Trung từ nét đầu tiên</h1>
      <p>Mười bài ngắn cho người chưa biết gì: nghe, đọc, viết từng nét và nói được những câu dùng hằng ngày.</p>
      <div class="row"><a class="btn main" href="#/bai/${next + 1}">${done ? `Học bài ${next + 1}: ${LESSONS[next].title}` : "Bắt đầu bài 1"}</a>
      <a class="btn" href="#/phat-am">Học phát âm trước</a></div></div>
    <div class="hero-cells"><div class="cell" data-c="你"></div><div class="cell" data-c="好"></div>
      <div class="hero-cap">${sayBtn("你好")}<div>${py("nǐ hǎo")}: xin chào</div></div></div>
  </section>
  ${done || Object.keys(state.cards).length ? `<div class="stats"><span><b>${done}/${LESSONS.length}</b> bài đã làm kiểm tra</span><span><b>${streak()}</b> ngày học liên tiếp</span><a href="#/the"><b>${due}</b> thẻ cần ôn hôm nay</a></div>` : ""}
  <h2>Mục lục</h2>
  <ol class="toc">${LESSONS.map((l, i) => `<li><a href="#/bai/${i + 1}"><span class="cell" lang="zh-CN" aria-hidden="true">${NUM[i]}</span>
    <div><h3>Bài ${i + 1}. ${l.title}</h3><p>${l.goal}</p></div>
    ${state.scores[i] !== undefined ? `<span class="score" aria-label="Điểm ${state.scores[i]} trên 10">${state.scores[i]}</span>` : ""}</a></li>`).join("")}</ol>`;

  const cells = $$(".hero-cells .cell");
  const fallback = () => cells.forEach(c => { c.innerHTML = zh(c.dataset.c, "fallback"); });
  if (!window.HanziWriter || calm) return fallback();
  const ws = cells.map(c => HanziWriter.create(c, c.dataset.c, { width: 300, height: 300, padding: 22, showCharacter: false, showOutline: true, outlineColor: "#E1EEE7", strokeColor: "#0E4A39", strokeAnimationSpeed: 1.3, delayBetweenStrokes: 130, onLoadCharDataError: fallback }));
  fitSvg(cells);
  ws[0].animateCharacter({ onComplete: () => { if (cells[1].isConnected) ws[1].animateCharacter(); } });
}
function fitSvg(els) { els.forEach(el => { const s = $("svg", el); if (s) s.setAttribute("viewBox", `0 0 ${s.getAttribute("width")} ${s.getAttribute("height")}`); }); }

/* ---------- Bài học ---------- */
function lesson(i) {
  const l = LESSONS[i];
  main.innerHTML = `<div class="${state.pinyin ? "" : "no-py"}" id="lesson">
  <a class="back" href="#/">← Mục lục</a>
  <h1>Bài ${i + 1}. ${l.title}</h1><p class="soft">${l.goal}</p>
  <h2>Từ mới</h2><ul class="words">${WORDS.filter(w => w.lesson === i).map(wordRow).join("")}</ul>
  <div class="row"><button class="btn" id="add">Thêm ${l.words.length} từ vào thẻ ôn</button></div>
  <div class="h2row"><h2>Hội thoại</h2><div class="row" style="margin:0"><button class="btn" id="all">Nghe cả đoạn</button><button class="btn" id="pin" aria-pressed="${!state.pinyin}">${state.pinyin ? "Ẩn pinyin" : "Hiện pinyin"}</button></div></div>
  <div class="talk">${l.dialogue.map(d => `<div class="line ${d[0] === "B" ? "b" : ""}">${sayBtn(d[1])}${sentence(d[1], d[2], d[3])}</div>`).join("")}</div>
  <h2>Ngữ pháp</h2>
  ${l.grammar.map(g => `<section class="gram"><div><h3>${g.t}</h3><p>${g.d}</p></div><div>${g.ex.map(x => `<div class="ex">${sayBtn(x[0])}${sentence(...x)}</div>`).join("")}</div></section>`).join("")}
  <div class="end"><div><h3>Kiểm tra bài ${i + 1}</h3><p>10 câu, có chấm điểm. Làm lại bao nhiêu lần cũng được.</p></div><a class="btn" href="#/bai/${i + 1}/kiem-tra">Làm kiểm tra</a></div></div>`;
  $("#add").onclick = e => { addCards(i); e.target.disabled = true; e.target.textContent = "Đã thêm vào thẻ ôn"; };
  $("#all").onclick = () => say(l.dialogue.map(d => d[1]).join(" "));
  $("#pin").onclick = e => { state.pinyin = !state.pinyin; save(); $("#lesson").classList.toggle("no-py", !state.pinyin); e.target.textContent = state.pinyin ? "Ẩn pinyin" : "Hiện pinyin"; e.target.setAttribute("aria-pressed", !state.pinyin); };
}

/* ---------- Kiểm tra ---------- */
/* Ba đáp án nhiễu: ưu tiên cùng bài, tránh trùng nghĩa và trùng cách đọc (他/她). */
function distract(w) {
  const pool = shuffle(WORDS.filter(x => x.lesson === w.lesson)).concat(shuffle(WORDS.filter(x => x.lesson !== w.lesson)));
  const out = [];
  for (const x of pool) {
    if ([w, ...out].every(y => y.hz !== x.hz && y.py !== x.py && y.vi !== x.vi)) out.push(x);
    if (out.length === 3) break;
  }
  return out;
}
function makeQuiz(i) {
  const orders = shuffle(LESSONS[i].order).slice(0, 2).map(o => ({ type: "order", o }));
  const words = shuffle(WORDS.filter(w => w.lesson === i)).slice(0, 10 - orders.length);
  const types = ["mean", "char", "listen", "pinyin"];
  return words.map((w, k) => ({ type: types[k % 4], w, opts: shuffle([w, ...distract(w)]) })).concat(orders);
}
function quiz(i) {
  const qs = makeQuiz(i), marks = [];
  const view = html => { main.innerHTML = `<div class="quiz"><a class="back" href="#/bai/${i + 1}">← Bài ${i + 1}. ${LESSONS[i].title}</a>${html}</div>`; };
  const PROMPT = { mean: "Từ này nghĩa là gì?", char: "Chọn chữ Hán đúng", listen: "Nghe và chọn từ đúng", pinyin: "Từ này đọc thế nào?", order: "Xếp thành câu đúng" };

  function show() {
    const n = marks.length, q = qs[n];
    if (!q) return finish();
    const bar = `<div class="bar" aria-hidden="true">${qs.map((_, k) => `<i class="${k < n ? (marks[k] ? "ok" : "no") : k === n ? "now" : ""}"></i>`).join("")}</div>`;
    const head = `${bar}<h2 style="margin:0" tabindex="-1">Câu ${n + 1}. ${PROMPT[q.type]}</h2>`;
    if (q.type === "order") return order(q, head);
    const ask = q.type === "listen" ? sayBtn(q.w.hz) : q.type === "char" ? `<span class="vi">${q.w.vi}</span>` : zh(q.w.hz);
    const label = o => q.type === "mean" ? o.vi : q.type === "pinyin" ? `<span class="py">${o.py}</span>` : o.hz;
    const lang = q.type === "char" || q.type === "listen" ? ' lang="zh-CN"' : "";
    view(`${head}<div class="ask">${ask}</div><div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}"${lang}>${label(o)}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`);
    if (q.type === "listen") { $(".ask .say").setAttribute("aria-label", "Nghe lại"); say(q.w.hz); }
    $$(".opt").forEach(b => b.onclick = () => {
      const ok = q.opts[b.dataset.k] === q.w;
      $$(".opt").forEach((x, k) => { x.disabled = true; if (q.opts[k] === q.w) x.classList.add("ok"); });
      if (!ok) b.classList.add("no");
      feedback(ok, `${zh(q.w.hz, "")} ${py(q.w.py)}: ${q.w.vi}`);
      if (q.type !== "listen") say(q.w.hz);
    });
    $(".quiz h2").focus({ preventScroll: true });
  }
  function order(q, head) {
    const right = q.o[0].split(" "); let tiles = shuffle(right);
    if (tiles.join() === right.join()) tiles = right.slice().reverse();
    const picked = [];
    view(`${head}<div class="ask"><span class="vi">${q.o[2]}</span></div><div class="tiles ans" aria-label="Câu của bạn"></div><div class="tiles bank"></div><div class="fb" aria-live="polite"><span></span><button class="btn main" id="check" disabled>Kiểm tra</button></div>`);
    const draw = () => {
      $(".ans").innerHTML = picked.map((k, p) => `<button class="tile" lang="zh-CN" data-p="${p}">${tiles[k]}</button>`).join("");
      $(".bank").innerHTML = tiles.map((t, k) => picked.includes(k) ? "" : `<button class="tile" lang="zh-CN" data-k="${k}">${t}</button>`).join("");
      $("#check").disabled = picked.length !== tiles.length;
    };
    draw();
    $(".ans").onclick = e => { const b = e.target.closest(".tile"); if (b) { picked.splice(+b.dataset.p, 1); draw(); } };
    $(".bank").onclick = e => { const b = e.target.closest(".tile"); if (b) { picked.push(+b.dataset.k); draw(); } };
    $("#check").onclick = () => {
      const ok = picked.map(k => tiles[k]).join("") === right.join("");
      $$(".tile").forEach(t => { t.disabled = true; });
      feedback(ok, `${zh(right.join(""), "")}<br>${py(q.o[1])}`); say(right.join(""));
    };
    $(".quiz h2").focus({ preventScroll: true });
  }
  function feedback(ok, html) {
    marks.push(ok);
    const f = $(".fb"); f.className = "fb" + (ok ? " ok" : "");
    f.innerHTML = `<p><strong>${ok ? "Đúng rồi!" : "Chưa đúng."}</strong><br>${html}</p><button class="btn main">${marks.length < qs.length ? "Câu tiếp" : "Xem điểm"}</button>`;
    const b = $("button", f); b.onclick = show; b.focus({ preventScroll: true });
    b.scrollIntoView({ block: "nearest" });
  }
  function finish() {
    const pts = marks.filter(Boolean).length;
    state.scores[i] = Math.max(pts, state.scores[i] || 0);
    addCards(i); studied();
    const wrong = qs.filter((q, k) => !marks[k]);
    view(`<div class="result"><h1 tabindex="-1">${pts === 10 ? "Điểm tuyệt đối!" : pts >= 7 ? "Làm tốt lắm!" : "Ôn lại một chút nhé"}</h1>
      <div class="score" aria-label="${pts} trên 10 điểm">${pts}/10</div>
      ${wrong.length ? `<h3>Cần xem lại</h3><ul>${wrong.map(q => q.w ? `<li>${zh(q.w.hz, "")} ${py(q.w.py)}: ${q.w.vi}</li>` : `<li>${zh(q.o[0].replace(/ /g, ""), "")}: ${q.o[2]}</li>`).join("")}</ul>` : ""}
      <p class="soft" style="margin-inline:auto">Từ của bài này đã được thêm vào thẻ ôn.</p>
      <div class="row"><button class="btn" id="again">Làm lại</button>${i + 1 < LESSONS.length ? `<a class="btn main" href="#/bai/${i + 2}">Sang bài ${i + 2}</a>` : `<a class="btn main" href="#/the">Ôn thẻ</a>`}</div></div>`);
    $("#again").onclick = () => quiz(i);
    $(".result h1").focus();
  }
  show();
}

/* ---------- Phát âm ---------- */
function sounds() {
  const block = groups => groups.map(g => `<section class="sounds"><h3>${g[0]}</h3><div>${g[1].map(s => `<button class="snd" data-say="${s[2]}"><b class="py">${s[0]}</b><span>${s[1]}<br><em>${zh(s[2], "")} ${py(s[3])}</em></span></button>`).join("")}</div></section>`).join("");
  main.innerHTML = `<h1>Phát âm</h1><p class="soft">Pinyin là cách ghi âm tiếng Trung bằng chữ cái Latinh. Mỗi âm tiết gồm thanh mẫu, vận mẫu và thanh điệu. Bấm vào bất kỳ ô nào để nghe.</p>
  <h2>Bốn thanh điệu</h2>
  <div class="tones">${TONES.map((t, i) => `<button class="tone" data-say="${t[2]}"><svg class="staff t${i + 1}" viewBox="0 0 120 104" aria-hidden="true">${[12, 32, 52, 72, 92].map(y => `<path class="g" d="M0 ${y}H120"/>`).join("")}<path class="c" d="${t[6]}"/></svg>
    <span class="big t${i + 1}">${t[3]} <i lang="zh-CN">${t[2]}</i></span><strong>${t[0]}</strong>: ${t[4]}<small>${t[5]}</small></button>`).join("")}</div>
  <p>Ngoài ra còn <strong>thanh nhẹ</strong>, không ghi dấu, đọc ngắn và nhẹ như ${py("ma")} trong ${py("māma")}. Màu của pinyin trên toàn trang cho biết thanh điệu: ${[1, 2, 3, 4].map(n => `<span class="t${n}">thanh ${n}</span>`).join(", ")}, <span class="t0">thanh nhẹ</span>.</p>
  <h2>Luyện tai: đây là thanh mấy?</h2><div class="panel" id="ear"></div>
  <h2>Thanh mẫu (phụ âm đầu)</h2><p class="soft">Âm bật hơi: để tay trước miệng, bạn phải thấy luồng hơi phả ra.</p>${block(INITIALS)}
  <h2>Vận mẫu (phần vần)</h2><p class="soft">Gợi ý tiếng Việt chỉ gần đúng, hãy nghe và nhại lại.</p>${block(FINALS)}`;
  $$(".tone").forEach(b => b.onclick = () => { b.classList.remove("play"); void b.offsetWidth; b.classList.add("play"); });

  const pool = WORDS.filter(w => [...w.hz].length === 1 && toneOf(w.py));
  let right = 0, total = 0, last;
  (function round(auto) {
    let w; do { w = pool[Math.floor(Math.random() * pool.length)]; } while (w === last); last = w;
    const t = toneOf(w.py);
    $("#ear").innerHTML = `<div class="ask">${sayBtn(w.hz)}<span class="soft">Đúng ${right}/${total}</span></div>
      <div class="opts">${[1, 2, 3, 4].map(n => `<button class="opt" data-t="${n}">Thanh ${n} ${TONES[n - 1][1]}</button>`).join("")}</div><div class="fb" aria-live="polite"></div>`;
    $("#ear .say").setAttribute("aria-label", "Nghe âm cần đoán");
    if (auto) say(w.hz);
    $$("#ear .opt").forEach(b => b.onclick = () => {
      const ok = +b.dataset.t === t; total++; if (ok) right++;
      $$("#ear .opt").forEach(x => { x.disabled = true; if (+x.dataset.t === t) x.classList.add("ok"); });
      if (!ok) b.classList.add("no");
      const f = $("#ear .fb"); f.classList.toggle("ok", ok);
      f.innerHTML = `<p><strong>${ok ? "Đúng rồi!" : "Chưa đúng."}</strong><br>${zh(w.hz, "")} ${py(w.py)}: ${w.vi}</p><button class="btn main">Âm tiếp</button>`;
      $("button", f).onclick = () => round(true);
      $("button", f).focus({ preventScroll: true });
    });
  })(false);
}

/* ---------- Tập viết ---------- */
function write(ch) {
  const all = LESSONS.map((l, i) => lessonChars(i));
  let li = all.findIndex(a => a.includes(ch));
  if (li < 0) { li = 0; ch = all[0][0]; }
  const single = BY_HZ.get(ch);
  const inWords = WORDS.filter(w => w.hz.includes(ch));
  main.innerHTML = `<h1>Tập viết</h1><p class="soft">Xem thứ tự nét, rồi tự viết bằng ngón tay hoặc chuột ngay trong ô.</p>
  <div class="row"><label for="pick">Chữ trong</label><select id="pick">${LESSONS.map((l, i) => `<option value="${i}"${i === li ? " selected" : ""}>Bài ${i + 1}. ${l.title}</option>`).join("")}</select></div>
  <div class="row chips">${all[li].map(c => `<a href="#/viet/${encodeURIComponent(c)}" lang="zh-CN"${c === ch ? ' aria-current="true"' : ""}>${c}</a>`).join("")}</div>
  <div class="write"><div><p id="msg" aria-live="polite">Bấm “Tự viết” để bắt đầu.</p><div class="cell" id="pad"></div>
    <div class="row"><button class="btn" id="demo">Xem thứ tự nét</button><button class="btn main" id="try">Tự viết</button></div></div>
    <div><div class="row" style="margin:0">${single ? `<span class="big-py">${py(single.py)}</span>` : `<span class="big-py" lang="zh-CN">${ch}</span>`}${sayBtn(ch)}</div>
      ${single ? `<p>${single.vi}${single.hv ? ` <span class="hv">(Hán Việt: ${single.hv})</span>` : ""}</p>` : ""}
      <h3 style="margin:1.5rem 0 .6rem">Từ có chữ này</h3><ul class="words">${inWords.map(wordRow).join("")}</ul></div></div>`;
  $("#pick").onchange = e => { location.hash = "#/viet/" + encodeURIComponent(all[e.target.value][0]); };
  const pad = $("#pad"), msg = $("#msg");
  const fail = () => { if (!pad.isConnected) return; pad.innerHTML = `<span lang="zh-CN" style="font-size:12rem;line-height:1">${ch}</span>`; msg.textContent = "Không tải được dữ liệu nét chữ. Hãy kiểm tra mạng rồi tải lại trang."; $("#demo").disabled = $("#try").disabled = true; };
  if (!window.HanziWriter) return fail();
  /* Dựng đúng kích thước hiển thị để tọa độ ngón tay khớp với nét chữ. */
  const size = Math.floor(pad.clientWidth);
  const w = HanziWriter.create(pad, ch, { width: size, height: size, padding: size * .07, strokeColor: "#12302A", outlineColor: "#D5E6DD", radicalColor: "#0E7A5A", drawingColor: "#CE2B24", highlightColor: "#E9A600", drawingWidth: 16, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 220, showHintAfterMisses: 2, onLoadCharDataError: fail });
  $("#demo").onclick = () => { w.cancelQuiz(); msg.textContent = "Nhìn kỹ thứ tự từng nét."; w.animateCharacter(); };
  $("#try").onclick = () => {
    msg.textContent = "Viết nét đầu tiên vào ô. Sai hai lần sẽ có gợi ý.";
    w.quiz({
      onCorrectStroke: d => { if (d.strokesRemaining) msg.textContent = `Đúng. Còn ${d.strokesRemaining} nét.`; },
      onMistake: () => { msg.textContent = "Chưa đúng nét, thử lại nhé."; },
      onComplete: s => { studied(); msg.textContent = s.totalMistakes ? `Xong! Bạn viết sai ${s.totalMistakes} lần. Thử lại cho đẹp hơn nhé.` : "Hoàn hảo, không sai nét nào!"; }
    });
  };
  if (!calm) w.animateCharacter();
}

/* ---------- Thẻ ghi nhớ ---------- */
const GAP = [0, 1, 2, 4, 8, 16, 32]; // số ngày chờ theo hộp
function cards() {
  const total = Object.keys(state.cards).length;
  let queue = shuffle(dueCards());
  const head = `<h1>Ôn thẻ</h1><p class="soft">Từ bạn nhớ sẽ quay lại thưa dần: sau 1, 2, 4, 8 ngày. Từ chưa nhớ sẽ hỏi lại ngay.</p>`;
  const picker = `<h2>Thêm từ theo bài</h2><div class="row" style="margin:0">${LESSONS.map((l, i) => l.words.every(w => state.cards[w[0]]) ? "" : `<button class="btn" data-add="${i}">Bài ${i + 1}. ${l.title}</button>`).join("") || "<p>Bạn đã thêm hết từ của 10 bài.</p>"}</div>`;
  let flipped;
  function draw() {
    flipped = false;
    if (!queue.length) {
      main.innerHTML = `${head}<div class="empty"><h3>${total ? "Hôm nay đã ôn xong" : "Chưa có thẻ nào"}</h3><p>${total ? `Bạn đang có ${total} thẻ. Quay lại vào ngày mai, hoặc thêm từ mới bên dưới.` : "Chọn một bài bên dưới để đưa từ vào thẻ."}</p></div>${picker}`;
      $$("[data-add]").forEach(b => b.onclick = () => { addCards(+b.dataset.add); cards(); });
      return;
    }
    main.innerHTML = `${head}<div class="deck"><p style="max-width:none">Còn ${queue.length} thẻ</p><button class="card" aria-live="polite">${zh(queue[0])}<span class="soft">Bấm để xem nghĩa</span></button><div class="row"></div></div>`;
    $(".card").onclick = flip; $(".card").focus({ preventScroll: true });
  }
  function flip() {
    if (flipped) return; flipped = true;
    const w = BY_HZ.get(queue[0]);
    $(".card").innerHTML = `${zh(w.hz)}${py(w.py)}<span class="vi">${w.vi}</span>${w.hv ? `<span class="hv">Hán Việt: ${w.hv}</span>` : ""}`;
    $(".deck .row").innerHTML = `<button class="btn" id="no">Chưa nhớ</button>${sayBtn(w.hz)}<button class="btn main" id="yes">Đã nhớ</button>`;
    $("#no").onclick = () => rate(false); $("#yes").onclick = () => rate(true);
    say(w.hz);
  }
  function rate(ok) {
    const hz = queue.shift(), c = state.cards[hz];
    if (ok) {
      c.box = Math.min(c.box + 1, GAP.length - 1);
      const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + GAP[c.box]); c.due = d.getTime();
    } else { c.box = 0; c.due = 0; queue.splice(Math.min(3, queue.length), 0, hz); }
    studied(); draw();
  }
  draw();
}

/* ---------- Từ vựng ---------- */
function vocab() {
  main.innerHTML = `<h1>Từ vựng</h1><p class="soft">Tìm bằng chữ Hán, pinyin (không cần dấu), nghĩa tiếng Việt hoặc âm Hán Việt.</p>
  <div class="search"><input type="search" id="q" aria-label="Tìm từ" placeholder="Ví dụ: xuesheng, học sinh, 学"><select id="by" aria-label="Lọc theo bài"><option value="">Tất cả bài</option>${LESSONS.map((l, i) => `<option value="${i}">Bài ${i + 1}. ${l.title}</option>`).join("")}</select></div>
  <p id="count" class="soft" aria-live="polite"></p><div id="list"></div>`;
  const run = () => {
    const q = $("#q").value.trim().toLowerCase(), f = plain(q), by = $("#by").value;
    /* Gõ có dấu thì so khớp có dấu, gõ không dấu thì bỏ dấu cả hai bên. */
    const hit = s => f === q ? plain(s).includes(f) : s.toLowerCase().includes(q);
    const r = WORDS.filter(w => (by === "" || w.lesson === +by) && (!q || w.hz.includes(q) || hit(w.py) || hit(w.py.replace(/[ ']/g, "")) || hit(w.vi) || hit(w.hv)));
    $("#count").textContent = r.length ? `${r.length} từ` : "";
    $("#list").innerHTML = r.length ? `<ul class="words">${r.map(wordRow).join("")}</ul>` : `<div class="empty"><h3>Không tìm thấy từ nào</h3><p>Thử gõ ngắn hơn hoặc chọn “Tất cả bài”.</p></div>`;
  };
  $("#q").oninput = run; $("#by").onchange = run; run();
}

/* ---------- Điều hướng ---------- */
let first = true;
function route() {
  if (synth) synth.cancel();
  const p = location.hash.replace(/^#\/?/, "").split("/");
  const n = parseInt(p[1], 10) - 1;
  if (p[0] === "bai" && LESSONS[n]) p[2] === "kiem-tra" ? quiz(n) : lesson(n);
  else if (p[0] === "phat-am") sounds();
  else if (p[0] === "viet") { let c = ""; try { c = decodeURIComponent(p[1] || ""); } catch (e) { /* địa chỉ hỏng */ } write(c); }
  else if (p[0] === "the") cards();
  else if (p[0] === "tu-vung") vocab();
  else { p[0] = "home"; home(); }
  const cur = p[0] === "bai" ? "home" : p[0];
  $$("[data-nav]").forEach(a => a.dataset.nav === cur ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const h = $("h1", main);
  document.title = (cur === "home" && p[0] !== "bai" ? "" : (h ? h.textContent : "Kiểm tra") + " – ") + "Nét Đầu – Học tiếng Trung cho người mới bắt đầu";
  scrollTo(0, 0);
  if (!first && !main.contains(document.activeElement)) main.focus({ preventScroll: true });
  first = false;
}
$(".skip").onclick = e => { e.preventDefault(); main.focus(); };
addEventListener("hashchange", route);
route();
})();
