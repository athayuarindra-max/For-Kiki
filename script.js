document.addEventListener("DOMContentLoaded", () => {
  const cfg = typeof KADO_CONFIG !== "undefined" ? KADO_CONFIG : {};
  const isReferenceMode = document.body.getAttribute("data-reference-mode") === "true";

  if (cfg.judulCountdownUtama) document.getElementById("cdTitleMain").textContent = cfg.judulCountdownUtama;
  if (cfg.judulCountdownMiring) document.getElementById("cdTitleItalic").textContent = cfg.judulCountdownMiring;
  if (cfg.subjudulCountdown) document.getElementById("cdSubtitle").textContent = cfg.subjudulCountdown;
  if (cfg.teksMenungguCountdown) document.getElementById("cdStatusNote").textContent = cfg.teksMenungguCountdown;
  if (cfg.labelAtasCover) document.getElementById("coverTopLabel").textContent = `• ${cfg.labelAtasCover} •`;
  if (cfg.judulCoverBaris1) document.getElementById("coverLine1").textContent = cfg.judulCoverBaris1;
  if (cfg.judulCoverBaris2) document.getElementById("coverLine2").textContent = cfg.judulCoverBaris2;
  if (cfg.subjudulCover) document.getElementById("coverSub").textContent = cfg.subjudulCover;
  if (cfg.judulHalamanSurat) document.getElementById("letterPageTitle").textContent = cfg.judulHalamanSurat;
  if (cfg.sapaanDalamKotak) document.getElementById("letterSalutation").textContent = cfg.sapaanDalamKotak;
  if (cfg.judulMemories) document.getElementById("memoriesTitle").textContent = cfg.judulMemories;
  if (cfg.subjudulMemories) document.getElementById("memoriesSubtitle").textContent = `• ${cfg.subjudulMemories} •`;
  if (cfg.judulVideo) document.getElementById("videoTitle").textContent = cfg.judulVideo;
  if (cfg.subjudulVideo) document.getElementById("videoSubtitle").textContent = `• ${cfg.subjudulVideo} •`;
  if (cfg.judulWishes) document.getElementById("wishesTitle").textContent = cfg.judulWishes;
  if (cfg.subjudulWishes) document.getElementById("wishesSub").textContent = cfg.subjudulWishes;
  if (cfg.isiWishes) document.getElementById("wishesBody").textContent = cfg.isiWishes;
  if (cfg.pesanPenutupBaris1) document.getElementById("finaleLine1").textContent = cfg.pesanPenutupBaris1;
  if (cfg.pesanPenutupBaris2) document.getElementById("finaleLine2").textContent = cfg.pesanPenutupBaris2;
  if (cfg.tandaTanganPenutup) document.getElementById("finaleSign").textContent = cfg.tandaTanganPenutup;
  if (cfg.judulLaguTampil) document.getElementById("musicSongName").textContent = cfg.judulLaguTampil;

  const bgMusic = document.getElementById("bgMusic");
  if (cfg.fileMusikLokal) bgMusic.src = cfg.fileMusikLokal;

  const momentVideo = document.getElementById("momentVideo");
  if (cfg.fileVideoLokal) momentVideo.src = cfg.fileVideoLokal;
  if (cfg.posterVideoLokal) momentVideo.poster = cfg.posterVideoLokal;

  // PARTIKEL BINTANG LATAR BELAKANG
  const canvas = document.getElementById("starfieldCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      speedY: Math.random() * 0.25 + 0.05,
      twinkle: Math.random() * 0.02 + 0.005
    }));
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.y -= s.speedY;
      if (s.y < 0) s.y = canvas.height;
      s.alpha += s.twinkle;
      if (s.alpha > 0.9 || s.alpha < 0.15) s.twinkle *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 232, 240, ${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animateStars);
  }
  animateStars();

  // SISTEM MUSIK LATAR
  const musicPillBtn = document.getElementById("musicPillBtn");
  const musicDiscMini = document.getElementById("musicDiscMini");
  let isMusicPlaying = false;
  let fallbackTimer = null;
  let audioCtx = null;

  function startSoftFallbackPiano() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    const melody = [329.63, 392.00, 440.00, 392.00, 329.63, 293.66, 261.63, 293.66];
    let step = 0;
    fallbackTimer = setInterval(() => {
      if (!isMusicPlaying) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = melody[step % melody.length];
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.66);
      step++;
    }, 700);
  }

  function stopSoftFallbackPiano() {
    if (fallbackTimer) {
      clearInterval(fallbackTimer);
      fallbackTimer = null;
    }
  }

  function playMusic() {
    if (isMusicPlaying) return;
    bgMusic.play().then(() => {
      isMusicPlaying = true;
      musicDiscMini.classList.add("playing");
    }).catch(() => {
      isMusicPlaying = true;
      musicDiscMini.classList.add("playing");
      startSoftFallbackPiano();
    });
  }

  function pauseMusic() {
    bgMusic.pause();
    stopSoftFallbackPiano();
    isMusicPlaying = false;
    musicDiscMini.classList.remove("playing");
  }

  musicPillBtn.addEventListener("click", () => {
    if (isMusicPlaying) pauseMusic();
    else playMusic();
  });

  // NAVIGASI ANTAR SCENE
  function goToScene(sceneId) {
    document.querySelectorAll(".scene").forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(sceneId);
    if (target) {
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // SCENE 1: LOGIKA COUNTDOWN
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const cdStatusNote = document.getElementById("cdStatusNote");
  const cdMicroHint = document.getElementById("cdMicroHint");
  const btnOpenGift = document.getElementById("btnOpenGift");

  let targetTimestamp;
  if (isReferenceMode) {
    // Mode referensi langsung terbuka kapan saja!
    targetTimestamp = Date.now() - 1000;
  } else if (cfg.demoCountdownDetik && cfg.demoCountdownDetik > 0) {
    targetTimestamp = Date.now() + cfg.demoCountdownDetik * 1000;
  } else {
    targetTimestamp = new Date(cfg.targetTanggalSpesial || "2026-12-10T00:00:00+07:00").getTime();
  }

  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = targetTimestamp - Date.now();
    if (diff <= 0) {
      cdDays.textContent = "00";
      cdHours.textContent = "00";
      cdMinutes.textContent = "00";
      cdSeconds.textContent = "00";
      cdStatusNote.textContent = isReferenceMode
        ? "✨ Mode Referensi Aktif — Bebas dibuka kapan saja sebelum 10 Des 2026!"
        : "🎉 Hari ini adalah hari spesialmu! 🎉";
      cdMicroHint.classList.add("hidden");
      btnOpenGift.disabled = false;
      btnOpenGift.classList.remove("locked");
      btnOpenGift.classList.add("glow-btn");
      btnOpenGift.innerHTML = "🎁 OPEN MY GIFT 🤍";
      return true;
    }

    const totalSec = Math.ceil(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    cdDays.textContent = pad2(days);
    cdHours.textContent = pad2(hours);
    cdMinutes.textContent = pad2(mins);
    cdSeconds.textContent = pad2(secs);

    if (totalSec <= 10) {
      cdStatusNote.textContent = "⏳ Beberapa detik lagi... 🤍";
    }
    return false;
  }

  if (!updateCountdown()) {
    const cdInterval = setInterval(() => {
      if (updateCountdown()) clearInterval(cdInterval);
    }, 250);
  }

  btnOpenGift.addEventListener("click", () => {
    playMusic();
    goToScene("scene-giftbox");
  });

  // SCENE 2: KOTAK KADO
  const giftBoxTrigger = document.getElementById("giftBoxTrigger");
  giftBoxTrigger.addEventListener("click", () => {
    playMusic();
    giftBoxTrigger.classList.add("opening");
    setTimeout(() => {
      goToScene("scene-cover");
      giftBoxTrigger.classList.remove("opening");
    }, 750);
  });

  // SCENE 3 -> SCENE 4: SURAT KETIK OTOMATIS
  const btnToLetter = document.getElementById("btnToLetter");
  const letterParagraphsEl = document.getElementById("letterParagraphs");
  const letterScrollBox = document.getElementById("letterScrollBox");
  const btnSkipTyping = document.getElementById("btnSkipTyping");
  const btnToMemories = document.getElementById("btnToMemories");

  let typingTimer = null;

  function renderFullLetter() {
    if (typingTimer) clearTimeout(typingTimer);
    letterParagraphsEl.innerHTML = "";
    const paras = cfg.paragrafSurat || [];
    paras.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterParagraphsEl.appendChild(p);
    });
    btnSkipTyping.classList.add("hidden");
    btnToMemories.classList.remove("hidden");
  }

  function startTypewriterLetter() {
    if (typingTimer) clearTimeout(typingTimer);
    letterParagraphsEl.innerHTML = "";
    btnSkipTyping.classList.remove("hidden");
    btnToMemories.classList.add("hidden");

    const paras = cfg.paragrafSurat || [];
    let pIdx = 0;
    let charIdx = 0;
    let currentP = null;

    function typeStep() {
      if (pIdx >= paras.length) {
        btnSkipTyping.classList.add("hidden");
        btnToMemories.classList.remove("hidden");
        return;
      }
      if (charIdx === 0) {
        currentP = document.createElement("p");
        letterParagraphsEl.appendChild(currentP);
      }
      currentP.textContent += paras[pIdx][charIdx];
      letterScrollBox.scrollTop = letterScrollBox.scrollHeight;
      charIdx++;

      if (charIdx >= paras[pIdx].length) {
        pIdx++;
        charIdx = 0;
        typingTimer = setTimeout(typeStep, 320);
      } else {
        typingTimer = setTimeout(typeStep, 22);
      }
    }
    typeStep();
  }

  btnToLetter.addEventListener("click", () => {
    goToScene("scene-letter");
    startTypewriterLetter();
  });

  btnSkipTyping.addEventListener("click", renderFullLetter);

  // SCENE 4 -> SCENE 5: OUR MEMORIES + LIGHTBOX
  document.getElementById("btnToMemories").addEventListener("click", () => {
    goToScene("scene-memories");
  });

  const lightboxOverlay = document.getElementById("lightboxOverlay");
  const lightboxPreviewImg = document.getElementById("lightboxPreviewImg");

  document.querySelectorAll(".mem-polaroid img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxPreviewImg.src = img.src;
      lightboxOverlay.classList.remove("hidden");
    });
  });

  lightboxOverlay.addEventListener("click", () => {
    lightboxOverlay.classList.add("hidden");
  });

  // SCENE 5 -> SCENE 6: VIDEO PLAYER
  const videoBigPlayBtn = document.getElementById("videoBigPlayBtn");

  document.getElementById("btnToVideo").addEventListener("click", () => {
    goToScene("scene-video");
  });

  videoBigPlayBtn.addEventListener("click", () => {
    pauseMusic();
    momentVideo.play();
    videoBigPlayBtn.classList.add("hidden");
  });

  momentVideo.addEventListener("play", () => {
    pauseMusic();
    videoBigPlayBtn.classList.add("hidden");
  });

  momentVideo.addEventListener("pause", () => {
    videoBigPlayBtn.classList.remove("hidden");
  });

  momentVideo.addEventListener("ended", () => {
    videoBigPlayBtn.classList.remove("hidden");
    playMusic();
  });

  // SCENE 6 -> SCENE 7: BIRTHDAY WISHES
  document.getElementById("btnToWishes").addEventListener("click", () => {
    momentVideo.pause();
    playMusic();
    goToScene("scene-wishes");
  });

  // SCENE 7 -> SCENE 8: FINALE
  const finaleTypingText = document.getElementById("finaleTypingText");
  let finaleCycleTimer = null;

  function startFinaleCycle() {
    if (finaleCycleTimer) clearTimeout(finaleCycleTimer);
    const phrases = cfg.teksPenutupBerganti || ["Happy Birthday", "With All My Love", "Always & Forever"];
    let phraseIdx = 0;
    let letterIdx = 0;
    let isDeleting = false;

    function tick() {
      const currentPhrase = phrases[phraseIdx];
      if (!isDeleting) {
        finaleTypingText.textContent = currentPhrase.slice(0, letterIdx + 1);
        letterIdx++;
        if (letterIdx === currentPhrase.length) {
          isDeleting = true;
          finaleCycleTimer = setTimeout(tick, 1400);
          return;
        }
        finaleCycleTimer = setTimeout(tick, 85);
      } else {
        finaleTypingText.textContent = currentPhrase.slice(0, letterIdx - 1);
        letterIdx--;
        if (letterIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          finaleCycleTimer = setTimeout(tick, 320);
          return;
        }
        finaleCycleTimer = setTimeout(tick, 45);
      }
    }
    tick();
  }

  document.getElementById("btnToFinale").addEventListener("click", () => {
    goToScene("scene-finale");
    startFinaleCycle();
  });

  document.getElementById("btnReplayStart").addEventListener("click", () => {
    if (finaleCycleTimer) clearTimeout(finaleCycleTimer);
    goToScene("scene-cover");
  });

  // Tombol lompat cepat khusus di preview_referensi.html
  document.querySelectorAll(".ref-toolbar button[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sceneId = btn.getAttribute("data-jump");
      goToScene(sceneId);
      if (sceneId === "scene-letter") startTypewriterLetter();
      if (sceneId === "scene-finale") startFinaleCycle();
    });
  });
});
