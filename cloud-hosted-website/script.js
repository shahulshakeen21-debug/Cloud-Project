/* ==========================================================================
   Mohammed Shakeen S. — Understated Engineering Portfolio
   Vanilla JavaScript | Zero dependencies | Static S3 ready
   ========================================================================== */

(function () {
  "use strict";

  // 1. Mobile navigation toggle
  var navToggle = document.getElementById("nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function setMenuOpen(isOpen) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
  }

  // 2. Active navigation link indicator on scroll
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");

  function updateActiveNav(sectionId) {
    var mappedId = sectionId === "education" ? "journey" : sectionId;
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute("href") === "#" + mappedId;
      link.classList.toggle("active", isMatch);
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            updateActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  // 3. Restrained reveal animations (respects prefers-reduced-motion)
  var revealElements = document.querySelectorAll(".reveal");
  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  // 4. Project detail modal (factual content only)
  var projectDetails = {
    s3: {
      kicker: "PROJECT 01 — CLOUD HOSTING",
      title: "Cloud-Hosted Website",
      summary:
        "A static portfolio website hosted using Amazon S3, demonstrating cloud storage, static website deployment and access management.",
      stack: "HTML / CSS / JavaScript / AWS S3",
      points: [
        "Built without a backend server, database, or build process.",
        "Uses relative asset paths with index.html as the S3 entry document.",
        "Documented in README.md with S3 bucket creation, policy setup, testing, and cleanup."
      ],
      note: "Placeholder: Add your live S3 website endpoint URL and repository link after deployment."
    },
    "digital-twin": {
      kicker: "PROJECT 02 — ACADEMIC",
      title: "AI/ML Digital Twin for EHV Substation",
      summary:
        "An academic project exploring machine learning and digital twin concepts for electrical substation monitoring.",
      stack: "Python / FastAPI / Machine Learning",
      points: [
        "Explores combining a FastAPI service layer with machine learning models in Python.",
        "Focused on conceptual monitoring workflows for electrical substations."
      ],
      note: "Placeholder: Add repository link and verified documentation when published."
    },
    aegis: {
      kicker: "PROJECT 03 — COLLABORATIVE",
      title: "Aegis-TRACE",
      summary:
        "A collaborative AI-powered cybersecurity project.",
      stack: "AI / Cybersecurity / Team Project",
      points: [
        "Team-based exploration of AI-powered cybersecurity concepts."
      ],
      note: "Placeholder: Add team repository link and specific verified details when available."
    }
  };

  var modalBackdrop = document.getElementById("project-modal");
  var modalKicker = document.getElementById("modal-kicker");
  var modalTitle = document.getElementById("modal-title");
  var modalSummary = document.getElementById("modal-summary");
  var modalStack = document.getElementById("modal-stack");
  var modalPoints = document.getElementById("modal-points");
  var modalNote = document.getElementById("modal-note");
  var modalCloseBtn = document.getElementById("modal-close-btn");
  var modalDoneBtn = document.getElementById("modal-done-btn");
  var projectTriggers = document.querySelectorAll("[data-project]");
  var lastFocused = null;

  function openModal(key) {
    var data = projectDetails[key];
    if (!data || !modalBackdrop) return;

    lastFocused = document.activeElement;
    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalStack.textContent = data.stack;
    modalNote.textContent = data.note;

    modalPoints.innerHTML = "";
    data.points.forEach(function (pt) {
      var li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  projectTriggers.forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-project"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (event) {
      if (event.target === modalBackdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
      setMenuOpen(false);
    }
  });

  // 5. Copy email address helper
  var copyBtn = document.getElementById("copy-email-btn");
  var copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-copy") || "";
      if (!email) return;

      function showToast(msg) {
        copyFeedback.textContent = msg;
        window.setTimeout(function () {
          copyFeedback.textContent = "";
        }, 2400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showToast("Email copied to clipboard.");
          })
          .catch(function () {
            showToast("Please copy the email manually.");
          });
      } else {
        showToast("Please copy the email manually.");
      }
    });
  }
})();
