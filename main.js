// Adopt Me — main.js

// Navbar scroll shadow
const navbar = document.getElementById('navbar') || document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 8) {
      navbar.style.boxShadow = '0 4px 20px rgba(14,77,31,0.15)';
    } else {
      navbar.style.boxShadow = '0 2px 12px rgba(14,77,31,0.06)';
    }
  });
}

// Mobile hamburger: toggle nav-center visibility
const hamburger = document.getElementById('hamburger');
if (hamburger) {
  hamburger.addEventListener('click', () => {
    const nc = document.querySelector('.nav-center');
    if (!nc) return;
    const isOpen = nc.style.display === 'flex';
    nc.style.display = isOpen ? 'none' : 'flex';
    nc.style.position = 'absolute';
    nc.style.top = '64px';
    nc.style.left = '0';
    nc.style.right = '0';
    nc.style.background = '#fff';
    nc.style.flexDirection = 'column';
    nc.style.padding = '12px 24px';
    nc.style.borderBottom = '1.5px solid rgba(14,77,31,0.12)';
    nc.style.zIndex = '300';
  });
}

// Animate pet cards on scroll (intersection observer)
const cards = document.querySelectorAll('.pet-card, .process-card, .article-card');
if ('IntersectionObserver' in window && cards.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease, box-shadow 0.2s ease';
    observer.observe(card);
  });
}
