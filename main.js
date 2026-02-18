// helpers
const $ = selector => document.querySelector(selector);
const add = (el, cls) => el && el.classList.add(cls);
const rem = (el, cls) => el && el.classList.remove(cls);

// элементы
const loader = $('#loader');
const main = $('#main');
const audio = $('#audio');
const playBtn = $('#playBtn');
const modal = $('#modal');
const modalClose = $('#modalClose');
const heroImage = $('#heroImage');
const rightHero = $('#rightHero');
const rotateOverlay = $('#rotateOverlay');

// ---------- ROTATE overlay (mobile) ----------
function checkOrientation() {
  if (window.matchMedia && window.matchMedia("(orientation: portrait)").matches && window.innerWidth < 900) {
    rotateOverlay.classList.remove('hidden');
    // optionally hide main content while portrait
    // main.classList.add('hidden');
  } else {
    rotateOverlay.classList.add('hidden');
    // main.classList.remove('hidden');
  }
}
window.addEventListener('resize', checkOrientation);
window.addEventListener('orientationchange', checkOrientation);
document.addEventListener('DOMContentLoaded', checkOrientation);

// ---------- LOADER behaviour ----------
// simulate real loading: after resources ready, play ufo fly and reveal UI
function startUpSequence() {
  // after a short delay, trigger ufo flight animation
  setTimeout(() => {
    loader.classList.add('fly'); // .fly makes UFO fly & scale
    // after ship "flies into screen", swap hero images and show main
    setTimeout(() => {
      // swap hero images (before -> after)
      heroImage.src = heroImage.src.replace('hero_before.png', 'hero_after.png') || heroImage.src;
      // add small swap animation
      heroImage.classList.add('hero-swap');
      rightHero.classList.add('hero-swap');

      // hide loader and show main
      loader.style.display = 'none';
      main.classList.remove('hidden');
      main.classList.add('visible');

      // remove animation class after finished
      setTimeout(() => {
        heroImage.classList.remove('hero-swap');
        rightHero.classList.remove('hero-swap');
      }, 1000);
    }, 1000); // sync with ufo-fly duration
  }, 700); // small initial pause
}

// Start sequence when page loaded
window.addEventListener('load', startUpSequence);

// ---------- MUSIC PLAYER and modal behavior ----------
let isPlaying = false;
playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    // Start playing: animate button to green and play audio
    playBtn.classList.add('playing');
    audio.currentTime = 0;
    audio.play();
    isPlaying = true;

    // small visual animation in player area
    heroImage.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.98)' }, { transform: 'scale(1)' }], {
      duration: 700, easing: 'ease-out'
    });

    // after 800ms show modal (as requested)
    setTimeout(() => {
      modal.classList.remove('hidden');
    }, 800);
  } else {
    // stop
    playBtn.classList.remove('playing');
    audio.pause();
    isPlaying = false;
  }
});

// auto-unlock play button if user interacted before (some browsers require user gesture)
document.addEventListener('click', function once(){ document.removeEventListener('click', once); });

// modal close
modalClose.addEventListener('click', () => {
  modal.classList.add('hidden');
  // keep playing or stop? let's stop audio
  if (isPlaying) {
    playBtn.classList.remove('playing');
    audio.pause();
    isPlaying = false;
  }
});

// optional: hide modal when clicking outside card
modal.addEventListener('click', (e) => {
  if (e.target === modal) modalClose.click();
});
