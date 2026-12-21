
// Preloader
window.addEventListener('DOMContentLoaded', () => {
  const pre = document.getElementById('preloader');
  const fill = document.getElementById('loader-fill');
  const pct = document.getElementById('loader-pct');
  if (pre && fill && pct) {
    let p = 0;
    const t = setInterval(() => {
      p = Math.min(100, p + Math.floor(Math.random() * 18) + 8);
      fill.style.width = p + '%';
      pct.textContent = p + '%';
      if (p >= 100) {
        clearInterval(t);
        setTimeout(() => pre.classList.add('done'), 220);
      }
    }, 55);
  }
});

// Scroll Reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Desktop Cursor Trail (Raj Shemani style)
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let rx = 0, ry = 0, mx = 0, my = 0;
  let lastTrail = 0;
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (dot) { dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }
    const now = performance.now();
    if (now - lastTrail > 38) {
      lastTrail = now;
      const n = document.createElement('div');
      n.className = 'trail-node';
      n.style.left = mx + 'px';
      n.style.top = my + 'px';
      document.body.appendChild(n);
      requestAnimationFrame(() => {
        n.style.opacity = '0';
        n.style.transform = 'translate(-50%, -50%) scale(0.2)';
      });
      setTimeout(() => n.remove(), 460);
    }
  });
  function animRing() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
    requestAnimationFrame(animRing);
  }
  animRing();
}
