// Oriel Imaging — light interactivity

// 1. Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Reveal-on-scroll: tag the major blocks, then observe
const revealTargets = document.querySelectorAll(
  '.hero__inner, .hero__scan, .section__head, .about, .section__intro, .card, .contact'
);
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
});

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealTargets.forEach((el) => io.observe(el));

// 3. Contact form — client-side validation + mailto fallback
//    (No backend on GitHub Pages, so we open the user's mail client.)
const form = document.getElementById('enquiryForm');
const note = document.getElementById('formNote');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    note.textContent = 'Please complete all fields.';
    note.style.color = '#ff8a8a';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    note.textContent = 'Please enter a valid email address.';
    note.style.color = '#ff8a8a';
    return;
  }

  const subject = encodeURIComponent(`Enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
  window.location.href = `mailto:info@orielimaging.ie?subject=${subject}&body=${body}`;

  note.style.color = '';
  note.textContent = 'Opening your email client…';
  form.reset();
});
