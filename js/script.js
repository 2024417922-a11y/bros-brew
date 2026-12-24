/* ============================================================
   Bros' Brew - Main JavaScript (Vanilla JS)
   Simple beginner-friendly features:
   1. Mobile menu toggle
   2. Menu category filter buttons
   3. Demo contact form validation
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  // 1. MOBILE MENU TOGGLE
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. MENU CATEGORY FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-item");

  if (filterButtons.length > 0 && menuCards.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const selectedCategory = button.getAttribute("data-filter");

        // Update active button state
        filterButtons.forEach(function (btn) {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Show or hide menu cards
        menuCards.forEach(function (card) {
          const itemCategory = card.getAttribute("data-category");
          if (selectedCategory === "all" || itemCategory === selectedCategory) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // 3. CONTACT FORM VALIDATION (DEMO ONLY)
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const messageError = document.getElementById("message-error");
      const formSuccess = document.getElementById("form-success");

      // Clear previous error messages
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formSuccess.classList.add("hidden");

      let isValid = true;

      if (nameInput.value.trim().length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Message must be at least 10 characters long.";
        isValid = false;
      }

      if (isValid) {
        formSuccess.textContent =
          "Thanks, " +
          nameInput.value.trim() +
          "! This is a demo form only — no message was sent to any server.";
        formSuccess.classList.remove("hidden");
        contactForm.reset();
      }
    });
  }

  // 4. VISITOR COUNTER (Global counter API with localStorage fallback)
  const visitorBadge = document.querySelector(".visitor-badge");
  const visitorCountEl = document.getElementById("visitor-count");

  if (visitorBadge && visitorCountEl) {
    const SESSION_FLAG = "brosBrewVisited";
    const SESSION_COUNT = "brosBrewVisitorCount";
    const LOCAL_COUNT = "brosBrewLocalVisits";
    const HIT_URL = "https://abacus.jasoncameron.dev/hit/bros-brew-2026/visits";
    const GET_URL = "https://abacus.jasoncameron.dev/get/bros-brew-2026/visits";

    function showCount(count) {
      visitorCountEl.textContent = Number(count).toLocaleString("en-US");
      visitorBadge.hidden = false;
    }

    function useLocalFallback(alreadyVisited) {
      let localCount = Number(localStorage.getItem(LOCAL_COUNT)) || 0;
      if (!alreadyVisited) {
        localCount += 1;
        localStorage.setItem(LOCAL_COUNT, String(localCount));
        sessionStorage.setItem(SESSION_FLAG, "1");
      }
      sessionStorage.setItem(SESSION_COUNT, String(localCount));
      showCount(localCount);
    }

    const alreadyVisited = sessionStorage.getItem(SESSION_FLAG) === "1";
    const cachedCount = sessionStorage.getItem(SESSION_COUNT);

    if (alreadyVisited && cachedCount) {
      showCount(cachedCount);
    } else {
      const endpoint = alreadyVisited ? GET_URL : HIT_URL;
      fetch(endpoint)
        .then(function (res) {
          if (!res.ok) throw new Error("Counter API error");
          return res.json();
        })
        .then(function (data) {
          if (typeof data.value === "number") {
            sessionStorage.setItem(SESSION_FLAG, "1");
            sessionStorage.setItem(SESSION_COUNT, String(data.value));
            showCount(data.value);
          } else {
            useLocalFallback(alreadyVisited);
          }
        })
        .catch(function () {
          useLocalFallback(alreadyVisited);
        });
    }
  }
});
