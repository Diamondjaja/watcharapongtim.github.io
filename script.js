const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('is-open', !isOpen);
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-wrap')) closeMenu();
});
window.matchMedia('(min-width: 761px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('[data-topics]')];
const filterStatus = document.querySelector('#filter-status');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    projects.forEach((project) => {
      const visible = filter === 'all' || project.dataset.topics.split(' ').includes(filter);
      project.hidden = !visible;
      if (visible) count += 1;
    });
    document.querySelector('.projects-grid').classList.toggle('is-filtered', filter !== 'all');
    filterStatus.textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
  });
});

const emailButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('#copy-status');
let resetCopyTimer;
emailButton.addEventListener('click', async () => {
  clearTimeout(resetCopyTimer);
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(emailButton.dataset.email);
    emailButton.textContent = 'Email copied';
    copyStatus.textContent = 'Email address copied to clipboard.';
  } catch {
    emailButton.textContent = 'Select email below';
    copyStatus.textContent = 'Copy is unavailable in this browser. Select the email address below to copy it.';
    const address = document.querySelector('.contact-email a');
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    address.focus();
  }
  resetCopyTimer = setTimeout(() => { emailButton.textContent = 'Copy email'; }, 3500);
});

if ('IntersectionObserver' in window) {
  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...navigation.querySelectorAll('a')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -65% 0px', threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}
