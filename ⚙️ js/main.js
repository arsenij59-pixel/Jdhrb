// Header scroll, mobile menu, tabs, smooth scroll
(function () {
  const header = document.getElementById('header');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  // Header shadow on scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }, { passive: true });

  // Burger
  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu on link click
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', false);
    });
  });

  // Tabs for services
  const tabsWrap = document.getElementById('services-tabs');
  if (tabsWrap) {
    const tabs = tabsWrap.querySelectorAll('.tab');
    const panels = document.querySelectorAll('.service-panel');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('is-active'));
        panels.forEach(p => p.classList.remove('is-active'));
        tab.classList.add('is-active');
        document.querySelector(`[data-panel="${tab.dataset.tab}"]`)?.classList.add('is-active');
      });
    });
  }
})();
