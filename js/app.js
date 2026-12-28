// ===================== SOCIAL SIDEBAR SCROLL EFFECT =====================

const socialSidebar = document.querySelector(".social-sidebar");
const heroSection = document.querySelector("#hero-section");

window.addEventListener("scroll", () => {

    const heroBottom =
        heroSection.offsetTop + heroSection.offsetHeight;

    const scrollY = window.scrollY;

    // Show sidebar after hero section
    if (scrollY > heroBottom - 100) {

        socialSidebar.classList.add("active");
        socialSidebar.classList.remove("hide-left");

    } 
    
    // Hide sidebar inside hero section
    else {

        socialSidebar.classList.remove("active");
        socialSidebar.classList.add("hide-left");

    }

});

// ===================== EXPERTISE TABS =====================

const expertiseTabBtns = document.querySelectorAll(".expertise-tab-btn");
const expertiseTabPanes = document.querySelectorAll(".expertise-tab-pane");

if (expertiseTabBtns.length > 0) {
  expertiseTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");

      // Remove active class from all buttons and panes
      expertiseTabBtns.forEach((b) => b.classList.remove("active"));
      expertiseTabPanes.forEach((p) => p.classList.remove("active"));

      // Add active class to clicked button and corresponding pane
      btn.classList.add("active");
      const activePane = document.getElementById(tabId);
      if (activePane) {
        activePane.classList.add("active");
      }
    });
  });
}

// ===================== NEW EXPERTISE MODERN TABS =====================

const expertiseNavBtns = document.querySelectorAll(".expertise-nav-btn");
const expertiseTabPanels = document.querySelectorAll(".expertise-tab-panel");

if (expertiseNavBtns.length > 0) {
  expertiseNavBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.getAttribute("data-tab");

      // Remove active class from all buttons and panels
      expertiseNavBtns.forEach((b) => b.classList.remove("active"));
      expertiseTabPanels.forEach((p) => p.classList.remove("active"));

      // Add active class to clicked button and corresponding panel
      btn.classList.add("active");
      const activePanel = document.getElementById(tabId);
      if (activePanel) {
        activePanel.classList.add("active");
      }
    });
  });
}

// ===================== CONTACT FORM =====================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}

// ===================== SCROLL REVEAL ANIMATIONS =====================
const revealElements = document.querySelectorAll('.section-header, .about-panel-premium, .expertise-stat-item, .tutorial-card-new, .faq-item, .blog-card-new, .service-card-new, .portfolio-card-new');

if (revealElements.length > 0) {
  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

// ===================== FAQ ACCORDION (ONE AT A TIME) =====================
const faqDetails = document.querySelectorAll('.faq-item');

if (faqDetails.length > 0) {
  faqDetails.forEach(targetDetail => {
    targetDetail.addEventListener('click', () => {
      faqDetails.forEach(detail => {
        if (detail !== targetDetail) {
          detail.removeAttribute('open');
        }
      });
    });
  });
}

// ===================== NEW FAQ MODERN ACCORDION =====================
const faqAccordionTriggers = document.querySelectorAll('.faq-accordion-trigger');

if (faqAccordionTriggers.length > 0) {
  faqAccordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const accordionItem = trigger.closest('.faq-accordion-item');
      const isActive = accordionItem.classList.contains('faq-accordion-item--active');

      // Close all accordion items
      document.querySelectorAll('.faq-accordion-item').forEach(item => {
        item.classList.remove('faq-accordion-item--active');
      });

      // Open clicked item if it wasn't already active
      if (!isActive) {
        accordionItem.classList.add('faq-accordion-item--active');
      }
    });
  });
}

// ===================== ANIMATED COUNTERS =====================
const statCounters = document.querySelectorAll('.expertise-stat-num');

if (statCounters.length > 0) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const finalValText = target.innerText;
        const finalVal = parseInt(finalValText.replace(/[^0-9]/g, ''));
        const suffix = finalValText.replace(/[0-9]/g, '');
        
        if (!isNaN(finalVal)) {
          let startVal = 0;
          const duration = 2000;
          let stepTime = Math.abs(Math.floor(duration / finalVal));
          if (stepTime < 20) stepTime = 20; // max 50fps
          
          const timer = setInterval(() => {
            startVal += Math.ceil(finalVal / (duration / stepTime));
            if (startVal >= finalVal) {
              startVal = finalVal;
              clearInterval(timer);
            }
            target.innerText = startVal + suffix;
          }, stepTime);
        }
        
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statCounters.forEach(counter => counterObserver.observe(counter));
}

// ===================== BACK TO TOP BUTTON =====================
const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}