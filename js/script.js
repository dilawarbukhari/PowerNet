document.addEventListener('DOMContentLoaded', () => {
  const pageLoader = document.getElementById('pageLoader');
  const navToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const progressBar = document.getElementById('progressBar');
  const testimonialCarousel = document.getElementById('testimonialCarousel');
  const testimonials = testimonialCarousel ? Array.from(testimonialCarousel.querySelectorAll('.testimonial-card')) : [];
  const selectButtons = document.querySelectorAll('.select-package');
  let testimonialIndex = 0;

  const hideLoader = () => {
    if (!pageLoader) return;
    pageLoader.classList.add('hidden');
    setTimeout(() => pageLoader.style.display = 'none', 600);
  };

  window.addEventListener('load', hideLoader);

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
    });
  }

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu) navMenu.classList.remove('open');
      if (navToggle) navToggle.classList.remove('open');
    });
  });

  const updateNavbar = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = '0 18px 45px rgba(15, 23, 42, 0.1)';
    } else {
      navbar.style.background = 'rgba(248, 250, 252, 0.66)';
      navbar.style.boxShadow = 'none';
    }
  };

  const updateProgress = () => {
    if (!progressBar) return;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / scrollHeight) * 100;
    progressBar.style.width = `${progress}%`;
  };

  const updateBackToTop = () => {
    if (!backToTop) return;
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  };

  const revealOnScroll = () => {
    document.querySelectorAll('.animate-fade-up, .animate-slide-up, .animate-slide-left, .animate-pop, .animate-zoom-in').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add('active');
      }
    });
  };

  const rotateTestimonials = () => {
    if (!testimonials.length) return;
    testimonials.forEach((testimonial, index) => {
      testimonial.classList.toggle('active', index === testimonialIndex);
    });
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  };

  selectButtons.forEach((button) => {
    const packageName = button.dataset.package;
    const packageSpeed = button.dataset.speed;
    const packagePrice = button.dataset.price;
    const text = encodeURIComponent(`Hi Power Net, I would like to select the ${packageName} package (${packageSpeed}) priced at ${packagePrice}. Please help me proceed.`);
    button.href = `https://wa.me/923185274327?text=${text}`;
    button.target = '_blank';
    button.rel = 'noreferrer';

    button.addEventListener('click', () => {
      selectButtons.forEach((item) => item.closest('.package-card')?.classList.remove('selected'));
      button.closest('.package-card')?.classList.add('selected');
    });
  });

  if (testimonials.length) {
    setInterval(rotateTestimonials, 5500);
    rotateTestimonials();
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', () => {
    updateNavbar();
    updateProgress();
    updateBackToTop();
    revealOnScroll();
  });

  revealOnScroll();
});
