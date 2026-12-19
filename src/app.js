document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('year').textContent = new Date().getFullYear();

  let profileData = null;
  try {
    const response = await fetch('./profile.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`profile.json returned ${response.status}`);
    profileData = await response.json();
    populateSite(profileData);
  } catch (error) {
    console.error('Unable to load profile.json:', error);
    document.getElementById('hero-status').textContent = 'Profile temporarily unavailable';
  }

  const entryGate = document.getElementById('entry-gate');
  const enterBtn = document.getElementById('enter-btn');
  const contactForm = document.getElementById('contact-form');
  const contactSubmit = document.getElementById('contact-submit');
  const contactStatus = document.getElementById('contact-status');
  const contactResponseFrame = document.getElementById('contact-response-frame');
  const voicePlayer = document.getElementById('voice-player');
  const bgmPlayer = document.getElementById('bgm-player');
  const modeBtn = document.getElementById('audio-mode-btn');
  const toggleBtn = document.getElementById('audio-toggle-btn');
  const visualizer = document.getElementById('visualizer');
  let currentMode = 'voice';
  let isPlaying = false;
  let hasEntered = false;

  if (profileData?.audio) {
    voicePlayer.src = profileData.audio.voiceIntro || '';
    bgmPlayer.src = profileData.audio.ambientBgm || '';
  }
  if (!voicePlayer.src && !bgmPlayer.src) {
    document.getElementById('audio-dock').hidden = true;
  }

  const contactEndpoint = profileData?.contact?.appsScriptUrl || '';
  let contactEndpointValid = false;
  let activeContactRequest = '';
  let contactTimeout;
  try {
    const endpointUrl = new URL(contactEndpoint);
    if (endpointUrl.protocol === 'https:'
      && endpointUrl.hostname === 'script.google.com'
      && /^\/macros\/s\/[^/]+\/exec$/.test(endpointUrl.pathname)) {
      contactForm.action = endpointUrl.href;
      contactEndpointValid = true;
      contactSubmit.disabled = result.status === 'partial';
      contactStatus.textContent = 'Your message will be sent to the configured email and WhatsApp destinations.';
    } else {
      contactStatus.textContent = 'The contact form is not configured yet. Please try again later.';
    }
  } catch {
    contactStatus.textContent = 'The contact form is not configured yet. Please try again later.';
  }

  window.addEventListener('message', (event) => {
    const result = event.data;
    if (event.source !== contactResponseFrame.contentWindow
      || !result
      || result.channel !== 'identity-contact-form'
      || result.requestId !== activeContactRequest) return;

    window.clearTimeout(contactTimeout);
    contactSubmit.disabled = false;
    contactForm.removeAttribute('aria-busy');
    contactStatus.textContent = result.message || 'The inquiry could not be confirmed. Please try again later.';
    contactStatus.dataset.state = result.status || 'error';
    if (result.status === 'success') contactForm.reset();
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactEndpointValid || !contactForm.reportValidity()) {
      contactStatus.textContent = 'The contact form is not configured yet. Please try again later.';
      return;
    }

    activeContactRequest = window.crypto?.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    contactForm.elements.namedItem('origin').value = window.location.origin;
    contactForm.elements.namedItem('request_id').value = activeContactRequest;
    contactSubmit.disabled = true;
    contactForm.setAttribute('aria-busy', 'true');
    contactStatus.textContent = 'Sending your inquiry…';
    contactStatus.dataset.state = 'sending';
    contactForm.submit();

    window.clearTimeout(contactTimeout);
    contactTimeout = window.setTimeout(() => {
      if (!contactSubmit.disabled) return;
      contactSubmit.disabled = false;
      contactForm.removeAttribute('aria-busy');
      contactStatus.textContent = 'No confirmation was received. Please wait before trying again.';
      contactStatus.dataset.state = 'error';
    }, 30000);
  });

  const getActiveAudio = () => currentMode === 'voice' ? voicePlayer : bgmPlayer;

  function updateAudioUI() {
    modeBtn.textContent = currentMode === 'voice' ? 'Voice Intro' : 'Ambient BGM';
    toggleBtn.textContent = isPlaying ? '⏸' : '▶';
    toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause audio' : 'Play audio');
    visualizer.classList.toggle('playing', isPlaying);
  }

  async function playCurrent() {
    voicePlayer.pause();
    bgmPlayer.pause();
    const active = getActiveAudio();
    if (!active.src) {
      isPlaying = false;
      updateAudioUI();
      return;
    }
    try {
      await active.play();
      isPlaying = true;
    } catch (error) {
      isPlaying = false;
    }
    updateAudioUI();
  }

  voicePlayer.addEventListener('ended', () => {
    currentMode = 'bgm';
    playCurrent();
  });

  voicePlayer.addEventListener('error', () => {
    if (currentMode === 'voice') {
      currentMode = 'bgm';
      updateAudioUI();
      playCurrent();
    }
  });

  bgmPlayer.addEventListener('error', () => {
    if (currentMode === 'bgm') {
      isPlaying = false;
      updateAudioUI();
    }
  });

  enterBtn.addEventListener('click', () => {
    if (hasEntered) return;
    hasEntered = true;
    entryGate.classList.add('hidden');
    document.body.classList.add('experience-active');
    playCurrent();
    if (typeof initScrollAnimations === 'function') initScrollAnimations();
  });

  toggleBtn.addEventListener('click', () => {
    const active = getActiveAudio();
    if (!active.src) return;
    if (isPlaying) {
      active.pause();
      isPlaying = false;
      updateAudioUI();
    } else {
      playCurrent();
    }
  });

  modeBtn.addEventListener('click', () => {
    const nextMode = currentMode === 'voice' ? 'bgm' : 'voice';
    currentMode = nextMode;
    if (isPlaying) playCurrent();
    else updateAudioUI();
  });

  document.getElementById('save-vcard-btn').addEventListener('click', () => {
    if (!profileData?.vcard) return;
    const v = profileData.vcard;
    const escapeVCard = (value = '') => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    const vcardLines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${escapeVCard(v.lastName)};${escapeVCard(v.firstName)};;;`,
      `FN:${escapeVCard(`${v.firstName} ${v.lastName}`)}`,
      `ORG:${escapeVCard(v.organization)}`,
      `TITLE:${escapeVCard(v.title)}`,
      `URL:${escapeVCard(v.website)}`,
      `NOTE:${escapeVCard(v.note)}`,
      'END:VCARD'
    ];
    if (v.email) vcardLines.splice(6, 0, `EMAIL;TYPE=INTERNET:${escapeVCard(v.email)}`);
    const vcardContent = vcardLines.join('\r\n');

    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${String(v.firstName).replace(/\s+/g, '_')}_${String(v.lastName).replace(/\s+/g, '_')}.vcf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 100);
  });
});

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}

function populateSite(data) {
  const { identity = {}, about = {}, vision = '', mission = [], bentoSkills = [], interests = [], technologyGroups = [], showcase = [], philosophy = [], strengths = [], improvements = [], goals = [], values = [], brandStatement = '', socials = [], contact = {} } = data;

  document.title = `${identity.name || 'MD Eyasin'} — Digital Identity`;
  document.getElementById('hero-status').textContent = identity.status || 'Available for collaboration';
  document.getElementById('hero-local').textContent = identity.localName || '';
  document.getElementById('hero-name').textContent = identity.name || '';
  document.getElementById('hero-tagline').textContent = identity.tagline || '';
  document.getElementById('hero-bio').textContent = identity.bio || '';
  document.getElementById('hero-location').textContent = identity.location || '';
  document.getElementById('hero-nationality').textContent = identity.nationality || '';
  document.getElementById('hero-languages').textContent = identity.languages || '';

  document.getElementById('about-lede').textContent = about.lede || '';
  document.getElementById('about-grid').innerHTML = (about.points || []).map((point) => `
    <article class="about-card glass-panel">
      <span>${escapeHtml(point.label)}</span>
      <p>${escapeHtml(point.text)}</p>
    </article>
  `).join('');

  document.getElementById('vision-title').textContent = vision;
  document.getElementById('mission-list').innerHTML = mission.map((item) => `<li>${escapeHtml(item)}</li>`).join('');

  const avatar = document.getElementById('hero-avatar');
  if (identity.avatar) {
    avatar.src = identity.avatar;
    avatar.onerror = () => {
      if (!avatar.src.endsWith('/media/images/profile.svg')) {
        avatar.src = 'media/images/profile.svg';
        avatar.alt = 'Illustrated portrait placeholder for Md Eyasin';
      }
    };
  }

  const companyLogo = document.getElementById('company-logo');
  if (identity.companyLogo) {
    companyLogo.src = identity.companyLogo;
    companyLogo.addEventListener('load', () => {
      companyLogo.style.display = 'block';
      document.getElementById('company-mark').hidden = true;
    }, { once: true });
    companyLogo.addEventListener('error', () => {
      companyLogo.style.display = 'none';
    }, { once: true });
  }

  document.getElementById('social-links').innerHTML = socials
    .filter((social) => {
      try { return ['http:', 'https:'].includes(new URL(social.url).protocol); }
      catch { return false; }
    })
    .map((social) => `<a href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer" class="social-link">${escapeHtml(social.name)}</a>`)
    .join('');

  document.getElementById('bento-grid').innerHTML = bentoSkills.map((item) => `
    <article class="bento-card glass-panel tilt-card ${escapeHtml(item.size || '')}">
      <span class="bento-tag">${escapeHtml(item.tag)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <div class="bento-sub">${escapeHtml(item.subtitle)}</div>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');

  document.getElementById('technology-groups').innerHTML = technologyGroups.map((group) => `
    <article class="technology-group glass-panel ${group.kind === 'learning' ? 'learning' : ''}">
      <h3>${escapeHtml(group.title)}</h3>
      <p>${escapeHtml(group.description)}</p>
      <div class="technology-tags">${group.items.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}</div>
    </article>
  `).join('');

  document.getElementById('interests-grid').innerHTML = interests.map((item, index) => `
    <article class="interest-card glass-panel">
      <span>${String(index + 1).padStart(2, '0')}</span>
      <p>${escapeHtml(item)}</p>
    </article>
  `).join('');

  document.getElementById('showcase-wrapper').innerHTML = showcase.map((work) => `
    <article class="work-slide glass-panel" data-project-type="${escapeHtml(work.type || 'other')}">
      <div class="media-box">
        <img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}" width="800" height="450" loading="lazy" />
        ${work.video ? `<video src="${escapeHtml(work.video)}" muted loop playsinline preload="metadata" aria-label="${escapeHtml(work.title)} preview"></video>` : ''}
      </div>
      <div class="work-info">
        <div class="work-topline">
          <span class="work-cat">${escapeHtml(work.category)}</span>
          <span class="project-status ${['operational', 'active', 'development', 'experimental', 'concept'].includes(work.tone) ? work.tone : 'concept'}">${escapeHtml(work.status || 'Status not specified')}</span>
        </div>
        <h3>${escapeHtml(work.title)}</h3>
        <p>${escapeHtml(work.description)}</p>
        <div class="work-role"><span>Role:</span> ${escapeHtml(work.role || 'Not specified')}</div>
        <div class="work-tech" aria-label="Technologies">${(work.technologies || []).map((technology) => `<span>${escapeHtml(technology)}</span>`).join('')}</div>
        ${work.link ? `<a href="${escapeHtml(work.link)}" target="_blank" rel="noopener noreferrer" class="work-link">Explore Project &rarr;</a>` : ''}
      </div>
    </article>
  `).join('');

  const workMedia = document.querySelectorAll('.work-slide');
  workMedia.forEach((slide) => {
    const video = slide.querySelector('video');
    if (!video) return;
    slide.addEventListener('mouseenter', () => video.play().catch(() => {}));
    slide.addEventListener('mouseleave', () => {
      video.pause();
      video.currentTime = 0;
    });
  });

  document.querySelectorAll('.media-box img').forEach((image) => {
    image.addEventListener('error', () => {
      if (!image.src.endsWith('media/images/work-placeholder.svg')) {
        image.src = 'media/images/work-placeholder.svg';
        image.alt = `Placeholder artwork for ${image.alt}`;
        image.classList.add('is-placeholder');
      }
    });
  });

  const projectFilters = document.getElementById('project-filters');
  projectFilters.addEventListener('click', (event) => {
    const filterButton = event.target.closest('button[data-filter]');
    if (!filterButton) return;
    const selectedFilter = filterButton.dataset.filter;
    const cards = document.querySelectorAll('.work-slide');
    let visibleCount = 0;

    projectFilters.querySelectorAll('button[data-filter]').forEach((button) => {
      const selected = button === filterButton;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    cards.forEach((card) => {
      const type = card.dataset.projectType;
      const matches = selectedFilter === 'all'
        || type === selectedFilter
        || (selectedFilter === 'business' && type === 'venture');
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    document.getElementById('project-filter-status').textContent =
      `Showing ${visibleCount} ${visibleCount === 1 ? 'project' : 'projects'}.`;
  });

  document.getElementById('philosophy-list').innerHTML = `<h3>Core Principles</h3><ul class="philosophy-list">${philosophy.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  document.getElementById('strengths-list').innerHTML = strengths.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  document.getElementById('improvements-list').innerHTML = improvements.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  document.getElementById('goals-list').innerHTML = goals.map((item) => `<li><span>${escapeHtml(item)}</span></li>`).join('');
  document.getElementById('values-list').innerHTML = values.map((item) => `<span>${escapeHtml(item)}</span>`).join('');
  document.getElementById('brand-statement').textContent = brandStatement;
  if (contact.opportunities?.length) {
    document.getElementById('contact-options').innerHTML = contact.opportunities
      .map((opportunity) => `<span>${escapeHtml(opportunity)}</span>`)
      .join('');
  }

}
