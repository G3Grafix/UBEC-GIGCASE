fetch('/components/navbar.html')
  .then((response) => response.text())
  .then((html) => {
    document.getElementById('navbar').innerHTML = html;

    const currentHash = window.location.hash || '#home';
    const navLinks = document.querySelectorAll('#navbar .nav-container a');
    const navEl = document.querySelector('#navbar nav');
    const navToggle = document.querySelector('#navbar .nav-toggle');
    const navToggleIcon = navToggle.querySelector('i');

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const linkHash = href.includes('#') ? `#${href.split('#')[1]}` : '#home';

      if (linkHash === currentHash) {
        link.classList.add('active');
      }
    });

    function closeMenu() {
      navEl.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggleIcon.className = 'fa-solid fa-bars';
      document.body.classList.remove('nav-open-lock');
    }

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
        closeMenu();
      });
    });

    navToggle.addEventListener('click', () => {
      const isOpen = navEl.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      document.body.classList.toggle('nav-open-lock', isOpen);
    });
  });

fetch('/components/footer.html')
  .then((response) => response.text())
  .then((html) => {
    document.getElementById('footer').innerHTML = html;
  });

function initCoverflow(root) {
  const track = root.querySelector('.coverflow-track');
  const slides = Array.from(track.children);
  const prevBtn = root.querySelector('.coverflow-prev');
  const nextBtn = root.querySelector('.coverflow-next');
  let activeIndex = 0;

  function render() {
    const count = slides.length;

    slides.forEach((slide, i) => {
      slide.classList.remove('is-active', 'is-prev', 'is-next', 'is-hidden');

      const offset = (i - activeIndex + count) % count;

      if (offset === 0) {
        slide.classList.add('is-active');
      } else if (offset === 1) {
        slide.classList.add('is-next');
      } else if (offset === count - 1) {
        slide.classList.add('is-prev');
      } else {
        slide.classList.add('is-hidden');
      }
    });
  }

  prevBtn.addEventListener('click', () => {
    activeIndex = (activeIndex - 1 + slides.length) % slides.length;
    render();
  });

  nextBtn.addEventListener('click', () => {
    activeIndex = (activeIndex + 1) % slides.length;
    render();
  });

  render();
}

document.querySelectorAll('[data-coverflow]').forEach(initCoverflow);

document.querySelectorAll('.review-more').forEach((button) => {
  button.addEventListener('click', () => {
    const text = button.previousElementSibling;
    const expanded = text.classList.toggle('is-expanded');
    button.textContent = expanded ? 'See less' : 'See more';
  });
});
