
const menuBtn = document.getElementById('menuBtn');
const navbar  = document.getElementById('navbar');

if (menuBtn && navbar) {
  menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('open');
    menuBtn.classList.toggle('open');
  });

  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      menuBtn.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
      navbar.classList.remove('open');
      menuBtn.classList.remove('open');
    }
  });
}

// ===========================
// IMAGE DATA
// ===========================
const images = [
  'assets/images/product1.jpg',
  'assets/images/product2.jpg',
  'assets/images/product3.jpg',
  'assets/images/product4.jpg',
  'assets/images/product5.jpg',
  'assets/images/product6.jpg',
];

let currentIndex = 0;

// ===========================
// ELEMENTS
// ===========================
const mainImage   = document.getElementById('mainImage');
const prevBtn     = document.getElementById('prevBtn');
const nextBtn     = document.getElementById('nextBtn');
const thumbs      = document.querySelectorAll('.thumb');
const zoomOverlay = document.getElementById('zoomOverlay');
const zoomImage   = document.getElementById('zoomImage');

// ===========================
// UPDATE MAIN IMAGE
// ===========================
function goToSlide(index) {
  currentIndex = (index + images.length) % images.length;

  // Fade effect
  mainImage.style.opacity = '0';
  setTimeout(() => {
    mainImage.src = images[currentIndex];
    mainImage.style.opacity = '1';
  }, 150);

  // Update active thumbnail
  thumbs.forEach(t => t.classList.remove('active'));
  if (thumbs[currentIndex]) {
    thumbs[currentIndex].classList.add('active');
  }
}

// ===========================
// PREV / NEXT BUTTONS
// ===========================
prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

// ===========================
// THUMBNAIL CLICK
// ===========================
thumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    const index = parseInt(thumb.getAttribute('data-index'));
    goToSlide(index);
  });
});

// ===========================
// KEYBOARD NAVIGATION
// ===========================
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft')  goToSlide(currentIndex - 1);
  if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
  if (e.key === 'Escape')     closeZoom();
});

// ===========================
// ZOOM ON HOVER / CLICK
// ===========================
mainImage.addEventListener('click', () => {
  zoomImage.src = images[currentIndex];
  zoomOverlay.classList.add('active');
});

function closeZoom() {
  zoomOverlay.classList.remove('active');
}

zoomOverlay.addEventListener('click', closeZoom);

// Smooth fade transition for main image
mainImage.style.transition = 'opacity 0.15s ease';

// ===========================
// FAQ ACCORDION
// ===========================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item').forEach(i => {
      i.classList.remove('active');
      i.querySelector('.faq-arrow').textContent = '⌄';
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    // Open clicked if it was closed
    if (!isOpen) {
      item.classList.add('active');
      btn.querySelector('.faq-arrow').textContent = '⌃';
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

// ===========================
// APPLICATIONS CAROUSEL
// ===========================
const track     = document.getElementById('applicationsTrack');
const appPrev   = document.getElementById('appPrev');
const appNext   = document.getElementById('appNext');

if (track && appPrev && appNext) {
  const cardWidth = () => {
    const card = track.querySelector('.app-card');
    return card ? card.offsetWidth + 16 : 246; // card + gap
  };

  let appIndex = 0;
  const totalCards = track.querySelectorAll('.app-card').length;

  function slideApps(dir) {
    const visibleCount = Math.floor(track.parentElement.offsetWidth / cardWidth());
    const maxIndex = totalCards - visibleCount;
    appIndex = Math.max(0, Math.min(appIndex + dir, maxIndex));
    track.style.transform = `translateX(-${appIndex * cardWidth()}px)`;
  }

  appPrev.addEventListener('click', () => slideApps(-1));
  appNext.addEventListener('click', () => slideApps(1));
}

// ===========================
// MANUFACTURING PROCESS TABS
// ===========================
const processTabs  = document.querySelectorAll('.process-tab');
const processSteps = document.querySelectorAll('.process-step');

processTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const step = tab.dataset.step;

    processTabs.forEach(t => t.classList.remove('active'));
    processSteps.forEach(s => s.classList.remove('active'));

    tab.classList.add('active');
    document.querySelector(`.process-step[data-step="${step}"]`).classList.add('active');
  });
});

// ===========================
// TESTIMONIALS CAROUSEL
// ===========================
(function () {
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testimonialsDots');
  if (!track || !dotsContainer) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let tIndex = 0;

  function visibleCount() {
    const w = window.innerWidth;
    if (w <= 480)  return 1;
    if (w <= 1024) return 2;
    return 4;
  }

  function cardWidth() {
    const card = cards[0];
    return card.offsetWidth + 20; // card + gap
  }

  const totalDots = () => Math.ceil(cards.length / visibleCount());

  // Build dots
  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalDots(); i++) {
      const dot = document.createElement('button');
      dot.className = 't-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goToT(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goToT(index) {
    const max = totalDots() - 1;
    tIndex = Math.max(0, Math.min(index, max));
    track.style.transform = `translateX(-${tIndex * visibleCount() * cardWidth()}px)`;
    dotsContainer.querySelectorAll('.t-dot').forEach((d, i) => {
      d.classList.toggle('active', i === tIndex);
    });
  }

  buildDots();
  window.addEventListener('resize', () => { buildDots(); goToT(0); });

  // Auto-advance every 5s
  setInterval(() => {
    goToT(tIndex + 1 < totalDots() ? tIndex + 1 : 0);
  }, 5000);
})();