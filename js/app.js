(function () {
  "use strict";

  const WEDDING_TARGET_ISO = "2026-12-21T11:00:00+05:30";

  const LANDING_PETALS = [
    { x: "2%", size: 22, rotate: -20, opacity: 0.75 },
    { x: "9%", size: 18, rotate: 35, opacity: 0.65 },
    { x: "16%", size: 24, rotate: -45, opacity: 0.7 },
    { x: "23%", size: 16, rotate: 70, opacity: 0.6 },
    { x: "30%", size: 20, rotate: -10, opacity: 0.75 },
    { x: "37%", size: 22, rotate: 50, opacity: 0.65 },
    { x: "44%", size: 18, rotate: -65, opacity: 0.7 },
    { x: "51%", size: 26, rotate: 25, opacity: 0.75 },
    { x: "58%", size: 16, rotate: -40, opacity: 0.6 },
    { x: "65%", size: 24, rotate: 60, opacity: 0.7 },
    { x: "72%", size: 20, rotate: -15, opacity: 0.75 },
    { x: "79%", size: 18, rotate: 45, opacity: 0.65 },
    { x: "86%", size: 22, rotate: -30, opacity: 0.7 },
    { x: "93%", size: 20, rotate: 55, opacity: 0.65 },
    { x: "5%", size: 14, rotate: 80, opacity: 0.5 },
    { x: "19%", size: 15, rotate: -55, opacity: 0.5 },
    { x: "33%", size: 14, rotate: 30, opacity: 0.45 },
    { x: "48%", size: 16, rotate: -70, opacity: 0.5 },
    { x: "62%", size: 14, rotate: 40, opacity: 0.45 },
    { x: "76%", size: 15, rotate: -25, opacity: 0.5 },
    { x: "90%", size: 14, rotate: 65, opacity: 0.45 }
  ];

  const HERO_PETALS = [
    { targetX: "5%", targetY: "20%", size: 34, rotate: -25, opacity: 0.45 },
    { targetX: "88%", targetY: "18%", size: 28, rotate: 140, opacity: 0.4 },
    { targetX: "3%", targetY: "35%", size: 30, rotate: 80, opacity: 0.4 },
    { targetX: "92%", targetY: "32%", size: 26, rotate: -60, opacity: 0.35 },
    { targetX: "2%", targetY: "54%", size: 32, rotate: -110, opacity: 0.3 },
    { targetX: "90%", targetY: "58%", size: 26, rotate: 170, opacity: 0.3 }
  ];

  const hasGsap = () => typeof window.gsap !== "undefined";

  // ── 1. Guest Name Personalization (?to=Name) ──
  function initGuestPersonalization() {
    const params = new URLSearchParams(window.location.search);
    const rawTo = params.get("to");
    const guestPill = document.getElementById("guestGreetingPill");
    if (rawTo && rawTo.trim() && guestPill) {
      guestPill.textContent = "Cordially Inviting: " + rawTo.trim();
      guestPill.hidden = false;
    }
  }

  // ── 2. Audio Controller ──
  function initAudio() {
    const audioEl = document.getElementById("ceBgAudio");
    const toggleBtn = document.getElementById("ceMusicBtn");
    const labelEl = document.getElementById("ceMusicLabel");
    let pausedByVideo = false;

    function updateUi(playing) {
      if (!toggleBtn || !labelEl) return;
      toggleBtn.classList.toggle("ce-music--playing", playing);
      labelEl.textContent = playing ? "Sound On" : "Sound Off";
      toggleBtn.setAttribute("aria-label", playing ? "Mute music" : "Play music");
    }

    if (audioEl) {
      audioEl.volume = 0.5;
      audioEl.addEventListener("play", () => updateUi(true));
      audioEl.addEventListener("pause", () => updateUi(false));
    }

    if (toggleBtn && audioEl) {
      toggleBtn.addEventListener("click", () => {
        pausedByVideo = false;
        if (audioEl.paused) audioEl.play().catch(() => {});
        else audioEl.pause();
      });
    }

    return {
      start() {
        if (toggleBtn) toggleBtn.classList.add("ce-music--visible");
        if (audioEl) {
          audioEl.play().catch(() => updateUi(false));
        }
      },
      pauseForVideo() {
        if (audioEl && !audioEl.paused) {
          pausedByVideo = true;
          audioEl.pause();
        }
      },
      resumeAfterVideo() {
        if (audioEl && pausedByVideo) {
          pausedByVideo = false;
          audioEl.play().catch(() => {});
        }
      }
    };
  }

  // ── 3. Floating Ambient Petals & Bokeh Particles ──
  function initFallingPetalsAndBokeh() {
    const container = document.getElementById("cePetalsLayer");
    if (!container) return;

    const specs = [];
    for (let i = 0; i < 18; i++) {
      const img = document.createElement("img");
      img.src = "assets/scatter-petal-1.png";
      img.alt = "";
      img.className = "ce-petal";
      const x = 5 + Math.random() * 90;
      const size = 18 + Math.random() * 20;
      const rot = Math.random() * 360;
      img.style.left = x + "%";
      img.style.width = size + "px";
      img.style.transform = "rotate(" + rot + "deg)";
      container.appendChild(img);

      specs.push({
        el: img,
        opacity: 0.25 + Math.random() * 0.32,
        delay: 1.2 * i + Math.random() * 2,
        fallDur: 12 + Math.random() * 10,
        swayAmp: 25 + Math.random() * 45,
        swayDur: 3 + Math.random() * 3,
        tumble: 90 + Math.random() * 180
      });
    }

    const bokehs = [];
    for (let j = 0; j < 10; j++) {
      const dot = document.createElement("span");
      dot.className = "ce-bokeh-dot";
      const size = 14 + Math.random() * 24;
      dot.style.width = size + "px";
      dot.style.height = size + "px";
      dot.style.left = 5 + Math.random() * 90 + "%";
      dot.style.top = 10 + Math.random() * 80 + "%";
      dot.style.opacity = "0";
      container.appendChild(dot);
      bokehs.push(dot);
    }

    if (!hasGsap()) return;
    specs.forEach((p) => {
      window.gsap.fromTo(
        p.el,
        { y: "-10vh", opacity: 0 },
        {
          y: "110vh",
          opacity: p.opacity,
          rotation: "+=" + p.tumble,
          duration: p.fallDur,
          delay: p.delay,
          repeat: -1,
          ease: "none",
          onRepeat: () => {
            window.gsap.set(p.el, { left: 5 + Math.random() * 90 + "%" });
          }
        }
      );
      window.gsap.to(p.el, {
        x: "+=" + p.swayAmp,
        duration: p.swayDur,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: p.delay
      });
    });

    bokehs.forEach((dot, idx) => {
      window.gsap.to(dot, {
        y: "-=" + (30 + Math.random() * 55),
        x: "+=" + ((idx % 2 === 0 ? 1 : -1) * (15 + Math.random() * 22)),
        opacity: 0.4 + Math.random() * 0.3,
        duration: 4 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: idx * 0.45
      });
    });
  }

  // ── 4. Populate Hero & Shelf Petals ──
  function initHeroPetalElements() {
    const heroLayer = document.getElementById("ceHeroPetals");
    if (heroLayer) {
      HERO_PETALS.forEach((p) => {
        const img = document.createElement("img");
        img.src = "assets/scatter-petal-1.png";
        img.alt = "";
        img.className = "ce-hero-petal";
        img.style.left = p.targetX;
        img.style.width = p.size + "px";
        img.style.transform = "rotate(" + (p.rotate - 60) + "deg)";
        heroLayer.appendChild(img);
      });
    }

    const shelf = document.getElementById("cePetalShelf");
    if (shelf) {
      LANDING_PETALS.forEach((p) => {
        const img = document.createElement("img");
        img.src = "assets/scatter-petal-1.png";
        img.alt = "";
        img.className = "ce-hero__landing-petal";
        img.style.left = p.x;
        img.style.width = p.size + "px";
        img.style.opacity = "0";
        img.style.transform = "rotate(" + p.rotate + "deg)";
        shelf.appendChild(img);
      });
    }
  }

  // ── 5. Hero Entrance & Rich ScrollTrigger Animations ──
  function playHeroAndScrollAnimations() {
    if (!hasGsap()) return;
    const gsap = window.gsap;
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
      gsap.to(".ce-scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25
        }
      });
    }

    gsap.to(".ce-hero__floral-corner--tl", {
      rotation: 2.2,
      y: 4,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    gsap.to(".ce-hero__floral-corner--tr", {
      rotation: -2.2,
      y: 4,
      duration: 4.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    gsap.set(".ce-hero__content-top", { y: 110, opacity: 0 });
    gsap.set(".ce-hero__aisle-bg", { scale: 1.07, opacity: 0.7 });
    gsap.set(".ce-hero__content-bottom", { y: 95, opacity: 0 });

    tl.to(".ce-hero__content-top", { y: 0, opacity: 1, duration: 1.7, ease: "power3.out" }, 0.12);
    tl.from(".ce-hero__cross", { scale: 0.7, opacity: 0, duration: 1.2, ease: "back.out(1.6)" }, 0.18);
    tl.from(".ce-hero__names", { letterSpacing: "0.06em", opacity: 0, duration: 1.35, ease: "expo.out" }, 0.42);
    tl.to(".ce-hero__aisle-bg", { scale: 1, opacity: 1, duration: 2.1, ease: "power2.out" }, 0.22);
    tl.to(".ce-hero__content-bottom", { y: 0, opacity: 1, duration: 1.7, ease: "power3.out" }, 0.7);

    document.querySelectorAll(".ce-hero-petal").forEach((el, idx) => {
      const cfg = HERO_PETALS[idx];
      if (!cfg) return;
      const delay = 0.65 + 0.35 * idx;
      const dur = 2.6 + Math.random();
      const dir = idx % 2 === 0 ? 1 : -1;
      tl.fromTo(el, { top: "-8%", opacity: 0 }, { top: cfg.targetY, opacity: cfg.opacity, duration: dur, ease: "power1.out" }, delay);
      tl.fromTo(el, { x: 40 * dir }, { x: -15 * dir, duration: dur, ease: "sine.inOut" }, delay);
      tl.fromTo(el, { rotation: cfg.rotate - 80 }, { rotation: cfg.rotate, duration: dur, ease: "power1.out" }, delay);
    });

    document.querySelectorAll(".ce-hero__landing-petal").forEach((el, idx) => {
      const cfg = LANDING_PETALS[idx];
      if (!cfg) return;
      const delay = 2.1 + 0.14 * idx;
      const dur = 1.6 + Math.random() * 0.8;
      const dir = idx % 2 === 0 ? 1 : -1;
      tl.fromTo(
        el,
        { y: -(300 + 150 * Math.random()), opacity: 0, rotation: cfg.rotate - 90 * dir },
        { y: 0, opacity: cfg.opacity, rotation: cfg.rotate, duration: dur, ease: "power1.in" },
        delay
      );
      tl.fromTo(el, { x: dir * (22 + 22 * Math.random()) }, { x: 0, duration: dur, ease: "sine.inOut" }, delay);
      tl.fromTo(el, { scaleY: 1 }, { scaleY: 0.85, duration: 0.14, ease: "power2.in" }, delay + dur - 0.14);
      tl.to(el, { scaleY: 1, duration: 0.3, ease: "elastic.out(1, 0.5)" }, delay + dur);
    });

    gsap.to(".ce-hero__aisle-bg", {
      scale: 1.025,
      duration: 14,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2.5
    });

    if (typeof window.ScrollTrigger === "undefined") return;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.to(".ce-scroll-cue", {
      opacity: 0,
      y: 10,
      scrollTrigger: { trigger: ".ce-hero__cta", start: "top 75%", end: "top 55%", scrub: true }
    });

    // Blessed Union
    gsap.from(".ce-blessed__title", {
      clipPath: "inset(100% 0% 0% 0%)",
      y: 24,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-blessed__content", start: "top 86%", once: true }
    });
    gsap.from(".ce-blessed__subtitle", {
      clipPath: "inset(100% 0% 0% 0%)",
      opacity: 0,
      duration: 1,
      delay: 0.25,
      ease: "power4.out",
      scrollTrigger: { trigger: ".ce-blessed__content", start: "top 86%", once: true }
    });
    gsap.utils.toArray(".ce-blessed__family").forEach((el, idx) => {
      gsap.from(el, {
        x: idx === 0 ? -50 : 50,
        opacity: 0,
        filter: "blur(8px)",
        duration: 1.1,
        delay: 0.15 * idx,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ce-blessed__families", start: "top 86%", once: true }
      });
    });
    gsap.from(".ce-blessed__amp", {
      scale: 0,
      rotation: -180,
      duration: 0.9,
      delay: 0.25,
      ease: "back.out(1.7)",
      scrollTrigger: { trigger: ".ce-blessed__families", start: "top 86%", once: true }
    });
    gsap.from(".ce-blessed__hosts-card", {
      y: 34,
      opacity: 0,
      filter: "blur(6px)",
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-blessed__hosts-card", start: "top 88%", once: true }
    });

    // Celebration Timeline
    gsap.from(".ce-details__header", {
      clipPath: "inset(100% 0% 0% 0%)",
      filter: "blur(10px)",
      opacity: 0,
      duration: 1.25,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-details__header", start: "top 86%", once: true }
    });
    gsap.from(".ce-details__dots", {
      scale: 1.08,
      opacity: 0,
      duration: 2.2,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-details__header", start: "top 86%", once: true }
    });

    ScrollTrigger.batch(".ce-event-card", {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { y: 44, rotateX: 10, opacity: 0, transformOrigin: "center top" },
          { y: 0, rotateX: 0, opacity: 1, duration: 1, stagger: 0.16, ease: "expo.out", clearProps: "rotateX,transformOrigin" }
        );
      },
      start: "top 88%",
      once: true
    });

    gsap.utils.toArray(".ce-event-card__image").forEach((img) => {
      gsap.to(img, {
        y: -18,
        ease: "none",
        scrollTrigger: { trigger: img.closest(".ce-event-card"), start: "top bottom", end: "bottom top", scrub: 1.8 }
      });
    });

    gsap.utils.toArray(".ce-event-card__icon-badge").forEach((badge, idx) => {
      gsap.from(badge, {
        scale: 0,
        opacity: 0,
        duration: 0.45,
        ease: "back.out(2.2)",
        delay: 0.16 * idx + 0.35,
        scrollTrigger: { trigger: badge.closest(".ce-event-card"), start: "top 88%", once: true }
      });
    });

    gsap.utils.toArray(".ce-event-card__shimmer").forEach((shimmer, idx) => {
      gsap.to(shimmer, {
        x: "210%",
        duration: 0.75,
        ease: "power2.in",
        delay: 0.16 * idx + 0.25,
        scrollTrigger: { trigger: shimmer.closest(".ce-event-card"), start: "top 88%", once: true }
      });
    });

    // Dual Venue Google Maps Cards
    gsap.from(".ce-venue__header", {
      y: 30,
      opacity: 0,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-venue", start: "top 84%", once: true }
    });
    ScrollTrigger.batch(".ce-venue__card", {
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { y: 40, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.05, stagger: 0.18, ease: "expo.out" }
        );
      },
      start: "top 88%",
      once: true
    });

    // Wedding Video Section
    gsap.from(".ce-video__header", {
      y: 30,
      opacity: 0,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-video", start: "top 84%", once: true }
    });
    gsap.from(".ce-video__frame-wrap", {
      y: 40,
      scale: 0.96,
      opacity: 0,
      filter: "blur(6px)",
      duration: 1.2,
      delay: 0.15,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-video__frame-wrap", start: "top 86%", once: true }
    });

    // Footer
    gsap.from(".ce-footer__names", {
      y: 28,
      opacity: 0,
      filter: "blur(8px)",
      duration: 1.2,
      delay: 0.1,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-footer", start: "top 86%", once: true }
    });
    gsap.from(".ce-footer__verse", {
      clipPath: "inset(100% 0 0 0)",
      opacity: 0,
      duration: 1.15,
      delay: 0.28,
      ease: "expo.out",
      scrollTrigger: { trigger: ".ce-footer", start: "top 86%", once: true }
    });
  }

  // ── 6. Smooth Scrolling (Lenis) ──
  function initSmoothScroll() {
    if (typeof window.Lenis === "undefined") return;
    const lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      touchMultiplier: 1.5
    });

    if (hasGsap() && typeof window.ScrollTrigger !== "undefined") {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
      requestAnimationFrame(() => window.ScrollTrigger.refresh());
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // ── 7. 3D P & M Wax-Seal Envelope Overlay ──
  function initEnvelopeOverlay(audioCtrl) {
    const overlay = document.getElementById("ceEnvOverlay");
    const flapWrap = document.getElementById("ceEnvFlapWrap");
    const innerCard = document.getElementById("ceEnvInnerCard");
    const sealPulse = document.getElementById("ceEnvSealPulse");
    const skipBtn = document.getElementById("ceEnvSkip");

    if (!overlay) {
      document.body.style.overflow = "";
      audioCtrl.start();
      initSmoothScroll();
      playHeroAndScrollAnimations();
      return;
    }

    document.body.style.overflow = "hidden";
    let opened = false;
    let dissolved = false;
    let openTl = null;

    function finishOpening() {
      if (dissolved) return;
      dissolved = true;
      if (openTl) openTl.kill();
      audioCtrl.start();
      window.scrollTo(0, 0);
      document.body.style.overflow = "";
      overlay.classList.add("ce-env-overlay--dissolving");
      initSmoothScroll();
      playHeroAndScrollAnimations();
      setTimeout(() => {
        overlay.style.display = "none";
      }, 700);
    }

    overlay.addEventListener("click", () => {
      if (opened) return;
      opened = true;
      audioCtrl.start();
      if (sealPulse) sealPulse.style.display = "none";
      if (skipBtn) skipBtn.classList.add("ce-env-skip--visible");

      if (!hasGsap() || !flapWrap || !innerCard) {
        finishOpening();
        return;
      }

      const gsap = window.gsap;
      openTl = gsap.timeline({ onComplete: finishOpening });

      openTl.to(flapWrap, {
        rotateX: 165,
        y: -30,
        opacity: 0.15,
        duration: 1.25,
        ease: "power2.inOut"
      }, 0);

      openTl.to(innerCard, {
        opacity: 1,
        y: -34,
        scale: 1,
        duration: 1.0,
        ease: "back.out(1.4)"
      }, 0.45);

      openTl.call(() => {
        if (typeof window.confetti === "function") {
          window.confetti({
            particleCount: 55,
            spread: 65,
            origin: { y: 0.48 },
            colors: ["#c4687a", "#e09aaa", "#f5ede0", "#d4af37"]
          });
        }
      }, null, 0.75);

      openTl.to(innerCard, {
        scale: 1.04,
        duration: 0.65,
        ease: "power1.inOut"
      }, 1.45);
    });

    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        finishOpening();
      });
    }
  }

  // ── 8. Scratch-to-Reveal Date Card ──
  function initScratchCard() {
    const container = document.getElementById("ceScratch");
    const canvas = document.getElementById("ceScratchCanvas");
    const quickRevealBtn = document.getElementById("ceScratchQuickBtn");
    if (!container || !canvas) return;

    let isRevealed = false;
    let isDrawing = false;
    let lastPoint = null;
    let thresholdReached = false;

    function drawCover() {
      if (isRevealed) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";

      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);

      const grad = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      grad.addColorStop(0, "#c4848d");
      grad.addColorStop(0.5, "#d4a0a8");
      grad.addColorStop(1, "#b5737e");
      ctx.fillStyle = grad;

      ctx.beginPath();
      if (typeof ctx.roundRect === "function") ctx.roundRect(0, 0, rect.width, rect.height, 24);
      else ctx.rect(0, 0, rect.width, rect.height);
      ctx.fill();

      const fontSize = Math.max(Math.min(0.045 * rect.width, 15), 12);
      ctx.fillStyle = "#ffffff";
      ctx.font = "600 " + fontSize + "px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(0, 0, 0, 0.15)";
      ctx.shadowBlur = 4;
      ctx.fillText("Scratch to Reveal the Date", rect.width / 2, rect.height / 2);
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;

      ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
      for (let i = 0; i < 25; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 1 + Math.random() * 1.5, 0, 2 * Math.PI);
        ctx.fill();
      }
    }

    function burstLandingPetals() {
      if (typeof window.confetti === "function") {
        window.confetti({
          particleCount: 45,
          spread: 55,
          origin: { y: 0.55 },
          colors: ["#c4687a", "#e09aaa", "#fdf8f4", "#d4af37"]
        });
      }
      if (!hasGsap()) return;
      const petals = document.querySelectorAll(".ce-hero__landing-petal");
      petals.forEach((el, idx) => {
        const angle = (2 * Math.PI * idx) / petals.length + (Math.random() - 0.5) * 0.5;
        const dist = 80 + Math.random() * 120;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 60;
        window.gsap.to(el, {
          x: "+=" + dx,
          y: "+=" + dy,
          rotation: "+=" + (180 + Math.random() * 360),
          scale: 0.3,
          opacity: 0,
          duration: 1.2 + Math.random() * 0.6,
          delay: 0.04 * idx,
          ease: "power2.out"
        });
      });
    }

    function triggerReveal(immediate) {
      if (isRevealed) return;
      isRevealed = true;
      thresholdReached = true;
      burstLandingPetals();
      if (quickRevealBtn) quickRevealBtn.style.display = "none";
      setTimeout(() => {
        container.classList.add("ce-scratch--revealed");
      }, immediate ? 50 : 600);
    }

    function checkProgress() {
      if (thresholdReached) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const total = data.length / 4;
      for (let i = 3; i < data.length; i += 16) {
        if (data[i] === 0) cleared++;
      }
      if (cleared / (total / 4) >= 0.48) triggerReveal(false);
    }

    function scratchAt(x, y) {
      if (isRevealed) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const dpr = window.devicePixelRatio || 1;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-out";
      if (lastPoint) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(x, y);
        ctx.lineWidth = 36;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
      lastPoint = { x, y };
      checkProgress();
    }

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      if (e.touches && e.touches[0]) {
        return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
      }
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener("mousedown", (e) => {
      e.preventDefault();
      isDrawing = true;
      lastPoint = getPoint(e);
      scratchAt(lastPoint.x, lastPoint.y);
    });
    canvas.addEventListener("mousemove", (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const pt = getPoint(e);
      scratchAt(pt.x, pt.y);
    });
    const endDraw = () => { isDrawing = false; lastPoint = null; };
    canvas.addEventListener("mouseup", endDraw);
    canvas.addEventListener("mouseleave", endDraw);

    canvas.addEventListener("touchstart", (e) => {
      e.preventDefault();
      isDrawing = true;
      lastPoint = getPoint(e);
      scratchAt(lastPoint.x, lastPoint.y);
    }, { passive: false });
    canvas.addEventListener("touchmove", (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const pt = getPoint(e);
      scratchAt(pt.x, pt.y);
    }, { passive: false });
    canvas.addEventListener("touchend", endDraw);

    if (quickRevealBtn) quickRevealBtn.addEventListener("click", () => triggerReveal(true));

    drawCover();
    window.addEventListener("resize", () => { if (!isRevealed) drawCover(); });
  }

  // ── 9. Countdown Timer ──
  function initCountdown() {
    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMinutes");
    const secsEl = document.getElementById("cdSeconds");
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const targetMs = new Date(WEDDING_TARGET_ISO).getTime();

    function tick() {
      const diffSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
      daysEl.textContent = String(Math.floor(diffSec / 86400)).padStart(2, "0");
      hoursEl.textContent = String(Math.floor((diffSec % 86400) / 3600)).padStart(2, "0");
      minsEl.textContent = String(Math.floor((diffSec % 3600) / 60)).padStart(2, "0");
      secsEl.textContent = String(diffSec % 60).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  // ── 10. Hero CTA Smooth Scroll ──
  function initHeroCta() {
    const btn = document.getElementById("ceJoinBtn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const target = document.getElementById("details") || document.getElementById("blessed-union");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ── 11. Wedding Video Showcase Player ──
  function initWeddingVideo(audioCtrl) {
    const videoEl = document.getElementById("ceWeddingVideo");
    const overlayBtn = document.getElementById("ceVideoPosterBtn");
    if (!videoEl || !overlayBtn) return;

    overlayBtn.addEventListener("click", () => {
      overlayBtn.classList.add("is-hidden");
      videoEl.controls = true;
      audioCtrl.pauseForVideo();
      videoEl.play().catch(() => {});
    });

    videoEl.addEventListener("play", () => {
      overlayBtn.classList.add("is-hidden");
      audioCtrl.pauseForVideo();
    });

    videoEl.addEventListener("pause", () => {
      audioCtrl.resumeAfterVideo();
    });

    videoEl.addEventListener("ended", () => {
      audioCtrl.resumeAfterVideo();
      overlayBtn.classList.remove("is-hidden");
    });
  }

  // ── 12. Share, Copy Link & Add to Calendar (.ics) ──
  function initShareAndCalendar() {
    const shareWaBtn = document.getElementById("ceShareWaBtn");
    const copyLinkBtn = document.getElementById("ceCopyLinkBtn");
    const addCalendarBtn = document.getElementById("ceCalendarBtn");

    if (shareWaBtn) {
      const inviteText =
        "You are cordially invited to the Holy Matrimony & Reception of Mahima & Prasanth Raju on Monday, 21st December 2026! View the invitation: " +
        window.location.href;
      shareWaBtn.href = "https://wa.me/?text=" + encodeURIComponent(inviteText);
    }

    if (copyLinkBtn) {
      copyLinkBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(() => {
            const orig = copyLinkBtn.textContent;
            copyLinkBtn.textContent = "Link Copied!";
            setTimeout(() => { copyLinkBtn.textContent = orig; }, 2200);
          });
        }
      });
    }

    if (addCalendarBtn) {
      addCalendarBtn.addEventListener("click", () => {
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Marampudi Family//Wedding Invitation//EN",
          "BEGIN:VEVENT",
          "UID:mahima-prasanth-wedding-20261221",
          "DTSTAMP:20261205T050000Z",
          "DTSTART:20261221T053000Z",
          "DTEND:20261221T163000Z",
          "SUMMARY:Mahima & Prasanth Raju — Holy Matrimony & Reception",
          "DESCRIPTION:Holy Matrimony at 11:00 AM at Bridegroom's Home, Appanaramunilanka (Solemnized by Rev. Samuel Finny garu, I.P.C. Church). Reception at 7:00 PM onwards at Sri Ramachandra Gardens, Bradipet Bypass Road, Palakol.",
          "LOCATION:Appanaramunilanka & Sri Ramachandra Gardens, Palakol",
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");

        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Mahima_Prasanth_Wedding_Dec21_2026.ics";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }
  }

  // ── Boot ──
  document.addEventListener("DOMContentLoaded", () => {
    initGuestPersonalization();
    const audioCtrl = initAudio();
    initHeroPetalElements();
    initFallingPetalsAndBokeh();
    initScratchCard();
    initCountdown();
    initHeroCta();
    initWeddingVideo(audioCtrl);
    initShareAndCalendar();
    initEnvelopeOverlay(audioCtrl);
  });
})();
