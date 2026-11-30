(() => {
  const data = window.PORTFOLIO || {};
  const $ = (s, root = document) => root.querySelector(s);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const drawing = kind => {
    const common = `fill="none" stroke="#35564d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"`;
    if (kind === "site") return `<svg viewBox="0 0 420 260" aria-label="Abstract site plan illustration"><g ${common}><path d="M52 202 102 65 326 65 373 202Z"/><path d="M90 173 128 88h171l31 85Z"/><path d="M144 87v86m66-86v86m63-86v86M84 187h252M116 124h190M105 150h210"/><path d="M63 220h294M81 232h260" stroke-dasharray="4 5"/></g><g fill="#e9754f"><circle cx="103" cy="65" r="5"/><circle cx="326" cy="65" r="5"/><circle cx="210" cy="173" r="5"/></g><text x="160" y="48" fill="#bd6747" font-size="10" font-family="monospace">SITE / PLAN</text><text x="130" y="249" fill="#687b6e" font-size="9" font-family="monospace">GRID / 01—A</text></svg>`;
    if (kind === "terrain") return `<svg viewBox="0 0 420 260" aria-label="Abstract contour study illustration"><g fill="none" stroke="#657c69" stroke-width="1.5"><path d="M28 207c55-64 54-123 119-141s103 78 178 49 55-44 85-64"/><path d="M30 218c68-56 62-110 126-124s98 69 163 40 61-40 90-58"/><path d="M34 232c82-46 74-93 135-105s87 59 151 30 56-31 82-46"/><path d="M42 246c87-36 82-74 141-86s78 48 137 19 50-24 72-35"/><path d="M76 186c43-45 44-77 82-88s71 50 119 30 44-26 76-43" stroke-dasharray="4 4"/></g><path d="M67 196 129 85l86 40 79-19 65-40" fill="none" stroke="#e9754f" stroke-width="2.5"/><circle cx="129" cy="85" r="5" fill="#e9754f"/><circle cx="294" cy="106" r="5" fill="#e9754f"/><text x="26" y="34" fill="#bd6747" font-size="10" font-family="monospace">CONTOUR / STUDY</text></svg>`;
    return `<svg viewBox="0 0 420 260" aria-label="Abstract structural study illustration"><g ${common}><path d="M37 193h346M63 193 97 94l34 99 34-133 34 133 34-104 34 104 34-64 34 64"/><path d="M97 94 165 59l68 29 68-29M131 193l68-33 68 33M165 59l34 101 34-72"/><path d="M45 210h330M70 222h280" stroke-dasharray="4 5"/></g><g fill="#e9754f"><circle cx="165" cy="59" r="5"/><circle cx="233" cy="88" r="5"/></g><text x="28" y="43" fill="#bd6747" font-size="10" font-family="monospace">STRUCTURAL STUDY / RC</text></svg>`;
  };
  const setText = (sel, value) => { const n = $(sel); if (n) n.textContent = value || ""; };
  const brand = (selector) => { const n = $(selector); if (n) n.innerHTML = `${esc((data.name || "[YOUR NAME]").toUpperCase())}<small> ${esc((data.title || "CIVIL ENGINEER").toUpperCase())}</small>`; };
  document.title = `${data.name || "[Your Name]"} — ${data.title || "Civil Engineer"}`;
  brand(".site-header .wordmark span:nth-child(2)"); brand(".site-footer .wordmark span:nth-child(2)");
  setText(".hero-kicker", data.specialty || "[Your specialty or focus]");
  const heroIntro = $(".hero-intro");
  if (heroIntro) heroIntro.textContent = data.heroIntro || `I’m ${data.name || "[Your Name]"}, a ${(data.title || "civil engineer").toLowerCase()} focused on ${data.specialty || "[your interests, specialty, or the kind of work you want to do]"}. Explore the projects, skills, and credentials that shape my practice.`;
  const meta = document.querySelectorAll(".hero-meta b"); if (meta[0]) meta[0].textContent = data.city || "[City, Country]"; if (meta[1]) meta[1].textContent = data.focus || data.specialty || "[Your engineering focus]";
  setText("#about-copy", data.about || "[Write a short professional bio]"); setText("#skills-copy", data.skillsIntro || "[Describe your strengths and how you use them]");
  setText("#resume-copy", data.resumeNote || "Add your résumé PDF when it is ready."); setText("#contact-copy", data.contactText || "[Add a short invitation to connect]"); setText("#year", new Date().getFullYear());
  const bridgeGame = $("#bridge-game"), bridgeResult = $("#bridge-result"), bridgeTest = $("#bridge-test"), testCar = $("#test-car");
  if (bridgeGame && bridgeResult && bridgeTest && testCar) {
    const svg = $(".bridge-game-svg", bridgeGame), memberLayer = $("#game-members", bridgeGame);
    const nodes = [...bridgeGame.querySelectorAll(".connect-node")];
    const nodePositions = Object.fromEntries(nodes.map(node => [node.dataset.node, { x: Number(node.getAttribute("cx")), y: Number(node.getAttribute("cy")) }]));
    const members = new Map();
    let selectedNode = null;
    const edgeKey = (a, b) => [a, b].sort().join(":");
    const adjacentBottoms = { T0: ["B0", "B1"], T1: ["B1", "B2"], T2: ["B2", "B3"], T3: ["B3", "B4"] };
    const completeTriangles = () => Object.entries(adjacentBottoms).filter(([top, bottoms]) => bottoms.every(bottom => members.has(edgeKey(top, bottom)))).length;
    const updateNodeTargets = () => {
      nodes.forEach(node => {
        const id = node.dataset.node;
        node.classList.toggle("is-selected", id === selectedNode);
        node.setAttribute("aria-pressed", String(id === selectedNode));
        const validTarget = selectedNode && ((adjacentBottoms[selectedNode] || []).includes(id) || (adjacentBottoms[id] || []).includes(selectedNode));
        node.classList.toggle("is-target", Boolean(validTarget && id !== selectedNode && !members.has(edgeKey(selectedNode, id))));
      });
    };
    const addMember = (a, b) => {
      const key = edgeKey(a, b), start = nodePositions[a], end = nodePositions[b];
      const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
      group.setAttribute("class", "game-member-group"); group.dataset.edge = key;
      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      const hitLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
      [line, hitLine].forEach(member => { member.setAttribute("x1", start.x); member.setAttribute("y1", start.y); member.setAttribute("x2", end.x); member.setAttribute("y2", end.y); });
      line.setAttribute("class", "game-member");
      hitLine.setAttribute("class", "game-member-hit"); hitLine.setAttribute("tabindex", "0"); hitLine.setAttribute("role", "button");
      hitLine.setAttribute("aria-label", `Remove member between ${a} and ${b}`); hitLine.dataset.edge = key;
      group.append(line, hitLine); memberLayer.appendChild(group); members.set(key, group);
    };
    const refreshGameStatus = () => {
      bridgeResult.textContent = `${members.size} members connected · Click a member to remove it.`;
    };
    const handleNode = node => {
      if (bridgeTest.disabled) return;
      if (!selectedNode) { selectedNode = node.dataset.node; updateNodeTargets(); return; }
      const target = node.dataset.node, key = edgeKey(selectedNode, target);
      if (target === selectedNode) { selectedNode = null; updateNodeTargets(); return; }
      const validTarget = ((adjacentBottoms[selectedNode] || []).includes(target) || (adjacentBottoms[target] || []).includes(selectedNode));
      if (!validTarget) { bridgeResult.textContent = "Connect an upper joint to one of its neighboring deck joints."; return; }
      if (members.has(key)) { selectedNode = null; bridgeResult.textContent = "That member is already added. Click its line to remove it."; updateNodeTargets(); return; }
      addMember(selectedNode, target); selectedNode = null; updateNodeTargets(); refreshGameStatus();
    };
    nodes.forEach(node => {
      node.addEventListener("click", () => handleNode(node));
      node.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleNode(node); } });
    });
    memberLayer?.addEventListener("click", event => {
      const line = event.target.closest(".game-member-hit"); if (!line || bridgeTest.disabled) return;
      const group = line.parentElement; members.delete(line.dataset.edge); group.remove(); refreshGameStatus();
    });
    memberLayer?.addEventListener("keydown", event => {
      const line = event.target.closest(".game-member-hit");
      if (line && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); line.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
    });
    bridgeTest.addEventListener("click", () => {
      const passes = completeTriangles() >= 3;
      bridgeTest.disabled = true;
      bridgeTest.innerHTML = "Car on the move… <span aria-hidden=\"true\">↗</span>";
      bridgeResult.textContent = passes ? "The car is crossing your bridge…" : "Bridge design not passed.";
      testCar.style.setProperty("--car-pass-distance", `${svg.getBoundingClientRect().width * .7}px`);
      testCar.style.setProperty("--car-stop-distance", `${svg.getBoundingClientRect().width * .28}px`);
      testCar.classList.remove("drive-pass", "drive-stop");
      testCar.classList.add("is-resetting");
      void testCar.getBoundingClientRect();
      requestAnimationFrame(() => {
        testCar.classList.remove("is-resetting");
        void testCar.getBoundingClientRect();
        requestAnimationFrame(() => testCar.classList.add(passes ? "drive-pass" : "drive-stop"));
      });
      window.setTimeout(() => {
        bridgeTest.disabled = false;
        bridgeTest.innerHTML = "Test again <span aria-hidden=\"true\">→</span>";
        bridgeResult.textContent = passes ? "Bridge design passed! The car crossed your truss." : "Bridge design not passed.";
      }, passes ? 2400 : 1150);
    });
    svg?.addEventListener("click", event => { if (event.target === svg) { selectedNode = null; updateNodeTargets(); } });
    refreshGameStatus();
  }
  const facts = $("#about-facts"); if (facts) facts.innerHTML = (data.facts || []).map(f => `<div><div class="fact-label">${esc(f.label)}</div><div class="fact-value">${(Array.isArray(f.value) ? f.value : [f.value]).map(line => `<span>${esc(line)}</span>`).join("")}</div></div>`).join("");
  const projects = data.projects || [], grid = $("#project-grid");
  setText(".nav-count", String(projects.length).padStart(2, "0"));
  setText('.filter[data-filter="all"] span', String(projects.length).padStart(2, "0"));
  setText("#visible-count", String(projects.length).padStart(2, "0"));
  function projectCard(p) { return `<article class="project-card reveal" tabindex="0" role="button" aria-label="Explore ${esc(p.title)}" data-project="${esc(p.number)}"><div class="project-visual ${esc(p.color || "sage")}"><span class="badge-no">${esc(p.number)} / 0${projects.length}</span>${p.image ? `<img class="project-photo" src="${esc(p.image)}" alt="${esc(p.title)} project photo">` : drawing(p.drawing)}<span class="image-label">${p.image ? "PROJECT PHOTO" : "ENGINEERING ILLUSTRATION"}</span></div><div class="project-info"><div class="project-meta"><span>${esc(p.year)}</span><span>${esc(p.location)}</span></div><h3 class="project-title">${esc(p.title)}</h3><p class="project-desc">${esc(p.short)}</p><div class="project-bottom"><span class="project-type">${esc(p.type)}</span><span class="project-open" aria-hidden="true">↗</span></div></div></article>`; }
  if (grid) grid.innerHTML = projects.map(projectCard).join("");
  const filters = [...document.querySelectorAll(".filter")];
  filters.forEach(btn => btn.addEventListener("click", () => { filters.forEach(b => b.classList.toggle("active", b === btn)); const value = btn.dataset.filter; let count = 0; document.querySelectorAll(".project-card").forEach(card => { const p = projects.find(x => x.number === card.dataset.project); const show = value === "all" || p?.category === value; card.hidden = !show; if (show) count++; }); setText("#visible-count", String(count).padStart(2, "0")); }));
  const licenses = $("#license-list"); if (licenses) licenses.innerHTML = (data.licenses || []).map((c, i) => `<article class="credential-row reveal"><span class="credential-no">0${i + 1}</span><span class="credential-title">${esc(c.title)}</span><span class="credential-meta">${esc(c.issuer)}</span><span class="credential-meta">${esc(c.date)}</span><a class="credential-mark credential-action" href="${esc(c.verifyUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Verify ${esc(c.title)} with PRC">↗</a></article>`).join("");
  const certs = $("#credential-list"); if (certs) certs.innerHTML = (data.certificates || []).map((c, i) => `<article class="credential-row reveal"><span class="credential-no">0${i + 1}</span><span class="credential-title">${esc(c.title)}</span><span class="credential-meta">${esc(c.issuer)}</span><span class="credential-meta">${esc(c.date)}</span><button class="credential-mark credential-action certificate-view" type="button" data-certificate="${i}" aria-label="View ${esc(c.title)} certificate">↗</button></article>`).join("");
  const skills = $("#skill-cloud"); if (skills) skills.innerHTML = (data.skills || []).map(group => `<section class="skill-group"><h3 class="skill-group-title">${esc(group.group)}</h3><div class="skill-group-items">${group.items.map(item => `<span class="skill-chip">${esc(item)}</span>`).join("")}</div></section>`).join("");
  const resume = $("#resume-link");
  if (resume && data.resumeFile) { resume.href = data.resumeFile; resume.target = "_blank"; resume.rel = "noopener"; resume.removeAttribute("download"); resume.removeAttribute("aria-disabled"); resume.innerHTML = 'View résumé <span>↗</span>'; $(".resume-help").textContent = "PDF READY · OPENS IN A NEW TAB"; $("#resume-copy").textContent = data.resumeNote || "A concise overview of my background, experience, and contact details."; }
  else resume?.addEventListener("click", e => { e.preventDefault(); toast("Add your résumé PDF in assets/ and set resumeFile in site-data.js."); });
  const email = $("#contact-email");
  if (email) { if (data.email) { email.href = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent("Portfolio inquiry")}`; email.innerHTML = "Email me <span>↗</span>"; } else { email.href = "#contact"; email.setAttribute("aria-disabled", "true"); email.addEventListener("click", e => { e.preventDefault(); toast("Add your email in site-data.js to activate this button."); }); } }
  const phone = $("#contact-phone");
  if (phone) { if (data.phone) { phone.href = `tel:${String(data.phone).replace(/[^\d+]/g, "")}`; phone.textContent = `Call ${data.phone}`; } else phone.remove(); }
  if (data.linkedin) { const social = $(".contact-bottom"); const link = document.createElement("a"); link.href = data.linkedin; link.target = "_blank"; link.rel = "noreferrer"; link.textContent = "LINKEDIN ↗"; link.className = "mono tiny"; social?.appendChild(link); }
  const dialog = $("#project-dialog"), dialogBody = $("#dialog-body");
  document.querySelectorAll(".certificate-view").forEach(button => button.addEventListener("click", () => {
    const c = (data.certificates || [])[Number(button.dataset.certificate)];
    if (!c?.image) { toast("Add this certificate image path in site-data.js."); return; }
    if (!dialog || !dialogBody) return;
    dialogBody.innerHTML = `<div class="certificate-preview-wrap"><img class="certificate-preview" src="${esc(c.image)}" alt="${esc(c.title)} certificate" draggable="false"><div class="dialog-content"><span class="mono tiny">${esc(c.issuer)} · ${esc(c.date)}</span><h3 id="dialog-title">${esc(c.title)}</h3></div></div>`;
    dialogBody.querySelector(".certificate-preview")?.addEventListener("contextmenu", event => event.preventDefault());
    dialog.showModal();
  }));
  function openProject(p) { if (!dialog || !dialogBody) return; dialogBody.innerHTML = `<div class="dialog-hero"><div class="project-visual ${esc(p.color || "sage")}">${p.image ? `<img class="project-photo" src="${esc(p.image)}" alt="${esc(p.title)} project photo">` : drawing(p.drawing)}</div></div><div class="dialog-content"><span class="mono tiny">${esc(p.number)} / ${esc(p.type)} · ${esc(p.year)}</span><h3 id="dialog-title">${esc(p.title)}</h3><p>${esc(p.short)}</p><div class="dialog-details"><div class="detail-box"><span class="mono tiny">ROLE</span><p>${esc(p.role)}</p></div><div class="detail-box"><span class="mono tiny">LOCATION</span><p>${esc(p.location)}</p></div><div class="detail-box"><span class="mono tiny">SCOPE</span><p>${esc(p.scope)}</p></div><div class="detail-box"><span class="mono tiny">TOOLS & METHODS</span><p>${esc(p.tools)}</p></div><div class="detail-box"><span class="mono tiny">OUTCOME / LEARNING</span><p>${esc(p.outcome)}</p></div></div></div>`; dialog.showModal(); }
  document.querySelectorAll(".project-card").forEach(card => { const go = () => { const p = projects.find(x => x.number === card.dataset.project); if (p) openProject(p); }; card.addEventListener("click", go); card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
  $("#dialog-close")?.addEventListener("click", () => dialog.close()); dialog?.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  const menu = $("#menu-toggle"), nav = $(".main-nav");
  menu?.addEventListener("click", () => { const open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu?.setAttribute("aria-expanded", "false"); }));
  function toast(message) { const t = $("#toast"); if (!t) return; t.textContent = message; t.classList.add("show"); clearTimeout(window._toastTimer); window._toastTimer = setTimeout(() => t.classList.remove("show"), 2800); }
  const io = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in-view"); io.unobserve(entry.target); } }), { threshold: .12 });
  document.querySelectorAll(".reveal,.section-heading,.about-note,.about-side,.resume-card,.contact-top").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  const sections = [...document.querySelectorAll("main section[id]")], navLinks = [...document.querySelectorAll(".main-nav a")];
  const sectionIO = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("current", a.hash === "#" + e.target.id)); }), { rootMargin: "-25% 0px -65% 0px" }); sections.forEach(s => sectionIO.observe(s));
  const fill = $("#scroll-meter-fill"); window.addEventListener("scroll", () => { const max = document.documentElement.scrollHeight - innerHeight; fill.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`; }, { passive: true });
})();
