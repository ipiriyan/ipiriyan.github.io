/* Flips the About photo over when it is clicked, and back on the next click.
   The CSS does the movement (see ".flip" in style.css). */
const photo = document.querySelector('.about-photo');

if (photo) {
  const card = photo.querySelector('.flip');
  const [front, back] = card.querySelectorAll('img');

  photo.addEventListener('click', () => {
    const flipped = card.classList.toggle('is-flipped');
    /* Screen readers only hear about the picture that is showing */
    front.setAttribute('aria-hidden', flipped);
    back.setAttribute('aria-hidden', !flipped);
  });
}
