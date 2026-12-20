document.addEventListener("DOMContentLoaded", async () => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const toast = message => { const node=$("#toast"); node.textContent=message; node.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove("show"),2200); };
  $("#year").textContent = new Date().getFullYear();

  let profile;
  try {
    const response = await fetch("./profile.json", {cache:"no-store"});
    if (!response.ok) throw new Error(`profile.json: ${response.status}`);
    profile = await response.json();
  } catch (error) {
    console.error(error);
    $("#hero-bio").textContent = "Profile data could not be loaded. Please refresh the page.";
    toast("Profile data could not be loaded");
    return;
  }

  const id = profile.identity || {};
  $("#status-text").textContent = id.status || "Available for collaboration";
  $("#profile-name").textContent = id.name || "MD Eyasin";
  $("#hero-tagline").textContent = id.tagline || "";
  $("#hero-bio").textContent = id.bio || "";
  $("#hero-location").textContent = id.location || "";
  $("#brand-statement").textContent = profile.statement || "";
  if (id.avatar) $("#hero-avatar").src = id.avatar;
  $("#hero-avatar").addEventListener("error", () => { $("#hero-avatar").src="media/images/profile.svg"; }, {once:true});

  $("#about-grid").innerHTML = (profile.about||[]).map(item=>`
    <article class="about-card reveal"><span class="card-number">${escapeHTML(item.number)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>`).join("");
  $("#focus-grid").innerHTML = (profile.focus||[]).map((item,i)=>`
    <article class="focus-card reveal"><span class="focus-index">DOMAIN / ${String(i+1).padStart(2,"0")}</span><h3>${escapeHTML(item.title)}</h3><div class="focus-detail">${escapeHTML(item.detail)}</div><p>${escapeHTML(item.description)}</p></article>`).join("");
  $("#tech-worked").innerHTML = (profile.technologies?.worked||[]).map(t=>`<span>${escapeHTML(t)}</span>`).join("");
  $("#tech-learning").innerHTML = (profile.technologies?.learning||[]).map(t=>`<span>${escapeHTML(t)}</span>`).join("");

  const projects = profile.projects || [];
  const projectGrid = $("#project-grid");
  function renderProjects(filter="all") {
    const list = projects.filter(p=>filter==="all" || p.stage===filter);
    $("#project-count").textContent = `${list.length} ${list.length===1?"project":"projects"}`;
    projectGrid.innerHTML = list.map((p,index)=>`
      <article class="project-card reveal">
        <div class="project-card-top"><span class="project-category">${escapeHTML(p.category)}</span><span class="status-pill ${escapeHTML(p.stage)}">${escapeHTML(p.status)}</span></div>
        <h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description)}</p>
        <div class="project-card-footer"><span class="project-role">${escapeHTML(p.role)}</span><button class="details-button" type="button" data-project="${projects.indexOf(p)}">View details <span>↗</span></button></div>
      </article>`).join("");
    if (window.IdentityMotion) window.IdentityMotion.observeNew();
  }
  renderProjects();
  $$(".filter-button").forEach(button=>button.addEventListener("click",()=>{
    $$(".filter-button").forEach(b=>b.classList.toggle("active",b===button));
    renderProjects(button.dataset.filter);
  }));

  const dialog=$("#project-dialog");
  projectGrid.addEventListener("click",event=>{
    const button=event.target.closest("[data-project]");
    if(!button)return;
    const p=projects[Number(button.dataset.project)];
    if(!p)return;
    $("#dialog-content").innerHTML=`
      <span class="dialog-kicker">${escapeHTML(p.category)} · ${escapeHTML(p.status)}</span>
      <h2>${escapeHTML(p.name)}</h2><p>${escapeHTML(p.details)}</p>
      <div class="dialog-meta"><span>Role: ${escapeHTML(p.role)}</span>${(p.stack||[]).map(s=>`<span>${escapeHTML(s)}</span>`).join("")}</div>`;
    dialog.showModal();
  });
  $("#dialog-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});

  $("#journey-grid").innerHTML=(profile.journey||[]).map(item=>`
    <article class="journey-card reveal"><span>${escapeHTML(item.step)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>`).join("");
  $("#principles-list").innerHTML=(profile.principles||[]).map(item=>`<li>${escapeHTML(item)}</li>`).join("");
  $("#strengths-list").innerHTML=(profile.strengths||[]).map(item=>`<span>${escapeHTML(item)}</span>`).join("");
  $("#growth-list").innerHTML=(profile.growth||[]).map(item=>`<span>${escapeHTML(item)}</span>`).join("");
  $("#goals-list").innerHTML=(profile.goals||[]).map(item=>`<li>${escapeHTML(item)}</li>`).join("");

  const groups=["Developer","Personal","Company","Community"];
  const labels={Developer:"Developer profiles",Personal:"Personal social channels",Company:"Rethertack · company channels",Community:"Community & gaming identities"};
  $("#presence-groups").innerHTML=groups.map(group=>{
    const cards=(profile.socials||[]).filter(s=>s.group===group).map(s=>{
      const inner=`<strong>${escapeHTML(s.name)}</strong><small class="handle">${escapeHTML(s.handle)}</small><small>${escapeHTML(s.description)}</small>`;
      return s.url?`<a class="presence-card" href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`:`<div class="presence-card no-link">${inner}</div>`;
    }).join("");
    return cards?`<article class="presence-group reveal"><h3>${labels[group]}</h3><div class="presence-cards">${cards}</div></article>`:"";
  }).join("");

  const contact=profile.contact||{};
  $("#email-link").href=`mailto:${contact.email||"mdeyasin855927@gmail.com"}`;
  $("#whatsapp-link").href=`https://wa.me/${contact.whatsapp||"8801979767578"}`;
  $("#contact-details").textContent=`${contact.email||""} · ${contact.phone||""}`;
  $("#vcard-button").addEventListener("click",()=>{
    const vcard=[
      "BEGIN:VCARD","VERSION:3.0",
      `N:Eyasin;MD;;;`,`FN:${id.name||"MD Eyasin"}`,
      `ORG:${id.company||"Rethertack"}`,
      `TITLE:${id.headline||"Technology Builder"}`,
      `TEL;TYPE=CELL,VOICE:${contact.phone||"+8801979767578"}`,
      `EMAIL;TYPE=INTERNET:${contact.email||"mdeyasin855927@gmail.com"}`,
      `URL:${id.website||"https://rethertack.github.io/Identity/"}`,
      `ADR;TYPE=WORK:;;${contact.location||"Gazipur"};;;;Bangladesh`,
      "END:VCARD"
    ].join("\r\n");
    const blob=new Blob([vcard],{type:"text/vcard;charset=utf-8"});
    const url=URL.createObjectURL(blob); const a=document.createElement("a");
    a.href=url;a.download="MD_Eyasin.vcf";document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Contact card prepared");
  });

  const form=$("#proposal-form"), preview=$("#proposal-preview"), copy=$("#copy-proposal"), gmail=$("#gmail-proposal"), whatsapp=$("#whatsapp-proposal");
  let proposalText="";
  const enableLink=(link,url)=>{link.href=url;link.classList.remove("disabled");link.removeAttribute("aria-disabled");link.target="_blank";link.rel="noopener noreferrer";};
  form.addEventListener("submit",event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form), get=name=>String(data.get(name)||"").trim();
    const optional=[["Position / Designation",get("position")],["Company / Organization",get("company")],["Age",get("age")],["Education level",get("education")],["Location",get("location")]].filter(([,v])=>v);
    const divider="━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";
    const lines=[
      "COLLABORATION REQUEST",
      "Prepared via MD Eyasin’s Digital Identity",
      "",
      "Hello Md Eyasin,",
      "",
      "I would like to discuss a potential collaboration with you.",
      "",
      divider,
      "CONTACT INFORMATION",
      divider,
      `Name                 : ${get("name")}`,
      `Email                : ${get("email")}`,
      `Phone / WhatsApp     : ${get("phone")}`,
      `Collaboration type   : ${get("category")}`,
      ...optional.map(([label,value])=>`${label.padEnd(20," ")} : ${value}`),
      "",
      divider,
      "ABOUT ME & MY PROPOSAL",
      divider,
      get("details"),
      "",
      "I would appreciate the opportunity to discuss this further.",
      "",
      "Best regards,",
      get("name"),
      "",
      "— Sent from MD Eyasin’s Digital Identity",
      "https://rethertack.github.io/Identity/"
    ];
    proposalText=lines.join("\n");
    preview.innerHTML=`<div class="proposal-document"><span class="doc-title">COLLABORATION REQUEST</span>\n\n${escapeHTML(proposalText.replace(/^COLLABORATION REQUEST\n/,""))}</div>`;
    copy.disabled=false;copy.textContent="Copy text";
    const subject=`Collaboration proposal — ${get("name")}`;
    enableLink(gmail,`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email||"mdeyasin855927@gmail.com")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(proposalText)}`);
    enableLink(whatsapp,`https://wa.me/${contact.whatsapp||"8801979767578"}?text=${encodeURIComponent(proposalText)}`);
    toast("Your proposal is ready");
  });
  copy.addEventListener("click",async()=>{
    if(!proposalText)return;
    try{await navigator.clipboard.writeText(proposalText);}
    catch{const temp=document.createElement("textarea");temp.value=proposalText;document.body.appendChild(temp);temp.select();document.execCommand("copy");temp.remove();}
    copy.textContent="Copied ✓";toast("Proposal copied");
    setTimeout(()=>copy.textContent="Copy text",1800);
  });

  const menu=$("#menu-toggle"), nav=$("#main-nav");
  menu.addEventListener("click",()=>{
    const open=menu.getAttribute("aria-expanded")!=="true";
    menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    nav.classList.toggle("open",open);
  });
  $$("#main-nav a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));
  if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(console.warn));
  if(window.IdentityMotion)window.IdentityMotion.observeNew();
});
