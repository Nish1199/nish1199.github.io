/* Portfolio site script — Nishit Patel
   Mobile nav toggle + Intersection Observer scroll-reveal animation.
   No external dependencies. */

(function () {
  "use strict";

  // ---------- Mobile navigation ----------
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.getElementById("nav-list");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navList.classList.toggle("open");
    });

    // Close the mobile menu when a link is clicked.
    navList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navList.classList.remove("open");
      });
    });
  }

  // ---------- Scroll reveal via Intersection Observer ----------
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
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    revealTargets.forEach(function (target) {
      observer.observe(target);
    });
  } else {
    // Fallback for browsers without IntersectionObserver: show everything.
    revealTargets.forEach(function (target) {
      target.classList.add("is-visible");
    });
  }

  // ---------- Footer year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();