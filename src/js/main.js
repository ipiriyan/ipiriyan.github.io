// Edit these. Keep every line true.
const lines = [
  ["currently", "looking for my next ML role"],
  ["next up", "building my own JARVIS"],
  ["cooking", "something extra spicy"],
  ["reading", "Human Universe by Brian Cox"],
  ["playing", "Terraria"],
  ["listening to", "Anirudh Ravichander"]

];
const el = document.getElementById('typed');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const render = (k, v) => `<b>${k}:</b> ${v}`;

if (reduce) {
  el.innerHTML = render(...lines[0]);
} else {
  let i = 0;
  const type = async () => {
    const [k, v] = lines[i];
    const full = `${k}: ${v}`;
    for (let n = 1; n <= full.length; n++) {            // type
      const s = full.slice(0, n), c = s.indexOf(':');
      el.innerHTML = c === -1 ? `<b>${s}</b>` : `<b>${s.slice(0, c + 1)}</b>${s.slice(c + 1)}`;
      await new Promise(r => setTimeout(r, 45));
    }
    await new Promise(r => setTimeout(r, 2200));        // pause
    for (let n = full.length; n >= 0; n--) {             // delete
      const s = full.slice(0, n), c = s.indexOf(':');
      el.innerHTML = c === -1 ? `<b>${s}</b>` : `<b>${s.slice(0, c + 1)}</b>${s.slice(c + 1)}`;
      await new Promise(r => setTimeout(r, 20));
    }
    i = (i + 1) % lines.length;
    type();
  };
  type();
}
document.getElementById('yr').textContent = new Date().getFullYear();
document.getElementById('themeToggle').addEventListener('click', function () {
  var root = document.documentElement;
  var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Small screens: open and close the nav menu
const menu = document.getElementById('navMenu');
const menuToggle = document.getElementById('menuToggle');
const setMenu = open => {
  menu.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', open);
};
menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
document.addEventListener('click', e => {               // a link, or anywhere outside
  if (e.target.closest('#navMenu a') || !e.target.closest('nav')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});
