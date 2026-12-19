// Render Lucide icons after the document is ready.
    lucide.createIcons();

    // Mobile navigation: toggle menu and close it after selecting a section.
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    menuBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isOpen));
      menuBtn.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      menuBtn.innerHTML = isOpen
        ? '<i data-lucide="menu" class="h-5 w-5"></i>'
        : '<i data-lucide="x" class="h-5 w-5"></i>';
      lucide.createIcons();
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Open navigation menu');
        menuBtn.innerHTML = '<i data-lucide="menu" class="h-5 w-5"></i>';
        lucide.createIcons();
      });
    });

    // Reveal sections/cards as they enter the viewport.
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

    // Highlight the current navigation section.
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => sectionObserver.observe(section));

    // Contact form uses mailto: so no backend is required. Replace the recipient email above.
    document.getElementById('contactForm').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const recipient = 'zq85643@gmail.com'; // Replace with your real email address.
      const subject = encodeURIComponent(data.get('subject'));
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`
      );
      document.getElementById('formStatus').textContent = 'Opening your email app… If it does not open, email zq85643@gmail.com directly.';
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });

    // Keep the copyright year current.
    document.getElementById('year').textContent = new Date().getFullYear();
