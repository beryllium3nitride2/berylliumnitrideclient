// Set your Discord invite here. Every "Download" button uses it.
const DISCORD_URL = "https://discord.gg/BaUfXQqwbQ";

document.querySelectorAll("[data-discord]").forEach(a => {
  a.href = DISCORD_URL; a.target = "_blank"; a.rel = "noopener";
});

/* Embers: drifting orange particles on a faint grid */
(() => {
  const c = document.getElementById("embers"), x = c.getContext("2d");
  let w, h, ps = [];
  const rs = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  rs(); addEventListener("resize", rs);
  const mk = () => ({ x: Math.random() * w, y: h + 10, r: Math.random() * 2 + .4, v: Math.random() * .8 + .25, d: Math.random() * 2 - 1, a: Math.random() * .7 + .2 });
  for (let i = 0; i < 70; i++) { const p = mk(); p.y = Math.random() * h; ps.push(p); }
  // Embers are ambient and low-contrast, so they keep drifting under reduced-motion, just calmer.
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches ? .35 : 1;
  (function draw() {
    x.clearRect(0, 0, w, h);
    x.strokeStyle = "rgba(255,120,0,.045)"; x.lineWidth = 1;
    for (let i = 0; i < w; i += 60) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); }
    for (let j = 0; j < h; j += 60) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
    ps.forEach((p, i) => {
      p.y -= p.v * calm; p.x += (Math.sin(p.y / 40) * .3 + p.d * .15) * calm;
      if (p.y < -10) ps[i] = mk();
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7);
      x.fillStyle = `rgba(255,${120 + p.r * 30 | 0},20,${p.a})`;
      x.shadowColor = "#ff7a00"; x.shadowBlur = 10; x.fill();
    });
    requestAnimationFrame(draw);
  })();
})();

/* Feature tabs */
document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab,.pane").forEach(e => e.classList.remove("on"));
  t.classList.add("on");
  document.getElementById(t.dataset.tab).classList.add("on");
});

/* Scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll(".strip,.block h2,.sub,.keys div,.steps li,.final").forEach(e => { e.classList.add("rv"); io.observe(e); });

/* Live menu demo */
const menu = document.getElementById("demoMenu"), toast = document.getElementById("toast");
let tt;
const say = m => { toast.textContent = m; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 1100); };
menu.querySelectorAll("input[type=range]").forEach(i => {
  const b = i.parentElement.querySelector("b"), d = i.dataset.fmt === "x" ? 1 : 2;
  i.oninput = () => b.textContent = (+i.value).toFixed(d) + "x";
});
menu.querySelectorAll(".tg").forEach(b => b.onclick = () => {
  const on = b.classList.toggle("on");
  b.textContent = (on ? "[ON]  " : "[off] ") + b.dataset.label;
  say(b.dataset.label.split(" (")[0] + (on ? " on" : " off"));
});
menu.querySelectorAll(".act").forEach(b => b.onclick = () => say(b.textContent.split(" ")[0] + "!"));
addEventListener("keydown", e => {
  if (e.code === "Backslash") { menu.classList.toggle("hide"); e.preventDefault(); }
  if (e.code === "KeyX") say("dash!");
  if (e.code === "KeyB") say("blink!");
});

/* Tilt on the menu */
const tilt = document.querySelector(".tilt");
if (matchMedia("(hover:hover)").matches) {
  tilt.addEventListener("mousemove", e => {
    const r = tilt.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    menu.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
  });
  tilt.addEventListener("mouseleave", () => menu.style.transform = "");
}
