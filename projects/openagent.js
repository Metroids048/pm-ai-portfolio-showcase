for (const gallery of document.querySelectorAll('.variants')) {
  const choices = [...gallery.querySelectorAll('.switcher button')];
  const pictures = gallery.querySelectorAll('[data-zoom]');
  const notes = gallery.querySelectorAll('.legend p');
  choices.forEach((choice, index) => {
    choice.addEventListener('click', () => {
      choices.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(i === index));
        pictures[i].hidden = notes[i].hidden = i !== index;
      });
    });
  });
}

const viewer = document.querySelector('#zoom');
const photo = viewer.querySelector('img');
const viewport = viewer.querySelector('.image-area');
document.querySelectorAll('[data-zoom]').forEach(button => {
  button.addEventListener('click', () => {
    viewer.querySelector('h2').textContent = button.getAttribute('aria-label').slice(2);
    photo.classList.remove('actual');
    photo.setAttribute('aria-pressed', 'false');
    viewport.scrollTo(0, 0);
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
photo.addEventListener('click', event => {
  const x = event.detail ? event.offsetX / photo.clientWidth : .5;
  const y = event.detail ? event.offsetY / photo.clientHeight : .5;
  const enlarged = photo.classList.toggle('actual');
  photo.setAttribute('aria-pressed', String(enlarged));
  viewport.scrollTo(photo.clientWidth * x - viewport.clientWidth / 2,
                    photo.clientHeight * y - viewport.clientHeight / 2);
});
photo.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    photo.click();
  }
});
