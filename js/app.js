/**
 * =========================================================================
 * THE GRAPHIC NOVEL MEMOIR — APPLICATION LOGIC
 * Native scroll stage · Illustrated space adventure
 * =========================================================================
 */

(function () {
  'use strict';

  // 1. Data Validation
  const DATA = window.PORTFOLIO_DATA || {};
  if (!DATA.personal) {
    console.error("PORTFOLIO_DATA is missing or not loaded.");
    return;
  }

  // DOM Elements
  const stage = document.getElementById("stage");



  const projectsGrid = document.getElementById("projectsGrid");
  const worksTabs = document.getElementById("worksTabs");
  const caseDrawer = document.getElementById("caseDrawer");
  const drawerPanel = document.getElementById("drawerPanel");
  const drawerContent = document.getElementById("drawerContent");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");



  const copyMailBtn = document.getElementById("copyMailBtn");
  const honkBtn = document.getElementById("honkBtn");





  // 2. Populate Static Narrative Data
  function populateData() {
    // Brand & Hero
    document.getElementById("brandName").textContent = DATA.personal.name || "AI Engineer";
    document.getElementById("brandStatus").textContent = "Building Systems";
    document.getElementById("heroName").textContent = DATA.personal.name || "AI Engineer";
    document.getElementById("heroRole").textContent = DATA.personal.role;
    document.getElementById("heroTagline").textContent = `"${DATA.personal.tagline}"`;


    // Social Links
    const socialsBar = document.getElementById("socialsBar");
    socialsBar.innerHTML = "";
    (DATA.personal.socials || []).forEach(soc => {
      const a = document.createElement("a");
      a.className = "btn-comic";
      a.href = soc.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = soc.name;
      socialsBar.appendChild(a);
    });

    // Initialize Works Tabs & Projects Carousel
    initWorksTabs();
    renderProjects("all");
  }

  // 3. Dynamic Category Tabs & Nesil Noble Horizontal Track
  function initWorksTabs() {
    if (!worksTabs) return;
    worksTabs.innerHTML = "";
    const allProjects = DATA.projects || [];

    const categories = ["All"];
    allProjects.forEach(p => {
      if (p.tab && !categories.includes(p.tab)) {
        categories.push(p.tab);
      }
    });

    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "tab-btn" + (cat === "All" ? " active" : "");
      btn.dataset.filter = cat;
      const count = cat === "All" ? allProjects.length : allProjects.filter(p => p.tab === cat).length;
      btn.textContent = `${cat} (${count})`;
      btn.setAttribute("aria-pressed", String(cat==="All"));
      worksTabs.appendChild(btn);

      btn.addEventListener("click", () => {
        worksTabs.querySelectorAll(".tab-btn").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed","false"); });
        btn.classList.add("active"); btn.setAttribute("aria-pressed","true");

        if (cat === "All") {
          jumpToScene("works", 0.15);
        } else {
          const cardIndex = allProjects.findIndex(p => p.tab === cat);
          if (cardIndex !== -1) {
            jumpToProjectCard(cardIndex, allProjects.length);
          }
        }
      });
    });
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";
    const list = DATA.projects || [];

    list.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.dataset.id = p.id;
      card.tabIndex=0;
      card.setAttribute("role","button");
      card.setAttribute("aria-label","Read case study: "+p.title);
      card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();card.click()}});
      card.addEventListener("focus",()=>{if(!caseDrawer.classList.contains("open")&&card.matches(":focus-visible")&&!flow)jumpToProjectCard(idx)});

      card.innerHTML = `
        <div>
          <div class="project-card-header">
            <div class="project-title-meta">
              <span class="project-num">ISSUE 0${idx + 1}</span>
              <span class="project-tag" style="background:${p.accent}">${p.tab}</span>
            </div>
            <span class="project-status">● ${p.status}</span>
          </div>

          <div class="project-cover-art" style="border-bottom: 3.5px solid ${p.accent}">
            
            <div class="cover-content">
              <div class="cover-badge">${p.tab}</div>
              <div class="cover-lead-title">${p.title}</div>
              <div class="cover-lead-subtitle">${p.tagline}</div>
            </div>
          </div>

          <div class="project-body" style="margin-top: 10px;">
            <div class="project-before-quote">"${p.beforeQuote}"</div>
            <div class="project-after-quote">"${p.afterQuote}"</div>
            <p class="project-summary">${p.description}</p>
          </div>
        </div>

        <div class="project-card-bottom">
          <div class="project-stack">
            ${p.stack.map(s => `<span class="stack-pill">${s}</span>`).join("")}
          </div>
          <div class="card-footer">
            <span class="open-case-btn">Read Case Study →</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => openCaseStudy(p));
      projectsGrid.appendChild(card);
    });

  }
  let previousFocus;
  function revealDrawer(){
    previousFocus=document.activeElement;
    stage.inert=true;
    document.documentElement.style.overflow='hidden';
    caseDrawer.classList.add('open');
    caseDrawer.setAttribute('aria-hidden','false');
    drawerPanel.scrollTop=0;
    drawerCloseBtn.focus({preventScroll:true});
  }
  caseDrawer.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return;
    const controls=caseDrawer.querySelectorAll('button,a[href]');
    const first=controls[0],last=controls[controls.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  function openCaseStudy(project) {
    drawerContent.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
        <span class="project-tag" style="background:${project.accent}; font-size:12px; padding:3px 10px;">${project.tab}</span>
        <span style="font-family:var(--font-mono); font-size:12px; font-weight:700;">${project.status}</span>
      </div>
      <h2 style="font-family:var(--font-display); font-size: clamp(28px, 3.5vw, 42px); font-weight:900; line-height:1.1; margin-top:8px;">
        ${project.title}
      </h2>
      <p style="font-size:16px; font-weight:600; color:var(--ink-soft);">${project.tagline}</p>

      <div class="comic-box" style="margin-top:16px; border-left: 5px solid ${project.accent};">
        <div class="comic-kicker">THE PROBLEM</div>
        <p style="font-size:15px; color:var(--ink);">${project.problem}</p>
      </div>

      <div class="comic-box" style="margin-top:14px; border-left: 5px solid var(--accent-teal);">
        <div class="comic-kicker" style="color:var(--accent-teal)">THE SOLUTION</div>
        <p style="font-size:15px; color:var(--ink);">${project.solution}</p>
      </div>

      <div style="margin-top:16px;">
        <h4 style="font-family:var(--font-display); font-size:16px; font-weight:700; margin-bottom:8px;">Key Engineering Highlights</h4>
        <ul style="list-style:none; display:flex; flex-direction:column; gap:8px;">
          ${project.highlights.map(h => `
            <li style="display:flex; align-items:flex-start; gap:8px; font-size:14.5px;">
              <span style="color:var(--accent-terracotta); font-weight:900;">✦</span>
              <span>${h}</span>
            </li>
          `).join("")}
        </ul>
      </div>

      <div style="margin-top:22px; padding-top:16px; border-top:2px dashed rgba(24,23,28,0.2); display:flex; flex-wrap:wrap; gap:12px;">
        ${project.demoUrl ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-comic solid">🚀 Launch Live App ↗</a>` : ''}
        ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-comic">📂 View Repository ↗</a>` : ''}
      </div>
    `;

    revealDrawer();
  }

  // 4b. Technical Dossier (Skills, Education, Certifications)
  function openDossierModal() {
    const skills = DATA.skills || {};
    const edu = DATA.education || [];
    const certs = DATA.certifications || [];

    drawerContent.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
        <span class="project-tag" style="background:#0A6FC2; font-size:12px; padding:3px 10px;">ENGINEER DOSSIER</span>
        <span style="font-family:var(--font-mono); font-size:12px; font-weight:700;">Parth Saxena · AI/ML Systems</span>
      </div>
      <h2 style="font-family:var(--font-display); font-size: clamp(28px, 3.5vw, 40px); font-weight:900; line-height:1.1; margin-top:8px;">
        Technical Specs & Credentials
      </h2>
      <p style="font-size:15px; font-weight:600; color:var(--ink-soft);">
        Deep-dive capabilities, academic trajectory, and certified skill proficiencies.
      </p>

      <!-- Technical Skills Grid -->
      <div style="margin-top:16px;">
        <div class="comic-kicker" style="color:var(--accent-terracotta);">✦ TECHNICAL ARSENAL</div>
        <div class="dossier-grid">
          ${Object.entries(skills).map(([category, items]) => `
            <div class="dossier-card">
              <h4>${category}</h4>
              <div class="dossier-tags">
                ${items.map(skill => `<span class="dossier-pill">${skill}</span>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Education Timeline -->
      <div class="comic-box" style="margin-top:20px; border-left: 5px solid var(--accent-gold);">
        <div class="comic-kicker">🎓 ACADEMIC BACKGROUND</div>
        <div>
          ${edu.map(e => `
            <div class="edu-item">
              <div>
                <strong style="font-family:var(--font-display); font-size:14.5px; color:var(--ink);">${e.degree}</strong>
                <p style="font-size:13px; color:var(--ink-soft);">${e.institution}</p>
              </div>
              <div style="text-align:right;">
                <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--accent-terracotta);">${e.period}</span>
                <p style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--accent-teal);">${e.score}</p>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Certifications -->
      <div class="comic-box" style="margin-top:16px; border-left: 5px solid var(--accent-teal);">
        <div class="comic-kicker" style="color:var(--accent-teal);">🏆 VERIFIED CERTIFICATIONS</div>
        <div>
          ${certs.map(c => `
            <div class="cert-item">
              <div>
                <strong style="font-size:14px; color:var(--ink);">${c.title}</strong>
                <p style="font-size:12.5px; color:var(--ink-soft);">→ ${c.issuer}</p>
              </div>
              <span class="project-tag" style="background:var(--ink); font-size:10px;">${c.badge}</span>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Quick Action Buttons -->
      <div style="margin-top:22px; padding-top:16px; border-top:2px dashed rgba(24,23,28,0.2); display:flex; flex-wrap:wrap; gap:12px;">
        <a href="mailto:${DATA.personal.email}" class="btn-comic solid">✉️ Get in Touch (Email)</a>
        <a href="${(DATA.personal.socials && DATA.personal.socials[0]) ? DATA.personal.socials[0].url : 'https://github.com/Kris-Zar'}" target="_blank" rel="noopener noreferrer" class="btn-comic">📂 GitHub Profile ↗</a>
      </div>
    `;

    revealDrawer();
  }

  function closeCaseStudy() {
    caseDrawer.classList.remove("open");
    caseDrawer.setAttribute("aria-hidden", "true");

    stage.inert=false;
    document.documentElement.style.overflow='';
    previousFocus?.focus({preventScroll:true});
  }

  drawerCloseBtn.addEventListener("click", closeCaseStudy);

  caseDrawer.addEventListener("click", (e) => {
    if (e.target === caseDrawer) {
      closeCaseStudy();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && caseDrawer.classList.contains("open")) {
      closeCaseStudy();
    }
  });

  function setupHonk() {
    if (!honkBtn) return;
    honkBtn.addEventListener("click", () => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(420, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.18);

        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);

        // Visual bounce on button
        honkBtn.animate([{scale:'1.25'},{scale:'1'}],250); osc.onended=()=>ctx.close();
      } catch (err) {
        console.log("Audio not allowed yet", err);
      }
    });
  }

  // 11. Copy Email Interaction
  copyMailBtn.addEventListener("click", () => {
    const email = DATA.personal.email || "parth_saxena44@yahoo.com";
    if(!navigator.clipboard){location.href='mailto:'+email;return}
    navigator.clipboard.writeText(email).then(() => {
      const orig = copyMailBtn.innerHTML;
      copyMailBtn.innerHTML = `<span>${email}</span> <span style="color:var(--accent-teal);">✓ Copied!</span>`;
      setTimeout(() => { copyMailBtn.innerHTML = orig; }, 2200);
    }).catch(() => {
      window.location.href = `mailto:${email}`;
    });
  });

  // 11b. Technical Dossier Modal Triggers
  const dossierBtn = document.getElementById("dossierBtn");
  const navDossierBtn = document.getElementById("navDossierBtn");
  if (dossierBtn) dossierBtn.addEventListener("click", openDossierModal);
  if (navDossierBtn) navDossierBtn.addEventListener("click", openDossierModal);


  const sections=Array.from(stage.querySelectorAll('.scene'));
  const byId=id=>document.getElementById(id);
  const track=byId('track'),space=byId('scrollSpace');
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  let distance=0,unit=0,flow=false,targets={},offsets=[],queued=false,active=-1;
  function move(y){
    window.scrollTo({top:y,behavior:quiet.matches||Math.abs(y-scrollY)>innerHeight*2?'instant':'smooth'});
  }
  function jumpToScene(key){
    if(!Object.hasOwn(targets,key))return;
    if(flow)byId('scene-'+key).scrollIntoView({block:'start',behavior:quiet.matches?'instant':'smooth'});
    else move(targets[key]);
    if(key==='works'&&flow)byId('scene-works').scrollLeft=0;
  }
  function jumpToProjectCard(i){
    if(flow)byId('scene-works').scrollTo({left:offsets[i],behavior:quiet.matches?'instant':'smooth'});
    else move(targets.works+offsets[i]*1.25);
  }
  function measure(){
    const fraction=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
    const before=flow;
    flow=quiet.matches||innerWidth<960||innerHeight<705;
    document.body.classList.toggle('flow',flow);
    const width=stage.clientWidth; if(!flow)byId("scene-works").scrollLeft=0;
    unit=Math.round(innerHeight*1.28);
    distance=Math.max(0,track.scrollWidth-width);
    const box=track.getBoundingClientRect();
    offsets=Array.from(projectsGrid.children,c=>{
      const b=c.getBoundingClientRect();
      return Math.min(distance,Math.max(0,b.left-box.left+(b.width-width)/2));
    });
    const end=4*unit+distance*1.25;
    targets={hero:0,belief:unit,craft:2*unit,origin:3*unit,works:4*unit,philosophy:end+unit,kanpur:end+2*unit,contact:end+3*unit};
    space.style.height=flow?'0':(targets.contact+innerHeight)+'px';
    if(!flow&&before===flow&&scrollY>0)window.scrollTo(0,Math.round(fraction*targets.contact));
    active=-1;
    draw();
  }
  function draw(){
    queued=false;
    const y=scrollY;
    const progress=flow?0:Math.min(4,y/unit)+Math.max(0,(y-targets.works-distance*1.25)/unit);
    const index=Math.min(7,Math.max(0,Math.round(progress)));
    if(index!==active){
      active=index;
      sections.forEach((el,i)=>{
        el.inert=!flow&&i!==index;
        el.classList.toggle('active',flow||i===index);
        el.style.pointerEvents=el.inert?'none':'auto';
      });
    }
    sections.forEach((el,i)=>{
      const d=progress-i;
      const alpha=flow?1:1-smooth((Math.abs(d)-.17)/.65);
      el.style.visibility=alpha>0?'visible':'hidden';
      el.style.opacity=alpha;
      el.style.transform=flow||i===0?'none':'translate3d(0,'+(-d*18)+'vh,0) scale('+(1-.07*Math.abs(d))+')';
    });
    const travel=clamp((y-targets.works)/Math.max(1,distance*1.25));
    track.style.transform=flow?'none':'translate3d('+(-travel*distance)+'px,0,0)';
    const lift=smooth(progress);
    byId('pilot').style.transform='translate3d('+lift*46+'vw,'+(-lift*43)+'vh,0) rotate('+(-lift*18)+'deg) scale('+(1+.45*lift)+')';
    byId('heroTextWrap').style.transform='translateY('+(-lift*18)+'vh)';
    byId('orbit').style.transform='scale('+(1+.09*lift+.05*travel)+')';
    byId('dusk').style.opacity=flow?0:smooth(progress-1)*(1-smooth(progress-3))+smooth(progress-4)*(1-smooth(progress-5));
    byId('river').style.opacity=flow?0:smooth(progress-5)*(1-smooth(progress-6));
  }
  document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>jumpToScene(b.dataset.jump)));
  function route(){
    const hash=location.hash.replace(/^#(scene-)?/,'').toLowerCase();
    const key=({home:'hero',work:'works',about:'kanpur',skills:'craft'})[hash]||hash;
    if(key)jumpToScene(key);
  }
  populateData();setupHonk();measure();route();
  addEventListener('hashchange',route);
  addEventListener('scroll',()=>{if(!flow&&!queued){queued=true;requestAnimationFrame(draw)}},{passive:true});
  addEventListener('resize',measure);
  quiet.addEventListener('change',measure);
  document.fonts.ready.then(measure);
})();
