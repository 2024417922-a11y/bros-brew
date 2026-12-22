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

  // 4. BACKGROUND SLOW ACOUSTIC-ROCK BALLAD (WEB AUDIO API)
  // Generates an original, copyright-free slow arpeggiated ballad loop with no external MP3 needed.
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

    // Original 4-bar ballad progression: Dm -> C -> Gm -> Asus4/A
    // 8 eighth-note steps per bar (32 steps total)
    const bars = [
      { bass: 146.83, pad: [220.0, 293.66, 349.23], arp: [220.0, 293.66, 349.23, 440.0, 349.23, 293.66, 329.63, 293.66] },
      { bass: 130.81, pad: [196.0, 261.63, 329.63], arp: [196.0, 261.63, 329.63, 392.0, 329.63, 261.63, 293.66, 261.63] },
      { bass: 98.0,   pad: [196.0, 233.08, 293.66], arp: [196.0, 233.08, 293.66, 392.0, 293.66, 233.08, 261.63, 233.08] },
      { bass: 110.0,  pad: [164.81, 220.0, 277.18], arp: [164.81, 220.0, 293.66, 277.18, 329.63, 277.18, 220.0, 164.81] }
    ];
    const TOTAL_STEPS = bars.length * 8;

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
        masterGain.gain.value = 0.28; // Warm, relaxed cafe volume
        masterGain.connect(audioCtx.destination);
      }
    }

    // Plucked acoustic-guitar-inspired note with gentle filter decay
    function playPluck(freq, duration, volume) {
      const now = audioCtx.currentTime;
      const oscA = audioCtx.createOscillator();
      const oscB = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      oscA.type = "triangle";
      oscA.frequency.setValueAtTime(freq, now);

      oscB.type = "sawtooth";
      oscB.frequency.setValueAtTime(freq, now);
      oscB.detune.setValueAtTime(3.5, now); // Subtle natural warmth

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1900, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + duration * 0.75);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + duration + 0.04);
      oscB.stop(now + duration + 0.04);
    }

    // Soft sustained bass note
    function playBass(freq, duration) {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(360, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.32, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.05);
    }

    // Gentle warm ambient pad chord for ballad depth
    function playPadChord(notes, duration) {
      const now = audioCtx.currentTime;
      notes.forEach(function (freq) {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.45);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + duration + 0.08);
      });
    }

    // Very soft deep pulse on beat 1 of each bar
    function playSoftPulse() {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(92, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.22);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + 0.28);
    }

    function playStep() {
      if (!audioCtx || audioCtx.state !== "running") return;

      const idx = stepIndex % TOTAL_STEPS;
      const bar = bars[Math.floor(idx / 8)];
      const beatInBar = idx % 8;

      if (beatInBar === 0) {
        playBass(bar.bass, 2.9);
        playPadChord(bar.pad, 3.2);
        playSoftPulse();
      } else if (beatInBar === 4) {
        playBass(bar.bass * 1.0, 1.5);
      }

      // Plucked arpeggio note rings smoothly into the next
      const accent = beatInBar === 0 || beatInBar === 3 ? 0.14 : 0.1;
      playPluck(bar.arp[beatInBar], 1.35, accent);

      stepIndex = (stepIndex + 1) % TOTAL_STEPS;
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
            loopTimer = window.setInterval(playStep, 420); // ~71 BPM slow rock ballad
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
