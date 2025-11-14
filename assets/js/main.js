const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !expanded);
    siteNav.classList.toggle('open');
  });
}

const accordion = document.querySelector('[data-component="accordion"]');
if (accordion) {
  accordion.addEventListener('click', (event) => {
    if (event.target.tagName.toLowerCase() === 'button') {
      const expanded = event.target.getAttribute('aria-expanded') === 'true';
      event.target.setAttribute('aria-expanded', !expanded);
      const panel = event.target.nextElementSibling;
      if (panel) {
        panel.style.maxHeight = expanded ? 0 : panel.scrollHeight + 'px';
      }
    }
  });
}

const filterButtons = document.querySelectorAll('.filter-button');
const galleryItems = document.querySelectorAll('[data-gallery] .masonry__item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((button) => button.classList.remove('is-active'));
    btn.classList.add('is-active');
    galleryItems.forEach((item) => {
      const category = item.dataset.category;
      item.style.display = filter === 'all' || category === filter ? 'block' : 'none';
    });
  });
});

const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const forms = document.querySelectorAll('[data-component="form"]');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"], .button');
    if (button) {
      const original = button.textContent;
      button.textContent = 'Sent';
      button.disabled = true;
      setTimeout(() => {
        button.textContent = original;
        button.disabled = false;
        form.reset();
      }, 2500);
    }
  });
});

const modalTriggers = document.querySelectorAll('[data-modal-open]');
const modals = document.querySelectorAll('.modal');

const closeModal = (modal) => {
  modal.setAttribute('aria-hidden', 'true');
};

modalTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const target = trigger.dataset.modalOpen;
    const modal = document.querySelector(`[data-modal="${target}"]`);
    if (modal) {
      modal.setAttribute('aria-hidden', 'false');
    }
  });
});

modals.forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target.matches('[data-modal-close]') || event.target === modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    modals.forEach(closeModal);
  }
});
