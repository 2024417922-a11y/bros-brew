/* ============================================================
   Bros' Brew - Main JavaScript (Vanilla JS)
   Simple beginner-friendly features:
   1. Mobile menu toggle
   2. Menu category filter buttons
   3. Demo contact form validation
   4. Background rock-inspired music player (Web Audio API)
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

  // 4. BACKGROUND ROCK-INSPIRED MUSIC (WEB AUDIO API)
  // Generates a warm, copyright-free blues-rock instrumental loop with no external MP3 needed.
  const musicToggle = document.getElementById("music-toggle");
  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  if (musicToggle && AudioCtx) {
    const STORAGE_KEY = "brosBrewMusic";
    const STEP_KEY = "brosBrewMusicStep";

    let audioCtx = null;
    let masterGain = null;
    let loopTimer = null;
    let isPlaying = false;
    let stepIndex = Number(sessionStorage.getItem(STEP_KEY)) || 0;

    // Remember user's ON/OFF choice across pages (default: "on")
    const savedPref = sessionStorage.getItem(STORAGE_KEY);
    const wantsMusic = savedPref !== "off";

    // Simple 16-step (4-bar) warm blues-rock progression in A minor (frequencies in Hz)
    const bassLine = [
      110.0, 0, 110.0, 130.81,   // A2, A2, C3
      98.0,  0, 98.0,  110.0,    // G2, G2, A2
      87.31, 0, 87.31, 98.0,     // F2, F2, G2
      98.0,  0, 110.0, 123.47    // G2, A2, B2
    ];

    const chordRiffs = [
      [220.0, 329.63], null, [220.0, 329.63], null,  // A5 power chord
      [196.0, 293.66], null, [196.0, 293.66], null,  // G5 power chord
      [174.61, 261.63], null, [174.61, 261.63], null, // F5 power chord
      [196.0, 293.66], null, [220.0, 261.63], null   // G5 -> Am feel
    ];

    // Reveal the button only when JavaScript & Web Audio are available
    musicToggle.hidden = false;

    function updateButton() {
      musicToggle.setAttribute("aria-pressed", String(isPlaying));
      musicToggle.classList.toggle("is-playing", isPlaying);
      musicToggle.innerHTML = isPlaying ? "&#9835; Pause Music" : "&#9835; Play Music";
    }

    function ensureAudioContext() {
      if (!audioCtx) {
        audioCtx = new AudioCtx();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.22; // Soft background volume
        masterGain.connect(audioCtx.destination);
      }
    }

    function playTone(freq, duration, type, volume, cutoffHz) {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoffHz, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    function playKick() {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.19);
    }

    function playHat() {
      const now = audioCtx.currentTime;
      const bufferSize = Math.floor(audioCtx.sampleRate * 0.045);
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(5500, now);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      noise.start(now);
    }

    function playStep() {
      if (!audioCtx || audioCtx.state !== "running") return;

      const idx = stepIndex % bassLine.length;

      // Bass note
      if (bassLine[idx] > 0) {
        playTone(bassLine[idx], 0.34, "triangle", 0.32, 420);
      }

      // Warm rock guitar-style chord strum
      if (chordRiffs[idx]) {
        chordRiffs[idx].forEach(function (noteFreq) {
          playTone(noteFreq, 0.38, "sawtooth", 0.09, 950);
        });
      }

      // Subtle drum groove
      if (idx % 4 === 0) {
        playKick();
      } else if (idx % 2 === 1) {
        playHat();
      }

      stepIndex = (stepIndex + 1) % bassLine.length;
      sessionStorage.setItem(STEP_KEY, String(stepIndex));
    }

    function startMusic() {
      ensureAudioContext();
      audioCtx
        .resume()
        .then(function () {
          if (
            audioCtx.state === "running" &&
            !isPlaying &&
            !loopTimer &&
            sessionStorage.getItem(STORAGE_KEY) !== "off"
          ) {
            isPlaying = true;
            sessionStorage.setItem(STORAGE_KEY, "on");
            updateButton();
            playStep();
            loopTimer = window.setInterval(playStep, 300); // ~100 BPM eighth-note groove
          }
        })
        .catch(function () {
          // Browser blocked autoplay; first user interaction will start it.
        });
    }

    function stopMusic() {
      if (loopTimer) {
        window.clearInterval(loopTimer);
        loopTimer = null;
      }
      isPlaying = false;
      sessionStorage.setItem(STORAGE_KEY, "off");
      updateButton();
    }

    // Button click toggles music ON/OFF
    musicToggle.addEventListener("click", function () {
      removeFirstInteractionListeners();
      if (isPlaying) {
        stopMusic();
      } else {
        sessionStorage.setItem(STORAGE_KEY, "on");
        startMusic();
      }
    });

    // Autoplay fallback: start on first click, tap, or keypress anywhere on the page
    function handleFirstInteraction(event) {
      if (musicToggle.contains(event.target)) return;
      removeFirstInteractionListeners();
      if (sessionStorage.getItem(STORAGE_KEY) !== "off" && !isPlaying) {
        startMusic();
      }
    }

    function removeFirstInteractionListeners() {
      document.removeEventListener("click", handleFirstInteraction);
      document.removeEventListener("touchstart", handleFirstInteraction);
      document.removeEventListener("keydown", handleFirstInteraction);
    }

    updateButton();

    if (wantsMusic) {
      // Try starting immediately on load (works when browser allows autoplay)
      startMusic();

      // If browser blocks autoplay until user interacts, catch the first interaction
      document.addEventListener("click", handleFirstInteraction);
      document.addEventListener("touchstart", handleFirstInteraction);
      document.addEventListener("keydown", handleFirstInteraction);
    }
  }
});
