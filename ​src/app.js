document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  let profileData = null;

  // Load Master Profile JSON
  try {
    const res = await fetch('profile.json');
    profileData = await res.json();
    populateSite(profileData);
  } catch (err) {
    console.error('Failed to load profile.json:', err);
  }

  // Entry Gate & Dual Audio Controller
  const entryGate = document.getElementById('entry-gate');
  const enterBtn = document.getElementById('enter-btn');
  const voicePlayer = document.getElementById('voice-player');
  const bgmPlayer = document.getElementById('bgm-player');
  const modeBtn = document.getElementById('audio-mode-btn');
  const toggleBtn = document.getElementById('audio-toggle-btn');
  const visualizer = document.getElementById('visualizer');

  let currentMode = 'voice'; // 'voice' or 'bgm'
  let isPlaying = false;

  if (profileData?.audio) {
    voicePlayer.src = profileData.audio.voiceIntro;
    bgmPlayer.src = profileData.audio.ambientBgm;
  }

  function getActiveAudio() {
    return currentMode === 'voice' ? voicePlayer : bgmPlayer;
  }

  function updateAudioUI() {
    modeBtn.textContent = currentMode === 'voice' ? 'Voice Intro' : 'Ambient BGM';
    toggleBtn.textContent = isPlaying ? '⏸' : '▶';
    visualizer.classList.toggle('playing', isPlaying);
  }

  function playCurrent() {
    voicePlayer.pause();
    bgmPlayer.pause();
    const active = getActiveAudio();
    active.play()
      .then(() => {
        isPlaying = true;
        updateAudioUI();
      })
      .catch(() => {
        isPlaying = false;
        updateAudioUI();
      });
  }

  // Auto-switch to BGM when Voice Intro finishes
  voicePlayer.addEventListener('ended', () => {
    currentMode = 'bgm';
    playCurrent();
  });

  enterBtn.addEventListener('click', () => {
    entryGate.classList.add('hidden');
    playCurrent();
    if (typeof initScrollAnimations === 'function') {
      initScrollAnimations();
    }
  });

  toggleBtn.addEventListener('click', () => {
    const active = getActiveAudio();
    if (isPlaying) {
      active.pause();
      isPlaying = false;
    } else {
      active.play().catch(() => {});
      isPlaying = true;
    }
    updateAudioUI();
  });

  modeBtn.addEventListener('click', () => {
    currentMode = currentMode === 'voice' ? 'bgm' : 'voice';
    if (isPlaying) {
      playCurrent();
    } else {
      updateAudioUI();
    }
  });

  // One-Click vCard Generator
  document.getElementById('save-vcard-btn').addEventListener('click', () => {
    if (!profileData?.vcard) return;
    const v = profileData.vcard;
    const vcardContent = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${v.lastName};${v.firstName};;;`,
      `FN:${v.firstName} ${v.lastName}`,
      `ORG:${v.organization}`,
      `TITLE:${v.title}`,
      `EMAIL;TYPE=INTERNET:${v.email}`,
      `URL:${v.website}`,
      `NOTE:${v.note}`,
      'END:VCARD'
    ].join('\n');

    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${v.firstName}_${v.lastName}.vcf`;
    a.click();
    URL.revokeObjectURL(url);
  });
});

function populateSite(data) {
  const { identity, bentoSkills, showcase, socials } = data;

  // Hero Data
  document.getElementById('hero-status').textContent = identity.status;
  document.getElementById('hero-local').textContent = identity.localName;
  document.getElementById('hero-name').textContent = identity.name;
  document.getElementById('hero-tagline').textContent = identity.tagline;
  document.getElementById('hero-bio').textContent = identity.bio;
  document.getElementById('hero-location').textContent = identity.location;
  document.getElementById('hero-avatar').src = identity.avatar;

  // Live Precision Age Counter
  const birthTime = new Date(identity.birthDate).getTime();
  const ageEl = document.getElementById('live-age');
  setInterval(() => {
    const now = Date.now();
    const ageYears = (now - birthTime) / (1000 * 60 * 60 * 24 * 365.2425);
    ageEl.textContent = `${ageYears.toFixed(8)} yrs`;
  }, 80);

  // Social Links
  const socialRow = document.getElementById('social-links');
  socialRow.innerHTML = socials
    .map((s) => `<a href="${s.url}" target="_blank" rel="noopener" class="social-link">${s.name}</a>`)
    .join('');

  // Bento Grid Skills
  const bentoGrid = document.getElementById('bento-grid');
  bentoGrid.innerHTML = bentoSkills
    .map(
      (item) => `
      <div class="bento-card glass-panel tilt-card ${item.size || ''}">
        <span class="bento-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <div class="bento-sub">${item.subtitle}</div>
        <p>${item.description}</p>
      </div>
    `
    )
    .join('');

  // Showcase Slider (Images + Hover/Active Video)
  const showcaseWrapper = document.getElementById('showcase-wrapper');
  showcaseWrapper.innerHTML = showcase
    .map(
      (work) => `
      <div class="swiper-slide work-slide glass-panel">
        <div class="media-box">
          <img src="${work.image}" alt="${work.title}" onerror="this.src='https://placehold.co/800x450/0d0d12/d4af37?text=${encodeURIComponent(work.title)}'" />
          ${work.video ? `<video src="${work.video}" muted loop playsinline onmouseover="this.play()" onmouseout="this.pause()"></video>` : ''}
        </div>
        <div class="work-info">
          <span class="work-cat">${work.category}</span>
          <h3>${work.title}</h3>
          <p>${work.description}</p>
          <a href="${work.link}" target="_blank" rel="noopener" class="work-link">Explore Project &rarr;</a>
        </div>
      </div>
    `
    )
    .join('');

  // Initialize Swiper Slider
  new Swiper('.showcase-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    grabCursor: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      768: { slidesPerView: 2 }
    }
  });
}
