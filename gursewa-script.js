const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const revealElements = document.querySelectorAll('.reveal');
const statsCounters = document.querySelectorAll('.stat-card h3');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const loaderOverlay = document.getElementById('loaderOverlay');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function setTheme(theme) {
  htmlElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  setTheme(savedTheme);
}

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme') || 'light';
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
});

burgerBtn.addEventListener('click', () => {
  burgerBtn.classList.toggle('active');
  mainNav.classList.toggle('open');
});

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 420);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.88;
  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < triggerBottom) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

let statsAnimated = false;
function animateStats() {
  if (statsAnimated) return;
  const triggerPoint = window.innerHeight * 0.95;
  statsCounters.forEach((counter) => {
    const top = counter.getBoundingClientRect().top;
    if (top < triggerPoint) {
      statsAnimated = true;
      statsCounters.forEach((counterItem) => {
        const target = Number(counterItem.dataset.target);
        let current = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const interval = setInterval(() => {
          current += step;
          counterItem.textContent = `${current}${target >= 100 ? '' : ''}`;
          if (current >= target) {
            counterItem.textContent = target;
            clearInterval(interval);
          }
        }, 18);
      });
    }
  });
}

window.addEventListener('scroll', animateStats);
window.addEventListener('load', animateStats);

let testimonialIndex = 0;
function updateTestimonials() {
  testimonialCards.forEach((card, index) => {
    card.classList.toggle('active', index === testimonialIndex);
  });
}

function startTestimonialRotation() {
  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % testimonialCards.length;
    updateTestimonials();
  }, 5000);
}

updateTestimonials();
startTestimonialRotation();

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const src = item.dataset.src;
    lightboxImage.src = src;
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

lightboxClose.addEventListener('click', () => {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  }
});

window.addEventListener('load', () => {
  loaderOverlay.style.display = 'none';
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const program = contactForm.program.value;
  const message = contactForm.message.value.trim();

  if (!name || !email || !program || !message) {
    formFeedback.textContent = 'Please complete all fields before submitting.';
    return;
  }

  formFeedback.style.color = '#16a34a';
  formFeedback.textContent = 'Thank you! Your inquiry has been sent successfully.';
  contactForm.reset();
});
