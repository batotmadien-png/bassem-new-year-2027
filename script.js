/* ==========================================================
   Bassem's Little Universe ♡ — Interactive Magic Script
   ========================================================== */

(() => {
  'use strict';

  // ---- Easy customization values ----
  const CONFIG = {
    newYearTarget: new Date('2027-01-01T00:00:00'),
    storyStartDate: new Date('2026-11-10T00:00:00'), // تاريخ بداية حكايتكم (10 نوفمبر 2026)
    memories: [
      {
        tag: 'الذكرى الأولى 😂',
        img: 'assets/heart-shadow.jpg',
        text: 'فاكر يا بسبوسة لما كنا عند عمو خطاط وانت كنت تعبان وأنا قاعدة أتريق عليك ومش سايباك في حالك، وانت كنت خلاص هتمسك العصاية وتضربني 😂😂',
      },
      {
        tag: 'الذكرى التانية ♥',
        img: 'assets/couple-sunset.jpg',
        text: 'و... فاكر أول مرة خالص لما كنت عند بابا وكنا بنتكلم وانت فضلت تخوفني؟ 😂 وقلبت عليك ترابيزة وقفلت بطل لعب في رجلك 😂😂',
      },
      {
        tag: 'موقف مش هنساه ✨',
        img: 'assets/couple-story.jpg',
        text: 'إني أشوفك وأسلم عليك ♥ يمكن بالنسبة لك موقف عادي، بس أنا نفسي أعيشه تاني وأحتفظ بتفاصيله كويس.',
      },
    ],
    wishes: [
      'يا رب 2027 تكون مليانة ضحكتك الحلوة وراحة بالك ♥',
      'أمنيتي إن 2027 تكون بداية حكايتنا الحلوة سوا ✨',
      'يارب تعزمني على فسيخ ورنجا وسوشي في أول 2027 (حتى لو مش بتحبهم!) 😂🍣',
      'كل سنة وانت طيب وأجمل صدفة في حياتي يا باسم ♡',
    ],
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- 1. Countdown to New Year 2027 ----
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');
  const nyTimer = document.getElementById('nyTimer');
  const celebrateBtn = document.getElementById('celebrateBtn');
  let celebratedMidnight = false;

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

  function updateCountdown() {
    const now = new Date();
    const diff = CONFIG.newYearTarget - now;

    if (diff <= 0) {
      nyTimer.innerHTML = '<span class="ny-done-text">Happy New Year 2027, Bassem! ♡</span>';
      if (!celebratedMidnight) {
        celebratedMidnight = true;
        launchFireworks(5);
      }
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMins) cdMins.textContent = pad(mins);
    if (cdSecs) cdSecs.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  if (celebrateBtn) {
    celebrateBtn.addEventListener('click', () => {
      launchFireworks(6);
      playChimeBurst();
    });
  }

  // ---- 2. Days Together Pill (Calendar 10 November) ----
  const daysTogetherPill = document.getElementById('daysTogetherPill');
  const calendarBtn = document.getElementById('calendarBtn');

  function getDaysSince(date) {
    const now = new Date();
    const diffMs = now - date;
    return Math.max(0, Math.floor(diffMs / 86400000));
  }

  function renderDaysPill(showDetailed = false) {
    if (!daysTogetherPill) return;
    const days = getDaysSince(CONFIG.storyStartDate);
    if (showDetailed) {
      daysTogetherPill.textContent = `من يوم 10 نوفمبر عدى ${days} يوم سوا ♥`;
    } else {
      daysTogetherPill.textContent = `${days} يوم من الحب ♥`;
    }
  }

  renderDaysPill(false);
  if (calendarBtn) {
    let detailed = false;
    calendarBtn.addEventListener('click', () => {
      detailed = !detailed;
      renderDaysPill(detailed);
      const rect = calendarBtn.getBoundingClientRect();
      spawnPopHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
    });
  }

  // ---- 3. Active Navigation Highlight on Scroll ----
  const navLinks = Array.from(document.querySelectorAll('.nav-item'));
  const observedSections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;
    let current = observedSections[0];
    for (const sec of observedSections) {
      if (sec.offsetTop <= scrollPos) {
        current = sec;
      }
    }
    if (!current) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current.id);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ---- 4. Scroll Reveal Animation ----
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // ---- 5. Modal Helpers ----
  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (modalEl.id === 'memoryModal') {
      stopMelody();
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(btn.closest('.modal-backdrop'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
    }
  });

  // ---- 6. Play This Memory Modal + Gentle Web Audio Music Box ----
  const playMemoryBtn = document.getElementById('playMemoryBtn');
  const memoryModal = document.getElementById('memoryModal');
  const memorySlideImg = document.getElementById('memorySlideImg');
  const memorySlideTag = document.getElementById('memorySlideTag');
  const memorySlideText = document.getElementById('memorySlideText');
  const memoryDots = document.getElementById('memoryDots');
  const prevMemoryBtn = document.getElementById('prevMemoryBtn');
  const nextMemoryBtn = document.getElementById('nextMemoryBtn');
  const toggleMelodyBtn = document.getElementById('toggleMelodyBtn');
  const melodyLabel = document.getElementById('melodyLabel');

  let memoryIndex = 0;

  function renderMemorySlide(idx) {
    const m = CONFIG.memories[idx];
    if (!m) return;
    memorySlideImg.src = m.img;
    memorySlideTag.textContent = m.tag;
    memorySlideText.textContent = m.text;
    memoryDots.innerHTML = CONFIG.memories
      .map((_, i) => `<span class="${i === idx ? 'is-active' : ''}"></span>`)
      .join('');
  }

  if (playMemoryBtn) {
    playMemoryBtn.addEventListener('click', () => {
      memoryIndex = 0;
      renderMemorySlide(memoryIndex);
      openModal(memoryModal);
      startMelody();
    });
  }

  if (prevMemoryBtn) {
    prevMemoryBtn.addEventListener('click', () => {
      memoryIndex = (memoryIndex - 1 + CONFIG.memories.length) % CONFIG.memories.length;
      renderMemorySlide(memoryIndex);
    });
  }

  if (nextMemoryBtn) {
    nextMemoryBtn.addEventListener('click', () => {
      memoryIndex = (memoryIndex + 1) % CONFIG.memories.length;
      renderMemorySlide(memoryIndex);
    });
  }

  // Synthesized soft music-box melody (no external audio needed)
  let audioCtx = null;
  let melodyTimer = null;
  let isPlayingMelody = false;

  const MELODY_NOTES = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 783.99, 523.25, 659.25, 783.99, 1046.5];
  let noteStep = 0;

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSoftNote(freq, duration = 0.75, gainPeak = 0.055) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  }

  function playChimeBurst() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      setTimeout(() => playSoftNote(n, 0.9, 0.045), i * 110);
    });
  }

  function startMelody() {
    if (isPlayingMelody) return;
    isPlayingMelody = true;
    noteStep = 0;
    if (melodyLabel) melodyLabel.textContent = 'Mute Melody';
    playSoftNote(MELODY_NOTES[noteStep++ % MELODY_NOTES.length]);
    melodyTimer = setInterval(() => {
      playSoftNote(MELODY_NOTES[noteStep++ % MELODY_NOTES.length]);
    }, 520);
  }

  function stopMelody() {
    isPlayingMelody = false;
    clearInterval(melodyTimer);
    melodyTimer = null;
    if (melodyLabel) melodyLabel.textContent = 'Play Soft Melody';
  }

  if (toggleMelodyBtn) {
    toggleMelodyBtn.addEventListener('click', () => {
      if (isPlayingMelody) stopMelody();
      else startMelody();
    });
  }

  // ---- 7. Letter Modal ----
  const readLetterBtn = document.getElementById('readLetterBtn');
  const letterModal = document.getElementById('letterModal');

  if (readLetterBtn) {
    readLetterBtn.addEventListener('click', () => {
      openModal(letterModal);
      playChimeBurst();
    });
  }

  // ---- 8. New Year 2027 Surprise Modal + Coupons + Wish Lantern ----
  const openSurpriseBtn = document.getElementById('openSurpriseBtn');
  const surpriseModal = document.getElementById('surpriseModal');
  const surpriseIntro = document.getElementById('surpriseIntro');
  const surpriseRevealed = document.getElementById('surpriseRevealed');
  const launchWishBtn = document.getElementById('launchWishBtn');
  const wishToast = document.getElementById('wishToast');
  let wishIdx = 0;

  if (openSurpriseBtn) {
    openSurpriseBtn.addEventListener('click', () => {
      surpriseIntro.hidden = false;
      surpriseRevealed.hidden = true;
      openModal(surpriseModal);
      setTimeout(() => {
        surpriseIntro.hidden = true;
        surpriseRevealed.hidden = false;
        launchFireworks(6);
        playChimeBurst();
      }, 1050);
    });
  }

  // Claimable love coupons saved in localStorage
  const CLAIMED_KEY = 'bassem_claimed_coupons_2027';
  let claimed = new Set();
  try {
    claimed = new Set(JSON.parse(localStorage.getItem(CLAIMED_KEY) || '[]'));
  } catch {
    claimed = new Set();
  }

  document.querySelectorAll('.coupon-card').forEach((card) => {
    const id = card.dataset.coupon;
    const stateLabel = card.querySelector('.coupon-state');

    const syncState = () => {
      const isClaimed = claimed.has(id);
      card.classList.toggle('is-claimed', isClaimed);
      if (stateLabel) stateLabel.textContent = isClaimed ? 'تم الحجز يا بسومتي ✓' : 'اضغط للحجز ♡';
    };

    syncState();

    card.addEventListener('click', () => {
      if (claimed.has(id)) claimed.delete(id);
      else {
        claimed.add(id);
        const r = card.getBoundingClientRect();
        spawnPopHearts(r.left + r.width / 2, r.top + r.height / 2, 7);
        playSoftNote(880, 0.45, 0.04);
      }
      try {
        localStorage.setItem(CLAIMED_KEY, JSON.stringify([...claimed]));
      } catch {
        /* ignore storage restrictions */
      }
      syncState();
    });
  });

  if (launchWishBtn) {
    launchWishBtn.addEventListener('click', () => {
      if (wishToast) {
        wishToast.textContent = CONFIG.wishes[wishIdx % CONFIG.wishes.length];
      }
      wishIdx++;
      launchFireworks(4);
      playChimeBurst();
    });
  }

  // ---- 9. Subtle Pop Hearts on Click ----
  function spawnPopHearts(x, y, count = 3) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'pop-heart';
      el.textContent = i % 2 === 0 ? '♡' : '♥';
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--dx', `${(Math.random() - 0.5) * 90}px`);
      el.style.fontSize = `${0.9 + Math.random() * 0.7}rem`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 980);
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a, .modal-card')) return;
    spawnPopHearts(e.clientX, e.clientY, 2);
  });

  // ---- 10. Ambient Falling Snowflakes, Bokeh & Tiny Hearts Canvas ----
  const ambientCanvas = document.getElementById('ambientCanvas');
  if (ambientCanvas && !prefersReducedMotion) {
    const ctx = ambientCanvas.getContext('2d');
    let w = 0;
    let h = 0;
    const particles = [];

    function resizeAmbient() {
      w = ambientCanvas.width = window.innerWidth;
      h = ambientCanvas.height = window.innerHeight;
    }

    resizeAmbient();
    window.addEventListener('resize', resizeAmbient);

    const COUNT = Math.min(60, Math.floor(window.innerWidth / 22));
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.6,
        vy: 0.25 + Math.random() * 0.65,
        vx: (Math.random() - 0.5) * 0.35,
        a: 0.18 + Math.random() * 0.45,
        type: i % 9 === 0 ? 'heart' : i % 4 === 0 ? 'gold' : 'snow',
        twinkle: Math.random() * Math.PI * 2,
      });
    }

    function drawAmbient() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.twinkle) * 0.15;
        p.twinkle += 0.02;

        if (p.y > h + 16) {
          p.y = -14;
          p.x = Math.random() * w;
        }
        if (p.x > w + 16) p.x = -14;
        if (p.x < -16) p.x = w + 14;

        const alpha = p.a * (0.7 + 0.3 * Math.sin(p.twinkle));
        if (p.type === 'heart') {
          ctx.save();
          ctx.fillStyle = `rgba(245, 165, 192, ${alpha})`;
          ctx.font = `${Math.round(p.r * 5.2)}px serif`;
          ctx.fillText('♡', p.x, p.y);
          ctx.restore();
        } else if (p.type === 'gold') {
          ctx.beginPath();
          ctx.fillStyle = `rgba(247, 206, 138, ${alpha})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 232, 240, ${alpha})`;
          ctx.arc(p.x, p.y, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(drawAmbient);
    }

    drawAmbient();
  }

  // ---- 11. Fireworks Celebration Canvas ----
  const fxCanvas = document.getElementById('fxCanvas');
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
  let fxParticles = [];
  let fxRunning = false;

  function resizeFx() {
    if (!fxCanvas) return;
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }

  resizeFx();
  window.addEventListener('resize', resizeFx);

  const FX_COLORS = ['#ffcadb', '#f7c989', '#ff6d99', '#ffe8f0', '#e04f77', '#ffd6a5'];

  function createBurst(cx, cy) {
    const count = 46;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
      const speed = 1.8 + Math.random() * 4.6;
      fxParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.014,
        r: 2 + Math.random() * 2.4,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      });
    }
  }

  function stepFx() {
    if (!fxCtx || !fxCanvas) return;
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    fxParticles = fxParticles.filter((p) => p.life > 0.02);

    for (const p of fxParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.055; // gentle gravity
      p.vx *= 0.985;
      p.life -= p.decay;

      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }

    if (fxParticles.length > 0) {
      requestAnimationFrame(stepFx);
    } else {
      fxRunning = false;
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    }
  }

  function launchFireworks(bursts = 4) {
    if (!fxCanvas || prefersReducedMotion) return;
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const cx = fxCanvas.width * (0.18 + Math.random() * 0.64);
        const cy = fxCanvas.height * (0.16 + Math.random() * 0.36);
        createBurst(cx, cy);
        if (!fxRunning) {
          fxRunning = true;
          requestAnimationFrame(stepFx);
        }
      }, i * 240);
    }
  }
})();
