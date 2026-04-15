// ================== VICANN COLLECTIONS SPA SCRIPT ==================

// ================= HAMBURGER MENU =================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  const expanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
  hamburger.setAttribute('aria-expanded', !expanded);
});

// ================= SMOOTH SCROLLING =================
const links = document.querySelectorAll('.nav-links a, .hero-buttons a, .featured-btn');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetID = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close nav on mobile after click
      if(navLinks.classList.contains('active')) navLinks.classList.remove('active');
    }
  });
});

// ================= FLIP CARDS TOUCH SUPPORT =================
const flipCards = document.querySelectorAll('.flip-card');

flipCards.forEach(card => {
  card.addEventListener('touchstart', () => {
    card.querySelector('.flip-card-inner').classList.toggle('flipped');
  });
});

// Optional: allow click for desktop flip (luxury touch)
flipCards.forEach(card => {
  card.addEventListener('click', () => {
    card.querySelector('.flip-card-inner').classList.toggle('flipped');
  });
});

// ================= SCROLL ANIMATIONS =================
const sections = document.querySelectorAll('section');

const observerOptions = {
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});

// ================= OPTIONAL: HEADER SCROLL EFFECT =================
const header = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if(window.scrollY > 60){
    header.style.background = 'rgba(31,31,31,0.95)';
    header.style.backdropFilter = 'blur(12px)';
  } else {
    header.style.background = 'rgba(31,31,31,0.85)';
    header.style.backdropFilter = 'blur(10px)';
  }
});

// ================= CONTACT FORM SUBMISSION =================
// Placeholder: prevent actual submit
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for contacting Vicann Collections! We will get back to you shortly.');
  contactForm.reset();
});




