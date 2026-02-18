document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('main.container, .card, .note-card, h1, h2, h3, h4').forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.animationDelay = (i * 50) + 'ms';
  });

  if ('IntersectionObserver' in window) {
    const defaultOpts = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('slide-up');
          observer.unobserve(entry.target);
        }
      });
    }, defaultOpts);

    document.querySelectorAll('.card, .note-card, .badge, .btn, form, .alert').forEach(el => {
      observer.observe(el);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  document.querySelectorAll('.form-control, textarea').forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.style.transform = 'translateY(-2px)';
    });
    input.addEventListener('blur', function() {
      this.parentElement.style.transform = 'translateY(0)';
    });
  });

  const navLinks = document.querySelectorAll('.nav-link');
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href)) {
      link.classList.add('active');
      link.style.color = 'var(--primary)';
    }
  });

  document.querySelectorAll('.note-card').forEach(card => {
    card.addEventListener('mousedown', function() {
      this.style.transform = 'scale(0.98)';
    });
    card.addEventListener('mouseup', function() {
      this.style.transform = 'scale(1)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      alert.style.opacity = '0';
      alert.style.transform = 'translateY(-10px)';
      alert.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      setTimeout(() => alert.remove(), 300);
    }, 5000);
  });

  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      heroSection.style.transform = `translateY(${scrollPos * 0.1}px)`;
    });
  }

  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});
