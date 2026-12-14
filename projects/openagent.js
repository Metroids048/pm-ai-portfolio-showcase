for (const group of document.querySelectorAll('.variants')) {
  const choices = [...group.querySelectorAll('button[aria-pressed]')];
  const panes = group.querySelectorAll('[data-pane], .frames > button');
  const notes = group.querySelectorAll('.legend p');
  choices.forEach((choice, index) => {
    choice.addEventListener('click', () => {
      choices.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(i === index));
        panes[i].hidden = i !== index;
        if (notes[i]) notes[i].hidden = i !== index;
      });
    });
  });
}

// Keep the original sprite sheets and play each frame at its exported duration.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = document.querySelector('#fx-toggle');
const sprites = [...document.querySelectorAll('.sprite')].map(el => {
  const frames = Number(el.dataset.frames);
  const duration = Number(el.dataset.duration);
  const cols = Number(el.style.getPropertyValue('--cols'));
  const rows = Number(el.style.getPropertyValue('--rows'));
  const steps = Array.from({length:frames}, (_,i) => ({
    offset:i / frames,
    transform:'translate('+(-100*(i%cols)/cols)+'%,'+(-100*Math.floor(i/cols)/rows)+'%)',
    easing:'steps(1,end)'
  }));
  steps.push({...steps.at(-1),offset:1});
  const anim = el.querySelector('img').animate(steps,{duration,iterations:Infinity});
  anim.currentTime = duration * .45;
  return anim;
});
let playing = !motion.matches;
let onScreen = false;
function refreshMotion(){
  toggle.textContent = playing ? '暂停播放' : '播放特效';
  for (const clip of sprites) playing && onScreen ? clip.play() : clip.pause();
}
toggle.addEventListener('click', () => { playing = !playing; refreshMotion(); });
motion.addEventListener('change', () => { playing = !motion.matches; refreshMotion(); });
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  refreshMotion();
}).observe(document.querySelector('.pixel-grid'));
refreshMotion();

const viewer = document.querySelector('#zoom');
const photo = viewer.querySelector('img');
const viewport = viewer.querySelector('.image-area');
document.querySelectorAll('[data-zoom]').forEach(button => {
  button.addEventListener('click', () => {
    viewer.querySelector('h2').textContent = button.getAttribute('aria-label').slice(2);
    const sheet = button.classList.contains('pixel');
    viewer.classList.toggle('pixel-view', sheet);
    photo.hidden = false;
    photo.tabIndex = sheet ? -1 : 0;
    photo.setAttribute('role', sheet ? 'img' : 'button');
    photo.setAttribute('aria-label',sheet ? button.querySelector('img').alt : '切换实际大小');
    photo.classList.remove('actual');
    photo.setAttribute('aria-pressed', 'false');
    viewport.scrollTo(0, 0);
  });
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
photo.addEventListener('click', event => {
  if (viewer.classList.contains('pixel-view')) return;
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
