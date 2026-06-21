(function () {
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const sectionLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    sectionLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window && sectionLinks.length) {
    const linksById = new Map(sectionLinks.map(function (link) {
      return [link.getAttribute('href').slice(1), link];
    }));

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(function (link) {
          link.classList.remove('is-active');
        });
        const activeLink = linksById.get(entry.target.id);
        if (activeLink) activeLink.classList.add('is-active');
      });
    }, { rootMargin: '-28% 0px -58% 0px' });

    linksById.forEach(function (_, id) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }
})();
