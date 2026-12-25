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
  const pilot=byId('pilot'),orbit=byId('orbit'),dusk=byId('dusk'),river=byId('river');
  const traveller=byId("marsPilot"),lab=byId("lab"),lens=byId("lens");
  const title=byId('heroTextWrap'),hint=byId('scrollHint');
  const ramp=(v,a,b)=>smooth((v-a)/(b-a));
  const mix=(a,b,t)=>a+(b-a)*t;
  const pose=(x,y,z=1,r=0)=>'translate3d('+x+'px,'+y+'px,0) rotate('+r+'deg) scale('+z+')';
  const reading=[.12,.58,.66,.72,.45,.64,.65,0];
  const journeys=[1.2,2.2,1.52,1.87,1.22,2.65,1.57,0];
  const cardRate=1.85,contentStarts=[],contentEnds=[];
  let flow=false,targets={},starts=[],ends=[],offsets=[],active=-1;
  let w,h,skyW,skyH,px,py,baseX,baseY,ship,trackLength;
  let shown=0,queued=false,last=0,direct=null;
  function move(y){
    // Long navigation jumps bypass unrelated chapters. The explore button flies.
    const far=Math.abs(y-scrollY)>Math.max(starts[1]+1,innerHeight*2);
    direct=far?y:null;
    window.scrollTo({top:y,behavior:far?'instant':'smooth'});
    schedule();
  }
  function jumpToScene(key){
    if(!Object.hasOwn(targets,key))return;
    if(flow)byId('scene-'+key).scrollIntoView({block:'start',behavior:'instant'});
    else move(targets[key]);
    if(key==='works'&&flow)byId('scene-works').scrollLeft=0;
  }
  function jumpToProjectCard(i){
    if(flow)byId('scene-works').scrollTo({left:offsets[i],behavior:'instant'});
    else move(contentStarts[4]+offsets[i]*cardRate);
  }
  function measure(){
    const previous=flow;
    const fraction=scrollY/Math.max(1,ends[7]||1);
    flow=quiet.matches;
    document.body.classList.toggle('flow',flow);
    w=stage.clientWidth;h=stage.clientHeight;
    sections.forEach(el=>el.style.transform='none');
    pilot.style.transform=track.style.transform='none';
    const box=track.getBoundingClientRect();
    trackLength=Math.max(0,track.scrollWidth-w);
    offsets=Array.from(projectsGrid.children,c=>{
      const b=c.getBoundingClientRect();
      return Math.min(trackLength,Math.max(0,b.left-box.left+(b.width-w)/2));
    });
    const frame=stage.getBoundingClientRect(),p=pilot.getBoundingClientRect();
    px=p.left-frame.left-stage.clientLeft+p.width/2;
    py=p.top-frame.top-stage.clientTop+p.height/2;
    ship=Math.min(p.width,p.height);
    // The painted planet is centred at (1458,658) on the 1672 x 941 plate.
    const cover=Math.max(w/1672,h/941);
    skyW=1672*cover;skyH=941*cover;
    orbit.style.width=skyW+'px';orbit.style.height=skyH+'px';
    for(const plate of [dusk,lab]){plate.style.width=skyW+"px";plate.style.height=skyH+"px"}
    baseX=Math.min(w-Math.max(40,69*cover),w*.5+622*cover);
    baseY=Math.min(h*.70,h*.5+187.5*cover);
    const unit=Math.max(560,innerHeight);
    let cursor=0;
    sections.forEach((el,i)=>{
      targets[el.id.slice(6)]=starts[i]=cursor;
      const pan=i===4?trackLength*cardRate:Math.max(0,el.offsetHeight-h);
      const hold=unit*reading[i];
      contentStarts[i]=cursor+hold*.5;
      contentEnds[i]=contentStarts[i]+pan;
      cursor+=hold+pan;
      ends[i]=cursor;
      cursor+=unit*journeys[i];
    });
    space.style.height=flow?'0':(ends[7]+innerHeight)+'px';
    if(!flow){
      byId('scene-works').scrollLeft=0;
      if(!previous&&active>=0&&scrollY>0)window.scrollTo({top:fraction*ends[7],behavior:'instant'});
    }
    active=-1;direct=null;shown=scrollY;draw();
  }
  function flight(t){
    orbit.style.opacity=1;
    const fly=ramp(t,.015,.56),follow=ramp(t,.37,.61),zoom=ramp(t,.595,.91);
    const radius=skyW*31/836;
    const approach=1+.42*follow;
    const magnify=approach*Math.pow(Math.max(1.5,.66*h/(1.42*radius)),zoom);
    const cx=mix(mix(baseX,w*.62,follow),w*.5,zoom);
    const cy=mix(mix(baseY,h*.59,follow),h*.84,zoom);
    // Keep the planet locked to the camera, including on portrait screens.
    const x=Math.max(w-skyW*magnify,Math.min(0,cx-1458/1672*skyW*magnify));
    const y=Math.max(h-skyH*magnify,Math.min(0,cy-658/941*skyH*magnify));
    orbit.style.transform=pose(x,y,magnify);
    const arc=Math.sin(Math.PI*fly);
    const size=mix(ship,Math.min(ship*.25,radius*1.3),fly)*magnify/approach;
    const tx=mix(px,x+1458/1672*skyW*magnify,fly)-w*.045*arc;
    const narrow=w<740;
    const ty=mix(py,y+658/941*skyH*magnify-radius*magnify-size*.36,fly)-h*(narrow?.23-.38*ramp(t,.16,.3):.23)*arc;
    pilot.style.transform=pose(tx-px,ty-py,size/Math.max(1,ship),-22*arc+8*fly);
    pilot.style.opacity=1-ramp(t,.655,.805);
    title.style.opacity=1-ramp(t,.015,.21);
    title.style.transform=pose(0,-h*.11*fly,1-.24*fly);
    hint.style.opacity=1-ramp(t,0,.1);
    hint.style.visibility=t>.1?'hidden':'visible';
    dusk.style.opacity=ramp(t,.695,.89);
    dusk.style.transform=pose(0,h*.08*(1-zoom),1.24-.24*zoom);
  }
  function draw(){
    const y=flow?0:Math.max(0,shown);
    let i=0;
    while(i<7&&y>=starts[i+1])i++;
    const t=i===7?0:clamp((y-ends[i])/(starts[i+1]-ends[i]));
    const progress=i+t;
    const flightTime=i===0?t*.36:.36+t*.64;
    const index=i+(t>(i===0?.80:i===1?.64:.5)?1:0);
    if(index!==active){
      active=index;
      sections.forEach((el,j)=>{
        el.inert=!flow&&j!==index;
        el.classList.toggle('active',flow||j===index);
        el.style.pointerEvents=el.inert?'none':'auto';
      });
    }
    sections.forEach((el,j)=>{
      const d=progress-j;
      let alpha=1,transform='none';
      if(!flow&&j===0)alpha=i<2?1-ramp(flightTime,.79,.86):0;
      else if(!flow){
        const arrival=j===1?ramp(progress,.72,.98):j===2?ramp(d,-.38,-.06):j===4||j===6||j===7?ramp(d,-.24,-.035):ramp(d,-.54,-.13);
        const exit=j===1?ramp(d,.23,.44):j===3||j===5||j===6?ramp(d,.1,.37):ramp(d,.13,.54);
        alpha=arrival*(1-exit);
        const pan=j===4?0:Math.max(0,Math.min(contentEnds[j]-contentStarts[j],y-contentStarts[j]));
        const up=1-arrival;
        if(j===1)transform=pose(-w*.05*exit,h*(.055*up-.045*exit)-pan,1-.06*up-.08*exit);
        else transform=pose((j%2?1:-1)*w*.044*exit,h*(.14*up-.055*exit)-pan,
          1-.24*up+.40*exit);
      }
      el.style.visibility=alpha>0?'visible':'hidden';
      el.style.opacity=alpha;
      el.style.transform=transform;
    });
    const travel=clamp((y-contentStarts[4])/Math.max(1,contentEnds[4]-contentStarts[4]));
    track.style.transform=flow?'none':pose(-travel*trackLength,0);
    if(progress<2)flight(flightTime);
    if(flow||progress<1||progress<2&&flightTime<=.69){
      traveller.style.opacity=lab.style.opacity=lens.style.opacity=0;
      return;
    }
    // On Mars the camera follows the same pilot back toward the painted dome.
    // The lower lane remains free of panels, even when a tall panel pans.
    const arrival=progress<2?ramp(flightTime,.69,1):1;
    const approach=ramp(progress,2.02,3.47);
    const enter=ramp(progress,3.33,3.83);
    const inside=ramp(progress,3.55,3.80);
    const stationX=skyW*37/480,stationY=skyH*208/270;
    const stationScale=1.10+.29*approach;
    const push=Math.pow(Math.max(1,1.35*w/(skyW*.18)),enter);
    const zoom=stationScale*push;
    const anchorX=mix(Math.min(stationX*stationScale,w*.14),w*.5,enter);
    const anchorY=mix(h*.87,h*.50,enter);
    const left=Math.max(w-skyW*zoom,Math.min(0,anchorX-stationX*zoom));
    const top=Math.max(h-skyH*zoom,Math.min(0,anchorY-stationY*zoom));
    const domeX=left+stationX*zoom,domeY=top+stationY*zoom;
    if(progress<3.81){
      dusk.style.transform=pose(left,top,zoom);
      if(progress>=2)dusk.style.opacity=1;
      const leg=.62*ramp(progress,2.02,2.98)+.38*ramp(progress,3.02,3.53);
      const shipSize=Math.min(w*.22,h*.158,169)*mix(1,.43,leg);
      const shipX=mix(w*(1.06-.21*arrival),domeX,leg);
      const shipY=mix(h*.896,domeY,leg)-h*.032*Math.sin(leg*Math.PI);
      traveller.style.transform=pose(shipX-80,shipY-80,shipSize/160,6-13*Math.sin(leg*Math.PI))+' scaleX(-1)';
      traveller.style.opacity=arrival*(1-ramp(progress,3.44,3.58));
    }else{
      traveller.style.opacity=dusk.style.opacity=0;
    }

    // The large objective faces the green planet. Follow the small ocular
    // at (1454.5, 656.5) in the 1672 x 941 illustration.
    const aim=ramp(progress,5.44,5.72);
    const through=ramp(progress,5.55,5.91);
    const sky=ramp(progress,6.22,6.88);
    const radius=skyW*9.5/1672;
    const depth=Math.pow(Math.hypot(w,h)*.56/radius,through);
    const scale=1+.16*(1-inside)+.045*travel*(1-ramp(progress,5.03,5.32));
    const labScale=mix(scale,1.5,aim)*depth;
    // Frame both ends on desktop. On narrow screens, pan from planet to eyepiece.
    const focalX=1454.5/1672,focalY=656.5/941;
    const framing=Math.min(.65,.45+.27*Math.min(1,w/skyW));
    const startX=w*.5+skyW*scale*(focalX-framing);
    const scopeX=mix(startX,w*.5,aim);
    const scopeY=mix(h*.50+skyH*scale*(focalY-.48),h*.5,aim);
    const labLeft=Math.max(w-skyW*labScale,Math.min(0,scopeX-skyW*focalX*labScale));
    const labTop=Math.max(h-skyH*labScale,Math.min(0,scopeY-skyH*focalY*labScale));
    // Darken the scope interior during the last part of the push-in.
    const dark=ramp(through,.48,.77);
    lab.style.opacity=inside*(1-dark);
    if(progress>=3.55&&dark<1)lab.style.transform=pose(labLeft,labTop,labScale);
    orbit.style.opacity=1-inside*(1-ramp(progress,5.92,5.99));
    const apertureX=labLeft+skyW*focalX*labScale;
    const apertureY=labTop+skyH*focalY*labScale;
    const open=ramp(progress,5.62,5.76);
    lens.style.opacity=open*(1-ramp(progress,6.58,6.85));
    if(progress>5.61&&progress<6.86){
      lens.style.clipPath=through>=.999?'none':'circle('+(radius*labScale)+'px at '+apertureX+'px '+apertureY+'px)';
      const cityScale=1+.25*(1-through)+sky*3.3;
      river.style.transform=pose((1-cityScale)*w*.73,(1-cityScale)*h*.116,cityScale);
    }
    if(progress>=5.85){
      const orbitScale=1+.5*(1-sky);
      orbit.style.transform=pose((w-skyW*orbitScale)*.5,(h-skyH*orbitScale)*.51,orbitScale);
    }
  }
  function schedule(){
    if(!queued&&!flow){queued=true;requestAnimationFrame(tick)}
  }
  function tick(now){
    queued=false;
    if(flow)return;
    const dt=Math.max(8,Math.min(42,now-last||16));
    last=now;
    const delta=scrollY-shown;
    shown=direct!==null||Math.abs(delta)<.35?scrollY:shown+delta*(1-Math.exp(-dt/86));
    direct=null;
    draw();
    if(shown!==scrollY)schedule();
  }
  document.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>jumpToScene(b.dataset.jump)));
  function route(){
    const hash=location.hash.replace(/^#(scene-)?/,'').toLowerCase();
    const key=({home:'hero',work:'works',about:'belief',skills:'craft'})[hash]||hash;
    if(key)jumpToScene(key);
  }
  populateData();setupHonk();measure();route();
  addEventListener('hashchange',route);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',measure);
  quiet.addEventListener('change',measure);
  document.fonts.ready.then(measure);
})();
