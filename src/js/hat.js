/* Tosses the straw hat when the mouse rests on the neofetch box.
   The CSS does the movement (see "toss" in style.css). This file only switches
   it on, then off once the hat has landed, so moving the mouse away early
   does not cut the toss short. */
const HOVER_WAIT = 500; /* how long to hover before the toss, in milliseconds */

const fetchBox = document.querySelector('.fetch');
const hat = document.querySelector('.fetch-logo .hat');

if (fetchBox && hat) {
  let timer;

  /* Mouse enters: start a countdown, then toss */
  fetchBox.addEventListener('mouseenter', () => {
    timer = setTimeout(() => hat.classList.add('is-tossed'), HOVER_WAIT);
  });

  /* Mouse leaves before the countdown ends: cancel it */
  fetchBox.addEventListener('mouseleave', () => clearTimeout(timer));

  /* The hat has landed: get ready for the next toss */
  hat.addEventListener('animationend', () => hat.classList.remove('is-tossed'));
}
