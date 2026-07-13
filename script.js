/* ============================================
   ASH & VINE — shared behavior
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTicker();
  initReveal();
  initMenuTabs();
  initContactForm();
  markActiveNavLink();
});

/* ---- Mobile nav toggle ---- */
function initNav(){
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? '✕' : '☰';
  });

  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

/* ---- Highlight current page in nav ---- */
function markActiveNavLink(){
  const current = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if(href === current || (current === '' && href === 'index.html')){
      a.classList.add('active');
    }
  });
}

/* ---- Duplicate ticker content so the marquee loops seamlessly ---- */
function initTicker(){
  const track = document.querySelector('.ticker-track');
  if(!track) return;
  track.innerHTML += track.innerHTML;
}

/* ---- Scroll reveal via IntersectionObserver ---- */
function initReveal(){
  const items = document.querySelectorAll('[data-reveal]');
  if(!items.length) return;

  if(!('IntersectionObserver' in window)){
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(el => observer.observe(el));
}

/* ---- Menu category tabs (menu.html) ---- */
function initMenuTabs(){
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-category');
  if(!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      panels.forEach(p => {
        p.classList.toggle('active', p.id === target);
      });
    });
  });
}

/* ---- Contact form validation (contact.html) ---- */
function initContactForm(){
  const form = document.querySelector('#reserve-form');
  if(!form) return;

  const status = form.querySelector('.form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('[required]').forEach(field => {
      const wrapper = field.closest('.field');
      const value = field.value.trim();
      let fieldValid = value.length > 0;

      if(field.type === 'email' && value){
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }
      if(field.type === 'tel' && value){
        fieldValid = /^[\d\s()+.-]{7,}$/.test(value);
      }

      wrapper.classList.toggle('has-error', !fieldValid);
      if(!fieldValid) valid = false;
    });

    if(!valid){
      status.textContent = '';
      status.classList.remove('show');
      const firstError = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if(firstError) firstError.focus();
      return;
    }

    status.textContent = "Request received — we'll confirm your table by email shortly.";
    status.classList.add('show');
    form.reset();
  });

  form.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      field.closest('.field').classList.remove('has-error');
    });
  });
}
