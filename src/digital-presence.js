(() => {
  "use strict";

  const CONTACT_EMAIL = "mdeyasin855927@gmail.com";
  const WHATSAPP_NUMBER = "8801979767578";

  const profiles = [
    { group: "GitHub", name: "rethertack", detail: "Rethertack company account", url: "https://github.com/rethertack" },
    { group: "GitHub", name: "mff55951-oss", detail: "Primary developer account", url: "https://github.com/mff55951-oss" },
    { group: "GitHub", name: "Python-boop-max", detail: "Secondary developer account", url: "https://github.com/Python-boop-max" },
    { group: "Personal Social", name: "Instagram", detail: "@mdeyasin3666", url: "https://www.instagram.com/mdeyasin3666/" },
    { group: "Personal Social", name: "Facebook", detail: "Personal profile", url: "https://www.facebook.com/md.eyasin.900400" },
    { group: "Rethertack", name: "Instagram", detail: "@rethertackbd", url: "https://www.instagram.com/rethertackbd/" },
    { group: "Rethertack", name: "Facebook", detail: "Company page", url: "https://www.facebook.com/share/1CaaNMuXWw/" },
    { group: "Community & Gaming", name: "Discord", detail: "mdeyasin0718_44395" },
    { group: "Community & Gaming", name: "Epic Games", detail: "mdeyasin0718_44395 · Display name: StaticAce7093" },
    { group: "Community & Gaming", name: "Roblox", detail: "Md_eyasin" },
    { group: "Community & Gaming", name: "Steam", detail: "mdeyasin855927" },
    { group: "Community & Gaming", name: "Twitch", detail: "mdeyasin855927" },
    { group: "Community & Gaming", name: "YouTube", detail: "victory vibes ai" },
    { group: "Community & Gaming", name: "Spotify", detail: "Mde" }
  ];

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  function createPresence() {
    const hero = document.querySelector(".hero");
    if (!hero || document.getElementById("digital-presence")) return;

    const section = document.createElement("section");
    section.className = "section reveal";
    section.id = "digital-presence";
    section.innerHTML = `
      <div class="section-header split-header">
        <div><span class="section-tag">ONLINE PROFILES & NETWORK</span><h2 class="section-title">Digital Presence</h2></div>
        <p class="section-lede">Official profiles, company channels and community identities in one place.</p>
      </div>
      <div class="presence-groups">
        ${["GitHub", "Personal Social", "Rethertack", "Community & Gaming"].map(group => `
          <article class="presence-group glass-panel">
            <h3>${escapeHTML(group)}</h3>
            <div class="presence-items">
              ${profiles.filter(p => p.group === group).map(p => `
                <div class="presence-item">
                  ${p.url
                    ? `<a href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.name)} <span aria-hidden="true">↗</span></a>`
                    : `<span class="presence-name">${escapeHTML(p.name)}</span>`}
                  <small>${escapeHTML(p.detail)}</small>
                </div>`).join("")}
            </div>
          </article>`).join("")}
      </div>`;
    hero.insertAdjacentElement("afterend", section);
  }

  function createProposalForm() {
    const contact = document.getElementById("contact");
    if (!contact || document.getElementById("collaboration-proposal")) return;

    const section = document.createElement("section");
    section.className = "section reveal";
    section.id = "collaboration-proposal";
    section.innerHTML = `
      <div class="section-header">
        <span class="section-tag">WORK TOGETHER</span>
        <h2 class="section-title">Collaboration Proposal</h2>
        <p class="section-lede">Complete the form to prepare a proposal. Nothing is sent or stored automatically; you choose how to send it.</p>
      </div>
      <div class="proposal-layout">
        <form id="proposal-form" class="proposal-form glass-panel">
          <div class="proposal-fields">
            <label>Full name <span>*</span><input name="fullName" required maxlength="100" autocomplete="name" placeholder="Your full name"></label>
            <label>Email address <span>*</span><input name="email" type="email" required maxlength="160" autocomplete="email" placeholder="you@example.com"></label>
            <label>Phone / WhatsApp <span>*</span><input name="phone" type="tel" required maxlength="40" autocomplete="tel" placeholder="+880..."></label>
            <label>Collaboration type <span>*</span>
              <select name="type" required>
                <option value="">Select a type</option>
                <option>General</option><option>Technology / Software</option><option>AI / SaaS</option>
                <option>Business Partnership</option><option>Investment</option><option>Open-source</option>
                <option>Research / Learning</option><option>Other</option>
              </select>
            </label>
            <label>Position / Designation <small>(optional)</small><input name="position" maxlength="100" placeholder="Your role"></label>
            <label>Company / Organization <small>(optional)</small><input name="company" maxlength="120" placeholder="Organization name"></label>
            <label>Age <small>(optional)</small><input name="age" type="number" min="1" max="120" placeholder="Age"></label>
            <label>Education level <small>(optional)</small><input name="education" maxlength="100" placeholder="e.g. HSC, Undergraduate"></label>
            <label class="proposal-wide">Address / Location <small>(optional)</small><input name="location" maxlength="180" placeholder="City, Country"></label>
            <label class="proposal-wide">Proposal / About your idea <span>*</span><textarea name="proposal" required minlength="20" maxlength="5000" rows="6" placeholder="Explain your idea, goals, expectations and how you would like to collaborate (at least 20 characters)."></textarea></label>
          </div>
          <button class="luxury-btn" type="submit">Generate proposal preview</button>
          <p class="proposal-note">Privacy: this form works only in your browser. It does not upload, email, or save your information.</p>
        </form>
        <aside class="proposal-preview glass-panel" aria-live="polite">
          <span class="section-tag">MESSAGE PREVIEW</span>
          <h3>Your prepared proposal</h3>
          <pre id="proposal-output">Fill in the form and select “Generate proposal preview” to prepare your message.</pre>
          <div class="proposal-actions">
            <button type="button" class="proposal-action" id="proposal-copy" disabled>Copy text</button>
            <a class="proposal-action disabled" id="proposal-email" aria-disabled="true">Open Gmail</a>
            <a class="proposal-action disabled" id="proposal-whatsapp" aria-disabled="true">Open WhatsApp</a>
          </div>
          <p class="proposal-note">Gmail and WhatsApp open with the prepared text. Review it and press Send yourself.</p>
        </aside>
      </div>`;
    contact.insertAdjacentElement("beforebegin", section);

    const form = section.querySelector("#proposal-form");
    const output = section.querySelector("#proposal-output");
    const copy = section.querySelector("#proposal-copy");
    const emailLink = section.querySelector("#proposal-email");
    const whatsappLink = section.querySelector("#proposal-whatsapp");
    let proposalText = "";

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const fields = [
        ["Full name", data.get("fullName")],
        ["Email", data.get("email")],
        ["Phone / WhatsApp", data.get("phone")],
        ["Collaboration type", data.get("type")],
        ["Position / Designation", data.get("position")],
        ["Company / Organization", data.get("company")],
        ["Age", data.get("age")],
        ["Education", data.get("education")],
        ["Address / Location", data.get("location")]
      ];
      proposalText = [
        "COLLABORATION PROPOSAL",
        "To: MD Eyasin",
        "----------------------------------------",
        ...fields.filter(([, value]) => String(value || "").trim()).map(([label, value]) => `${label}: ${String(value).trim()}`),
        "",
        "Proposal / About:",
        String(data.get("proposal")).trim(),
        "",
        "----------------------------------------",
        "Prepared through MD Eyasin's Digital Identity website."
      ].join("\n");

      output.textContent = proposalText;
      copy.disabled = false;
      emailLink.classList.remove("disabled");
      emailLink.removeAttribute("aria-disabled");
      emailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Collaboration Proposal - " + data.get("fullName"))}&body=${encodeURIComponent(proposalText)}`;
      whatsappLink.classList.remove("disabled");
      whatsappLink.removeAttribute("aria-disabled");
      whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(proposalText)}`;
      emailLink.target = "_blank";
      emailLink.rel = "noopener noreferrer";
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noopener noreferrer";
    });

    copy.addEventListener("click", async () => {
      if (!proposalText) return;
      try {
        await navigator.clipboard.writeText(proposalText);
        copy.textContent = "Copied!";
      } catch {
        const temp = document.createElement("textarea");
        temp.value = proposalText;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        copy.textContent = "Copied!";
      }
      setTimeout(() => { copy.textContent = "Copy text"; }, 1800);
    });
  }

  function init() {
    createPresence();
    createProposalForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
