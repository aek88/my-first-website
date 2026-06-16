// ── Nav: mobile toggle ──
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Nav: highlight active section on scroll ──
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ── Contact form validation ──
const form = document.getElementById('contact-form');

function setError(fieldId, msg) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(`${fieldId}-error`);
  field.classList.toggle('invalid', !!msg);
  error.textContent = msg;
}

function validate() {
  let valid = true;

  const name = document.getElementById('name').value.trim();
  if (!name) {
    setError('name', 'Name is required.');
    valid = false;
  } else {
    setError('name', '');
  }

  const email = document.getElementById('email').value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) {
    setError('email', 'Email is required.');
    valid = false;
  } else if (!emailRe.test(email)) {
    setError('email', 'Please enter a valid email address.');
    valid = false;
  } else {
    setError('email', '');
  }

  const message = document.getElementById('message').value.trim();
  if (!message) {
    setError('message', 'Message cannot be empty.');
    valid = false;
  } else {
    setError('message', '');
  }

  return valid;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;

  // Simulate send (no backend)
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  setTimeout(() => {
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Send Message';
    document.getElementById('form-success').hidden = false;
    setTimeout(() => {
      document.getElementById('form-success').hidden = true;
    }, 4000);
  }, 800);
});

// Clear errors on input
['name', 'email', 'message'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => setError(id, ''));
});
