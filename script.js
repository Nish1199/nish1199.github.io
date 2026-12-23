/* Portfolio site script — Nishit Patel
   Spotlight cursor follow, scroll-spy navigation, and scroll-reveal fade-in.
   Plain JavaScript, no libraries. */

(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;

  // ---------- Soft radial spotlight follows cursor (pointer devices only) ----------
  if (isFinePointer && !prefersReducedMotion) {
    const body = document.body;
    document.addEventListener(
      "mousemove",
      function (event) {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;
        body.style.setProperty("--spot-x", x + "%");
        body.style.setProperty("--spot-y", y + "%");
      },
      { passive: true }
    );
  }

  // ---------- Scroll-spy navigation ----------
  const navItems = Array.from(document.querySelectorAll(".nav-item"));
  const sectionsById = {};
  navItems.forEach(function (item) {
    const href = item.getAttribute("href");
    if (href && href.startsWith("#")) {
      sectionsById[href.slice(1)] = { item: item, section: document.getElementById(href.slice(1)) };
    }
  });

  function updateActiveNav() {
    if (!navItems.length) return;
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
    const threshold = 140;

    let activeId = null;
    Object.keys(sectionsById).forEach(function (id) {
      const entry = sectionsById[id];
      if (!entry.section) return;
      const rect = entry.section.getBoundingClientRect();
      const top = rect.top + scrollPos;
      const bottom = top + entry.section.offsetHeight;
      if (scrollPos + threshold >= top && scrollPos < bottom) {
        activeId = id;
      }
    });

    // Fallback: About when at the very top.
    if (scrollPos < threshold && sectionsById["about"]) activeId = "about";

    navItems.forEach(function (item) {
      const id = item.getAttribute("href").slice(1);
      if (id === activeId) {
        item.classList.add("is-active");
      } else {
        item.classList.remove("is-active");
      }
    });
  }

  if (navItems.length) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  // ---------- Scroll-reveal fade-in ----------
  const revealTargets = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealTargets.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    revealTargets.forEach(function (target) {
      observer.observe(target);
    });
  } else {
    revealTargets.forEach(function (target) {
      target.classList.add("is-visible");
    });
  }

  // Respect reduced motion: skip fade-in
  if (prefersReducedMotion) {
    revealTargets.forEach(function (target) {
      target.classList.add("is-visible");
      target.style.transition = "none";
      target.style.opacity = "1";
      target.style.transform = "none";
    });
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
