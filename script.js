document.addEventListener('DOMContentLoaded', () => {
  // Language Selector Dropdown Interaction
  const langBtn = document.getElementById('lang-btn');
  const langDropdown = document.getElementById('lang-dropdown');
  const langSelectorContainer = document.querySelector('.lang-selector-container');
  const langText = document.querySelector('.lang-text');
  
  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = langSelectorContainer.classList.contains('open');
      if (isOpen) {
        closeLangDropdown();
      } else {
        openLangDropdown();
      }
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
      if (!langSelectorContainer.contains(e.target)) {
        closeLangDropdown();
      }
    });

    // Select language option
    const langOptions = document.querySelectorAll('.lang-option');
    langOptions.forEach(option => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        const langCode = option.getAttribute('data-lang');
        
        // Update active class
        langOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        
        // Update display text
        if (langText) {
          langText.textContent = langCode;
        }
        
        closeLangDropdown();
      });
    });
  }

  function openLangDropdown() {
    langSelectorContainer.classList.add('open');
    langDropdown.classList.add('show');
    langBtn.setAttribute('aria-expanded', 'true');
  }

  function closeLangDropdown() {
    langSelectorContainer.classList.remove('open');
    langDropdown.classList.remove('show');
    langBtn.setAttribute('aria-expanded', 'false');
  }

  // Navigation Links Active State Interaction
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Allow default link behavior, but update visual active state
      navItems.forEach(nav => nav.classList.remove('active'));
      
      // If there's an existing lightning icon, move it to the clicked link
      const lightningIcon = document.querySelector('.nav-lightning');
      
      item.classList.add('active');
      
      // Ensure the lightning icon is inside the active link
      if (lightningIcon && !item.contains(lightningIcon)) {
        lightningIcon.remove();
        item.prepend(lightningIcon);
      }
    });
  });

  // Entrance Animations for Premium Visual Presentation
  animateHero();
});

function animateHero() {
  const elementsToAnimate = [
    { el: document.getElementById('logo-link'), delay: 100 },
    { el: document.getElementById('nav-menu'), delay: 200 },
    { el: document.getElementById('lang-btn'), delay: 300 },
    { el: document.getElementById('badge-w'), delay: 400 },
    { el: document.getElementById('badge-nominee'), delay: 500 },
    { el: document.getElementById('hero-heading'), delay: 600 },
    { el: document.getElementById('btn-showreel'), delay: 750 },
    { el: document.getElementById('btn-about'), delay: 850 },
    { el: document.getElementById('gallery-left'), delay: 950 },
    { el: document.getElementById('gallery-center'), delay: 1050 },
    { el: document.getElementById('gallery-right'), delay: 1150 }
  ];

  // Set initial hidden state styles directly if not already handled
  elementsToAnimate.forEach(item => {
    if (item.el) {
      item.el.style.opacity = '0';
      
      let initialTransform = 'translateY(15px)';
      let finalTransform = 'translateY(0)';
      
      if (item.el.id === 'badge-nominee') {
        initialTransform = 'rotate(-90deg) translateY(10px)';
        finalTransform = 'rotate(-90deg) translateY(0)';
      } else if (item.el.id === 'gallery-center') {
        initialTransform = 'rotate(-5deg) translateY(15px)';
        finalTransform = 'rotate(-5deg) translateY(0)';
      }
      
      item.el.style.transform = initialTransform;
      item.el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      
      // Fade and slide in
      setTimeout(() => {
        item.el.style.opacity = '1';
        item.el.style.transform = finalTransform;
      }, item.delay);
    }
  });

  // Subtle glow animation transition
  const glows = document.querySelectorAll('.bg-glow');
  glows.forEach((glow, idx) => {
    glow.style.opacity = '0';
    setTimeout(() => {
      glow.style.opacity = '0.65';
    }, 400 + idx * 300);
  });
}
