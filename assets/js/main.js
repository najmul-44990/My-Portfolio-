/* =========================================================
   Najmul Haque — Portfolio interactions
   Progressive enhancement: the site is readable without JS.
   ========================================================= */

(function () {
  "use strict";

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Current year */
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* Reveal on scroll (only when JS is active, so content stays visible without it) */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  function revealAll() {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  if (!("IntersectionObserver" in window) || reducedMotion.matches) {
    revealAll();
  } else {
    root.classList.add("reveal-ready");

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  }

  /* Header state */
  var header = document.getElementById("site-header");
  var toTop = document.getElementById("to-top");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", y > 12);
    }

    if (toTop) {
      toTop.classList.toggle("is-visible", y > 600);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  var desktopQuery = window.matchMedia("(min-width: 961px)");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

    if (open) {
      mobileMenu.classList.add("is-open");
    } else {
      mobileMenu.classList.remove("is-open");
    }
  }

  function closeMobileMenu() {
    if (menuToggle && mobileMenu) setMenu(false);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenu(!isOpen);
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (!mobileMenu.classList.contains("is-open")) return;
      if (!event.target.closest(".site-header")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    desktopQuery.addEventListener("change", function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* Section navigation: close the menu first, then scroll to the heading. */
  var navAnchors = Array.prototype.slice.call(
    document.querySelectorAll('.site-header a[href^="#"]')
  );

  function scrollTargetFor(hash) {
    var section = document.querySelector(hash);
    if (!section) return null;
    return section.querySelector(".section-head") || section;
  }

  function revealSection(section) {
    if (!section) return;

    Array.prototype.forEach.call(section.querySelectorAll("[data-reveal]"), function (item) {
      item.classList.add("is-visible");
    });
  }

  navAnchors.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var hash = link.getAttribute("href");
      if (!hash || hash === "#" || hash.charAt(0) !== "#") return;

      var target = scrollTargetFor(hash);
      if (!target) return;

      event.preventDefault();
      closeMobileMenu();

      target.classList.add("is-targeting");
      revealSection(target.closest("section") || target);
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });

      window.setTimeout(function () {
        target.classList.remove("is-targeting");
      }, 800);

      if (window.location.hash !== hash) {
        try {
          history.pushState(null, "", hash);
        } catch (error) {
          /* Ignore history errors (for example, some file:// contexts). */
        }
      }

      var heading = target.matches("h2") ? target : target.querySelector("h2") || target.querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  });

  if (location.hash) {
    var initialTarget = scrollTargetFor(location.hash);
    if (initialTarget) {
      window.addEventListener("load", function () {
        revealSection(initialTarget.closest("section") || initialTarget);
        requestAnimationFrame(function () {
          initialTarget.scrollIntoView({
            behavior: reducedMotion.matches ? "auto" : "smooth",
            block: "start"
          });
        });
      });
    }
  }

  /* Scrollspy */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".desktop-nav a"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function updateActiveSection() {
    if (!sections.length) return;

    var marker = window.scrollY + (header ? header.offsetHeight : 74) + 120;
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.offsetTop <= marker) {
        current = section;
      }
    });

    navLinks.forEach(function (link) {
      if (current && link.getAttribute("href") === "#" + current.id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  updateActiveSection();

  /* Back to top */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  /* Contact form: validation only, no fake submission */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var contactEmail = "your.email@example.com";

  if (form && status) {
    var fields = {
      name: {
        input: form.querySelector("#name"),
        error: form.querySelector("#name-error"),
        validate: function (value) {
          return value.trim().length >= 2;
        },
        message: "Please enter your name (at least 2 characters)."
      },
      email: {
        input: form.querySelector("#email"),
        error: form.querySelector("#email-error"),
        validate: function (value) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
        },
        message: "Please enter a valid email address."
      },
      subject: {
        input: form.querySelector("#subject"),
        error: form.querySelector("#subject-error"),
        validate: function (value) {
          return value.trim().length >= 3;
        },
        message: "Please add a subject (at least 3 characters)."
      },
      message: {
        input: form.querySelector("#message"),
        error: form.querySelector("#message-error"),
        validate: function (value) {
          return value.trim().length >= 10;
        },
        message: "Please write a message (at least 10 characters)."
      }
    };

    function setError(key, message) {
      var field = fields[key];
      if (!field) return;

      field.input.setAttribute("aria-invalid", "true");
      field.error.textContent = message;
    }

    function clearError(key) {
      var field = fields[key];
      if (!field) return;

      field.input.removeAttribute("aria-invalid");
      field.error.textContent = "";
    }

    function validateField(key) {
      var field = fields[key];
      if (!field) return true;

      if (field.validate(field.input.value)) {
        clearError(key);
        return true;
      }

      setError(key, field.message);
      return false;
    }

    Object.keys(fields).forEach(function (key) {
      var field = fields[key];

      field.input.addEventListener("blur", function () {
        validateField(key);
      });

      field.input.addEventListener("input", function () {
        if (field.input.getAttribute("aria-invalid") === "true") {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;

      Object.keys(fields).forEach(function (key) {
        var valid = validateField(key);
        if (!valid && !firstInvalid) {
          firstInvalid = fields[key].input;
        }
      });

      if (firstInvalid) {
        status.textContent = "";
        status.classList.remove("is-info");
        firstInvalid.focus();
        return;
      }

      status.textContent =
        "This form isn't connected to an inbox yet. Please email " +
        contactEmail +
        " for a reply.";
      status.classList.add("is-info");
    });
  }
})();
