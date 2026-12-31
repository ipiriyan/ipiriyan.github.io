/* One scroll (or Down / Page Down / Space) slides the whole page over the intro,
   and scrolling back up slides it away again. Touch screens scroll as normal.
   The CSS does the layout (see "Intro" in style.css), so without this file
   the page still works, it just scrolls by hand. */
(function () {
  const intro = document.querySelector('header');
  const page = document.querySelector('.page');
  if (!intro || !page) return;

  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let sliding = false;
  let timer;

  const stop = () => {
    sliding = false;
    clearTimeout(timer);
  };

  const slideTo = (top) => {
    sliding = true;
    clearTimeout(timer);
    timer = setTimeout(stop, 1200); /* in case "scrollend" never comes */
    window.scrollTo({ top, behavior: 'smooth' });
  };

  /* Where the page has fully covered the intro, with its top line just out of view */
  const covered = () => page.offsetTop + page.clientTop;

  /* Is part of the intro showing, and does all of it fit on screen? */
  const onIntro = () =>
    !lessMotion.matches &&
    window.scrollY < page.offsetTop - 1 &&
    intro.offsetHeight <= window.innerHeight + 1;

  window.addEventListener('scrollend', stop);

  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || !e.deltaY) return; /* zooming, or scrolling sideways */
    if (sliding) {
      e.preventDefault();
    } else if (onIntro() && (e.deltaY > 0 || window.scrollY > 0)) {
      e.preventDefault();
      slideTo(e.deltaY > 0 ? covered() : 0);
    }
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    const down = ['ArrowDown', 'PageDown', ' '].includes(e.key);
    if (!down || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.target !== document.body || !onIntro()) return;
    e.preventDefault();
    if (!sliding) slideTo(covered());
  });

  /* Tabbing back to an intro link while it is covered: show the intro again */
  intro.addEventListener('focusin', (e) => {
    if (window.scrollY > 0 && e.target.matches(':focus-visible')) window.scrollTo({ top: 0 });
  });
})();
