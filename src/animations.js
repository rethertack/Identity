(() => {
  "use strict";

  // MD Eyasin Identity V2
  // This file replaces the existing src/animations.js.
  // Existing profile rendering remains in src/app.js and is not modified.

  const EMAIL = "mdeyasin855927@gmail.com";
  const WHATSAPP = "8801979767578";

  const profiles = [
    { group: "GitHub", name: "rethertack", note: "Rethertack company account", url: "https://github.com/rethertack", primary: true },
    { group: "GitHub", name: "mff55951-oss", note: "Primary developer account", url: "https://github.com/mff55951-oss", primary: true },
    { group: "GitHub", name: "Python-boop-max", note: "Secondary developer account", url: "https://github.com/Python-boop-max", primary: true },
    { group: "Personal", name: "Instagram", note: "@mdeyasin3666", url: "https://www.instagram.com/mdeyasin3666/" },
    { group: "Personal", name: "Facebook", note: "Personal profile", url: "https://www.facebook.com/md.eyasin.900400" },
    { group: "Rethertack", name: "Instagram", note: "@rethertackbd", url: "https://www.instagram.com/rethertackbd/" },
    { group: "Rethertack", name: "Facebook", note: "Company account", url: "https://www.facebook.com/share/1CaaNMuXWw/" },
    { group: "Community", name: "Discord", note: "mdeyasin0718_44395 · Profile link coming soon" },
    { group: "Community", name: "Epic Games", note: "mdeyasin0718_44395 · StaticAce7093" },
    { group: "Community", name: "Roblox", note: "Md_eyasin" },
    { group: "Community", name: "Steam", note: "mdeyasin855927" },
    { group: "Community", name: "Twitch", note: "mdeyasin855927" },
    { group: "Community", name: "YouTube", note: "victory vibes ai · Channel link coming soon" },
    { group: "Community", name: "Spotify", note: "Mde" }
  ];

  const css = `
  :root {
    --id-bg: #07090d;
    --id-panel: rgba(17, 21, 29, .78);
    --id-panel-strong: rgba(20, 25, 34, .94);
    --id-line: rgba(205, 171, 104, .20);
    --id-gold: #d7b477;
    --id-gold-bright: #f0d39a;
    --id-text: #f4f1e9;
    --id-muted: #a6adba;
    --id-blue: #8eb8d9;
    --id-radius: 22px;
  }
  html { scroll-behavior: smooth; }
  body {
    background:
      radial-gradient(ellipse at 12% 8%, rgba(61, 86, 112, .17), transparent 34%),
      radial-gradient(ellipse at 88% 22%, rgba(183, 139, 71, .12), transparent 31%),
      linear-gradient(145deg, #07090d 0%, #0b1017 48%, #090a0e 100%) !important;
    color: var(--id-text);
  }
  body::before {
    content: ""; position: fixed; inset: 0; pointer-events: none; z-index: -1;
    opacity: .16;
    background-image: linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: linear-gradient(to bottom, black, transparent 88%);
  }
  .container { width: min(1180px, calc(100% - 34px)); }
  .top-nav {
    border: 1px solid var(--id-line) !important;
    background: rgba(9, 13, 19, .78) !important;
    backdrop-filter: blur(22px);
    box-shadow: 0 14px 45px rgba(0,0,0,.22);
  }
  .nav-links a { transition: color .25s ease, transform .25s ease; }
  .nav-links a:hover { color: var(--id-gold-bright); transform: translateY(-2px); }
  .hero { padding-top: clamp(70px, 10vw, 118px); }
  .hero-grid { gap: clamp(28px, 5vw, 68px); align-items: center; }
  .hero-name {
    letter-spacing: -.055em;
    line-height: .98;
    text-wrap: balance;
    background: linear-gradient(110deg, #fff 15%, #e7d1a6 54%, #9fb7c9 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .hero-tagline { color: var(--id-gold-bright) !important; }
  .hero-bio { max-width: 660px; line-height: 1.85; color: #c3cad4 !important; }
  .status-pill {
    border: 1px solid rgba(113, 181, 145, .25) !important;
    background: rgba(40, 116, 79, .10) !important;
  }
  .avatar-frame {
    border: 1px solid rgba(215,180,119,.5) !important;
    box-shadow: 0 25px 90px rgba(0,0,0,.42), 0 0 45px rgba(215,180,119,.09);
    border-radius: 28px !important;
    overflow: hidden;
  }
  .avatar-frame img { display: block; width: 100%; height: auto; object-fit: cover; }
  .founder-chip, .glass-panel {
    border-color: var(--id-line) !important;
    background: var(--id-panel) !important;
    backdrop-filter: blur(18px);
    box-shadow: 0 18px 50px rgba(0,0,0,.18);
  }
  .section { padding-top: clamp(54px, 8vw, 94px); }
  .section-title { letter-spacing: -.035em; }
  .section-tag { color: var(--id-gold) !important; letter-spacing: .19em; }
  .section-lede { color: var(--id-muted) !important; line-height: 1.8; }
  .about-card, .purpose-card, .bento-card, .technology-group, .interest-card,
  .work-slide, .journey-step, .goals-panel, .values-panel, .brand-statement {
    border: 1px solid var(--id-line) !important;
    background: linear-gradient(145deg, rgba(23,29,39,.88), rgba(12,16,23,.86)) !important;
    border-radius: var(--id-radius) !important;
    transition: border-color .3s ease, transform .3s ease, box-shadow .3s ease;
  }
  .about-card:hover, .bento-card:hover, .technology-group:hover, .interest-card:hover,
  .work-slide:hover, .journey-step:hover {
    transform: translateY(-5px);
    border-color: rgba(215,180,119,.48) !important;
    box-shadow: 0 22px 55px rgba(0,0,0,.3);
  }
  .luxury-btn {
    border: 1px solid rgba(240,211,154,.62) !important;
    background: linear-gradient(110deg, #b68d50, #e5c68f) !important;
    color: #14110b !important;
    box-shadow: 0 10px 28px rgba(183,139,71,.16);
    transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
  }
  .luxury-btn:hover { transform: translateY(-3px); box-shadow: 0 15px 34px rgba(183,139,71,.25); filter: brightness(1.06); }
  .social-link, .text-link, .work-link { color: var(--id-gold-bright) !important; }
  .footer { border-top: 1px solid var(--id-line); color: var(--id-muted); }

  /* New social identity block */
  .identity-quicklinks { display:grid; grid-template-columns:1fr; gap:9px; margin-top:16px; }
  .identity-quicklinks-title { color:var(--id-gold); font-size:.68rem; letter-spacing:.18em; margin:4px 0 2px; }
  .identity-quicklinks a {
    display:flex; justify-content:space-between; align-items:center; gap:10px;
    padding:10px 12px; border:1px solid var(--id-line); border-radius:12px;
    color:var(--id-text); background:rgba(10,14,20,.72); text-decoration:none;
    font-size:.82rem; transition:.22s ease;
  }
  .identity-quicklinks a:hover { border-color:var(--id-gold); color:var(--id-gold-bright); transform:translateX(3px); }
  .identity-quicklinks small { color:var(--id-muted); font-size:.68rem; }
  .presence-layout { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:16px; }
  .presence-panel { padding:22px; border:1px solid var(--id-line); border-radius:20px; background:var(--id-panel); }
  .presence-panel h3 { margin:0 0 15px; color:var(--id-gold-bright); font-size:1rem; }
  .presence-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; }
  .presence-card {
    display:block; min-width:0; padding:13px; border:1px solid rgba(255,255,255,.075);
    border-radius:13px; background:rgba(255,255,255,.025); color:var(--id-text);
    text-decoration:none; transition:.22s ease;
  }
  .presence-card:hover { border-color:rgba(215,180,119,.55); background:rgba(215,180,119,.07); transform:translateY(-2px); }
  .presence-card strong { display:block; font-size:.88rem; overflow-wrap:anywhere; }
  .presence-card small { display:block; margin-top:5px; color:var(--id-muted); line-height:1.45; overflow-wrap:anywhere; }
  .presence-card .external { float:right; color:var(--id-gold); }
  .presence-card.no-link { cursor:default; opacity:.84; }
  .presence-card.no-link:hover { transform:none; border-color:rgba(255,255,255,.075); background:rgba(255,255,255,.025); }
  .presence-note { color:var(--id-muted); font-size:.78rem; line-height:1.65; margin-top:13px; }

  /* Collaboration proposal form */
  .proposal-shell { display:grid; grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr); gap:16px; align-items:start; }
  .proposal-form, .proposal-preview { padding:22px; border:1px solid var(--id-line); border-radius:20px; background:var(--id-panel); }
  .proposal-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:13px; }
  .proposal-fields label { display:flex; flex-direction:column; gap:7px; color:#e8e7e1; font-size:.82rem; font-weight:600; }
  .proposal-fields label em { color:var(--id-gold); font-style:normal; }
  .proposal-fields input, .proposal-fields select, .proposal-fields textarea {
    width:100%; min-width:0; box-sizing:border-box; padding:12px 13px;
    border:1px solid rgba(255,255,255,.12); border-radius:11px;
    background:#0b1017; color:#f4f1e9; font:inherit; font-weight:400; outline:none;
    transition:border-color .2s ease, box-shadow .2s ease;
  }
  .proposal-fields input:focus, .proposal-fields select:focus, .proposal-fields textarea:focus {
    border-color:var(--id-gold); box-shadow:0 0 0 3px rgba(215,180,119,.10);
  }
  .proposal-fields select option { background:#101720; color:#fff; }
  .proposal-fields textarea { min-height:145px; resize:vertical; line-height:1.6; }
  .proposal-wide { grid-column:1/-1; }
  .proposal-submit { margin-top:16px; width:100%; }
  .proposal-preview h3 { margin:8px 0 12px; }
  #eyasin-proposal-output {
    min-height:260px; max-height:460px; overflow:auto; white-space:pre-wrap; overflow-wrap:anywhere;
    padding:14px; border:1px solid rgba(255,255,255,.1); border-radius:12px;
    background:#090e14; color:#c9d0d9; font: .78rem/1.65 ui-monospace,monospace;
  }
  .proposal-actions { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
  .proposal-action {
    display:inline-flex; align-items:center; justify-content:center; padding:10px 13px;
    border:1px solid rgba(215,180,119,.35); border-radius:999px;
    background:rgba(215,180,119,.08); color:var(--id-text); text-decoration:none;
    font:inherit; font-size:.78rem; cursor:pointer;
  }
  .proposal-action:hover { border-color:var(--id-gold); color:var(--id-gold-bright); }
  .proposal-action:disabled, .proposal-action.disabled { opacity:.4; pointer-events:none; }
  .proposal-privacy { color:var(--id-muted); font-size:.74rem; line-height:1.6; margin-top:12px; }
  .id-reveal { opacity:0; transform:translateY(22px); transition:opacity .7s ease,transform .7s ease; }
  .id-reveal.id-visible { opacity:1; transform:translateY(0); }
  @media (max-width:850px) {
    .presence-layout, .proposal-shell { grid-template-columns:1fr; }
    .hero-grid { gap:28px; }
  }
  @media (max-width:560px) {
    .container { width:min(100% - 24px, 1180px); }
    .presence-grid, .proposal-fields { grid-template-columns:1fr; }
    .proposal-wide { grid-column:auto; }
    .presence-panel, .proposal-form, .proposal-preview { padding:16px; }
    .hero { padding-top:78px; }
    .hero-name { font-size:clamp(2.7rem, 13vw, 4.4rem); }
  }
  @media (prefers-reduced-motion:reduce) {
    html { scroll-behavior:auto; }
    *,*::before,*::after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
    .id-reveal { opacity:1; transform:none; }
  }`;

  function addStyles() {
    if (document.getElementById("eyasin-identity-v2-style")) return;
    const style = document.createElement("style");
    style.id = "eyasin-identity-v2-style";
    style.textContent = css;
    document.head.appendChild(style);
  }

  function createQuickLinks() {
    const visual = document.querySelector(".hero-visual");
    if (!visual || document.getElementById("identity-quicklinks")) return;
    const box = document.createElement("div");
    box.id = "identity-quicklinks";
    box.className = "identity-quicklinks";
    box.innerHTML = `
      <div class="identity-quicklinks-title">OFFICIAL DEVELOPER PROFILES</div>
      ${profiles.filter(p => p.group === "GitHub").map(p => `
        <a href="${p.url}" target="_blank" rel="noopener noreferrer">
          <span><strong>${p.name}</strong><br><small>${p.note}</small></span><span aria-hidden="true">↗</span>
        </a>`).join("")}`;
    const chip = visual.querySelector(".founder-chip");
    if (chip) chip.insertAdjacentElement("afterend", box);
    else visual.appendChild(box);
  }

  function createPresence() {
    if (document.getElementById("digital-presence")) return;
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const section = document.createElement("section");
    section.id = "digital-presence";
    section.className = "section id-reveal";
    const groups = ["GitHub", "Personal", "Rethertack", "Community"];
    const titles = {
      GitHub: "GitHub Accounts",
      Personal: "Personal Social Profiles",
      Rethertack: "Rethertack Company",
      Community: "Community & Gaming"
    };
    section.innerHTML = `
      <div class="section-header split-header">
        <div><span class="section-tag">CONNECT & EXPLORE</span><h2 class="section-title">Digital Presence</h2></div>
        <p class="section-lede">My developer profiles, personal channels, company accounts and online communities.</p>
      </div>
      <div class="presence-layout">
        ${groups.map(group => `
          <article class="presence-panel">
            <h3>${titles[group]}</h3>
            <div class="presence-grid">
              ${profiles.filter(p => p.group === group).map(p => `
                ${p.url
                  ? `<a class="presence-card" href="${p.url}" target="_blank" rel="noopener noreferrer"><span class="external">↗</span><strong>${p.name}</strong><small>${p.note}</small></a>`
                  : `<div class="presence-card no-link"><strong>${p.name}</strong><small>${p.note}</small></div>`}
              `).join("")}
            </div>
          </article>`).join("")}
      </div>
      <p class="presence-note">Some community profile links will be added when their official URLs are available. Usernames are displayed now so they remain visible without publishing an unverified link.</p>`;
    hero.insertAdjacentElement("afterend", section);
  }

  function createProposal() {
    if (document.getElementById("collaboration-proposal")) return;
    const contact = document.getElementById("contact");
    if (!contact) return;
    const section = document.createElement("section");
    section.id = "collaboration-proposal";
    section.className = "section id-reveal";
    section.innerHTML = `
      <div class="section-header">
        <span class="section-tag">LET'S WORK TOGETHER</span>
        <h2 class="section-title">Collaboration Proposal</h2>
        <p class="section-lede">Share your idea and prepare a structured proposal to send directly to me.</p>
      </div>
      <div class="proposal-shell">
        <form class="proposal-form" id="eyasin-proposal-form">
          <div class="proposal-fields">
            <label>Full name <em>* Required</em><input name="name" required maxlength="100" autocomplete="name" placeholder="Your full name"></label>
            <label>Email address <em>* Required</em><input name="email" type="email" required maxlength="160" autocomplete="email" placeholder="name@example.com"></label>
            <label>Phone / WhatsApp <em>* Required</em><input name="phone" type="tel" required maxlength="40" autocomplete="tel" placeholder="+880..."></label>
            <label>Collaboration category <em>* Required</em>
              <select name="category" required>
                <option value="">Choose a category</option>
                <option>General Collaboration</option><option>Technology / Software</option>
                <option>AI / SaaS Project</option><option>Business Partnership</option>
                <option>Investment Proposal</option><option>Open-source Project</option>
                <option>Research / Learning</option><option>Other</option>
              </select>
            </label>
            <label>Position / Designation <small>(Optional)</small><input name="position" maxlength="100" placeholder="Your role or title"></label>
            <label>Company / Organization <small>(Optional)</small><input name="company" maxlength="140" placeholder="Company or organization"></label>
            <label>Age <small>(Optional)</small><input name="age" type="number" min="1" max="120" placeholder="Your age"></label>
            <label>Education level <small>(Optional)</small>
              <select name="education">
                <option value="">Select education level</option><option>Secondary (SSC / equivalent)</option>
                <option>Higher Secondary (HSC / equivalent)</option><option>Diploma</option>
                <option>Undergraduate</option><option>Graduate</option><option>Postgraduate</option>
                <option>Doctorate / PhD</option><option>Self-taught</option><option>Other / Prefer not to say</option>
              </select>
            </label>
            <label class="proposal-wide">Address / Location <small>(Optional)</small><input name="location" maxlength="180" autocomplete="address-level2" placeholder="City, Country"></label>
            <label class="proposal-wide">About you and your proposal <em>* Required, at least 20 characters</em>
              <textarea name="details" required minlength="20" maxlength="5000" placeholder="Tell me about yourself, your idea, goals, expected contribution and how you want to collaborate."></textarea>
            </label>
          </div>
          <button class="luxury-btn proposal-submit" type="submit">Generate proposal preview</button>
          <p class="proposal-privacy">Privacy: this form runs in your browser. It does not upload or store your details. You choose whether to copy, email or send the prepared message through WhatsApp.</p>
        </form>
        <aside class="proposal-preview" aria-live="polite">
          <span class="section-tag">READY-TO-SEND MESSAGE</span>
          <h3>Proposal preview</h3>
          <pre id="eyasin-proposal-output">Your formatted collaboration proposal will appear here after you complete the form.</pre>
          <div class="proposal-actions">
            <button type="button" class="proposal-action" id="eyasin-copy" disabled>Copy proposal</button>
            <a class="proposal-action disabled" id="eyasin-email" aria-disabled="true">Send with Gmail</a>
            <a class="proposal-action disabled" id="eyasin-whatsapp" aria-disabled="true">Send with WhatsApp</a>
          </div>
          <p class="proposal-privacy">Gmail or WhatsApp will open with your message prepared. Review it and press Send yourself.</p>
        </aside>
      </div>`;
    contact.insertAdjacentElement("beforebegin", section);

    const form = section.querySelector("#eyasin-proposal-form");
    const output = section.querySelector("#eyasin-proposal-output");
    const copy = section.querySelector("#eyasin-copy");
    const emailLink = section.querySelector("#eyasin-email");
    const whatsappLink = section.querySelector("#eyasin-whatsapp");
    let message = "";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const optional = [
        ["Position / Designation", data.get("position")],
        ["Company / Organization", data.get("company")],
        ["Age", data.get("age")],
        ["Education level", data.get("education")],
        ["Address / Location", data.get("location")]
      ].filter(([, value]) => String(value || "").trim());
      message = [
        "COLLABORATION PROPOSAL",
        "To: MD Eyasin",
        "========================================",
        `Full name: ${String(data.get("name")).trim()}`,
        `Email: ${String(data.get("email")).trim()}`,
        `Phone / WhatsApp: ${String(data.get("phone")).trim()}`,
        `Collaboration category: ${String(data.get("category")).trim()}`,
        ...optional.map(([label, value]) => `${label}: ${String(value).trim()}`),
        "",
        "ABOUT THE PERSON & PROPOSAL",
        String(data.get("details")).trim(),
        "",
        "========================================",
        "Sent from MD Eyasin's Digital Identity website."
      ].join("\\n");
      output.textContent = message;
      copy.disabled = false;
      emailLink.classList.remove("disabled");
      emailLink.removeAttribute("aria-disabled");
      emailLink.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Collaboration Proposal - " + data.get("name"))}&body=${encodeURIComponent(message)}`;
      whatsappLink.classList.remove("disabled");
      whatsappLink.removeAttribute("aria-disabled");
      whatsappLink.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
      emailLink.target = "_blank";
      emailLink.rel = "noopener noreferrer";
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    });

    copy.addEventListener("click", async () => {
      if (!message) return;
      try {
        await navigator.clipboard.writeText(message);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = message;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      copy.textContent = "Copied!";
      window.setTimeout(() => { copy.textContent = "Copy proposal"; }, 1800);
    });
  }

  function initScrollAnimations() {
    const revealItems = document.querySelectorAll(".reveal, .id-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealItems.forEach(item => item.classList.add("revealed", "id-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, active) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("revealed", "id-visible");
        active.unobserve(entry.target);
      });
    }, { threshold: .10, rootMargin: "0px 0px -28px 0px" });
    revealItems.forEach(item => observer.observe(item));
  }

  function initTilt() {
    if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".tilt-card").forEach(card => {
      if (card.dataset.identityTilt) return;
      card.dataset.identityTilt = "true";
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-2px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  function init() {
    addStyles();
    createQuickLinks();
    createPresence();
    createProposal();
    initScrollAnimations();
    initTilt();
    document.body.classList.add("identity-v2-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();