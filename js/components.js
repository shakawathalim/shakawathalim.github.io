/* =====================================================================
  COMPONENTS.JS — Dynamic Navbar & Footer Injection
  Injects the shared header + footer into every page automatically.
   ===================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
    Utility: determine root path (handles pages in root vs sub-folders)
  ------------------------------------------------------------------ */
  const ROOT = "./";

  /* ------------------------------------------------------------------
    Active-link helper: marks the correct nav link as active
  ------------------------------------------------------------------ */
  function setActiveLink() {
    const page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-nav .nav-link, .navbar-nav .dropdown-item").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const linkPage = href.split("/").pop().split("#")[0];
      if (linkPage === page) {
        
        // If it's a dropdown item, also highlight the parent toggle
        const parentDropdown = link.closest(".nav-item.dropdown");
        if (parentDropdown) {
          parentDropdown.querySelector(".nav-link.dropdown-toggle")?.classList.add("active");
        }
      }
    });
  }

  /* ------------------------------------------------------------------
    NAVBAR HTML
  ------------------------------------------------------------------ */
  function buildNavbar() {
    const base = "images/navlogo.png";
    return `
    <!-- ===================== SOCIAL SIDEBAR ===================== -->
    <div class="social-sidebar">
      <span class="social-text">Follow me</span>
      <span class="social-line"></span>
      <div class="social-icons">
        
        
        
        
      </div>
    </div>

    <!-- ===================== HEADER ===================== -->
    <header>
      <nav class="navbar navbar-expand-lg">
        <div class="container">
          <a class="navbar-brand" href="index.html#hero-section">
            <img src="${base}" alt="Muhammad Shakawat" />
          </a>

          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav m-auto mb-2 mb-lg-0">

              <li class="nav-item">
                <a class="nav-link" href="index.html#hero-section">Home</a>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="index.html#about-me">About Me</a>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="index.html#services-section">Services</a>
              </li>

              <!-- Insights Dropdown -->
              <li class="nav-item dropdown insights-dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  id="insightsDropdown"
                  role="button"
                  aria-expanded="false"
                >
                  Insights
                  <span class="dropdown-chevron">
                    <i class="fa-solid fa-chevron-down"></i>
                  </span>
                </a>
                <ul class="insights-menu" aria-labelledby="insightsDropdown">
                  <li>
                    <a class="dropdown-item" href="index.html#portfolio-section">
                      <span class="di-icon di-icon--portfolio">
                        <i class="fa-solid fa-briefcase"></i>
                      </span>
                      <span class="di-text">
                        <strong>Portfolio</strong>
                        <small>Featured projects</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="index.html#blog-section">
                      <span class="di-icon di-icon--blog">
                        <i class="fa-solid fa-newspaper"></i>
                      </span>
                      <span class="di-text">
                        <strong>Blog</strong>
                        <small>Articles &amp; deep dives</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="index.html#tutorials-section">
                      <span class="di-icon di-icon--tutorials">
                        <i class="fa-solid fa-circle-play"></i>
                      </span>
                      <span class="di-text">
                        <strong>Tutorials</strong>
                        <small>Videos &amp; guides</small>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item" href="index.html#faqs-section">
                      <span class="di-icon di-icon--faqs">
                        <i class="fa-solid fa-circle-question"></i>
                      </span>
                      <span class="di-text">
                        <strong>FAQs</strong>
                        <small>Common questions</small>
                      </span>
                    </a>
                  </li>
                </ul>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="index.html#contact-section">Contact</a>
              </li>

            </ul>

            <div class="navCTA">
              <a href="index.html#contact-section" class="btn btn-secondary">
                Let's bring your idea to life!
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>`;
  }

  /* ------------------------------------------------------------------
    FOOTER HTML
  ------------------------------------------------------------------ */
  function buildFooter() {
    const logo = "images/navlogo.png";
    return `
    <!-- ===================== FOOTER ===================== -->
    <footer class="site-footer">
      <div class="container">
        <div class="footer-top row g-4 g-lg-5">

          <!-- Brand Column -->
          <div class="col-lg-4">
            <a href="index.html#hero-section" class="footer-logo">
              <img src="${logo}" alt="Muhammad Shakawat" />
            </a>
            <p class="footer-desc">
              Building efficient, scalable web solutions that simplify workflows
              and help businesses grow online.
            </p>
            <div class="footer-social">
              <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              <a href="#" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
              <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="col-lg-2 col-md-4 col-6">
            <h4 class="footer-title">Quick Links</h4>
            <ul class="footer-links">
              <li><a href="index.html#hero-section">Home</a></li>
              <li><a href="index.html#about-me">About Me</a></li>
              <li><a href="index.html#services-section">Services</a></li>
              <li><a href="index.html#contact-section">Contact</a></li>
            </ul>
          </div>

          <!-- Insights Links -->
          <div class="col-lg-2 col-md-4 col-6">
            <h4 class="footer-title">Insights</h4>
            <ul class="footer-links">
              <li><a href="index.html#portfolio-section">Portfolio</a></li>
              <li><a href="index.html#blog-section">Blog</a></li>
              <li><a href="index.html#tutorials-section">Tutorials</a></li>
              <li><a href="index.html#faqs-section">FAQs</a></li>
            </ul>
          </div>

          <!-- Newsletter -->
          <div class="col-lg-4 col-md-4">
            <h4 class="footer-title">Newsletter</h4>
            <p class="footer-desc">Subscribe to get the latest tips and updates.</p>
            <form class="footer-newsletter" onsubmit="return false;">
              <input type="email" placeholder="Your email address" required />
              <button type="submit"><i class="fa-solid fa-paper-plane"></i></button>
            </form>
          </div>

        </div>

        <div class="footer-bottom">
          <p>&copy; 2026 Muhammad Shakawat. All rights reserved.</p>
          <a href="#" class="back-to-top" id="backToTop">
            <i class="fa-solid fa-arrow-up"></i>
          </a>
        </div>
      </div>
    </footer>`;
  }

  /* ------------------------------------------------------------------
    INJECT: prepend navbar before <main>, append footer after </main>
  ------------------------------------------------------------------ */
  function inject() {
    // Inject Navbar + Social Sidebar
    const navPlaceholder = document.getElementById("nav-placeholder");
    if (navPlaceholder) {
      navPlaceholder.outerHTML = buildNavbar();
    } else {
      // Fallback: insert before body's first child
      document.body.insertAdjacentHTML("afterbegin", buildNavbar());
    }

    // Inject Footer
    const footerPlaceholder = document.getElementById("footer-placeholder");
    if (footerPlaceholder) {
      footerPlaceholder.outerHTML = buildFooter();
    } else {
      document.body.insertAdjacentHTML("beforeend", buildFooter());
    }
  }

  /* ------------------------------------------------------------------
    DROPDOWN hover / click behaviour (desktop + mobile)
  ------------------------------------------------------------------ */
  function initDropdown() {
    const dropdowns = document.querySelectorAll(".insights-dropdown");

    dropdowns.forEach((dd) => {
      const menu = dd.querySelector(".insights-menu");
      const toggle = dd.querySelector(".dropdown-toggle");

      // Desktop: show on hover
      if (window.matchMedia("(min-width: 992px)").matches) {
        dd.addEventListener("mouseenter", () => {
          dd.classList.add("open");
        });
        dd.addEventListener("mouseleave", () => {
          dd.classList.remove("open");
        });
      }

      // Mobile & fallback: toggle on click
      toggle?.addEventListener("click", (e) => {
        e.preventDefault();
        dd.classList.toggle("open");
      });

      // Close when clicking outside
      document.addEventListener("click", (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove("open");
        }
      });
    });
  }

  /* ------------------------------------------------------------------
    SOCIAL SIDEBAR scroll effect (safe — only if hero exists)
  ------------------------------------------------------------------ */
  function initSocialSidebar() {
    const sidebar = document.querySelector(".social-sidebar");
    const hero = document.querySelector("#hero-section");

    if (!sidebar) return;

    if (!hero) {
      // Inner pages: always show sidebar
      sidebar.classList.add("active");
      return;
    }

    window.addEventListener("scroll", () => {
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      if (window.scrollY > heroBottom - 100) {
        sidebar.classList.add("active");
        sidebar.classList.remove("hide-left");
      } else {
        sidebar.classList.remove("active");
        sidebar.classList.add("hide-left");
      }
    });
  }

  /* ------------------------------------------------------------------
    BACK TO TOP
  ------------------------------------------------------------------ */
  function initBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------
    NAVBAR SCROLL — adds .scrolled class when page is scrolled
  ------------------------------------------------------------------ */
  function initNavbarScroll() {
    const nav = document.querySelector("nav.navbar");
    if (!nav) return;
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 60);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
    INIT — run after DOM is ready
  ------------------------------------------------------------------ */
  function init() {
    inject();
    setActiveLink();
    initDropdown();
    initSocialSidebar();
    initBackToTop();
    initNavbarScroll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
