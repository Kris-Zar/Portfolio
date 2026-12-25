/**
 * =========================================================================
 * PARTH SAXENA — ORBITAL PORTFOLIO CONTROLLER
 * Data rendering, native dialog details, accessible navigation &
 * reversible La Vida-inspired GSAP ScrollTrigger camera choreography.
 * =========================================================================
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !Array.isArray(DATA.projects) || DATA.projects.length === 0) {
    return;
  }

  const projects = DATA.projects;
  const totalProjects = projects.length;

  const projectsContainer = document.getElementById("projectsContainer");
  const moreProjectsContainer = document.getElementById("moreProjectsContainer");
  const openingStage = document.getElementById("openingStage");
  const detailDialog = document.getElementById("detailDialog");
  const dialogKicker = document.getElementById("dialogKicker");
  const dialogBody = document.getElementById("dialogBody");
  const dialogCloseBtn = document.getElementById("dialogCloseBtn");
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const mobileNav = document.getElementById("mobileNav");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyStatus = document.getElementById("copyStatus");
  const scrollCue = document.getElementById("scrollCue");

  const portraitSupportedSlugs = new Set(["home", "fraudlens"]);
  let lastTriggerEl = null;
  let motionContext = null;

  function padIndex(num) {
    return String(num).padStart(2, "0");
  }

  function formatTools(tools) {
    return (tools || [])
      .slice(0, 3)
      .map((t) => escapeHtml(t))
      .join('<span class="tool-sep" aria-hidden="true">/</span>');
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildProjectMarkup(project, index) {
    const isFirst = index === 0;
    const isLast = index === totalProjects - 1;
    const prevProject = !isFirst ? projects[index - 1] : null;
    const nextProject = !isLast ? projects[index + 1] : null;
    const indexLabel = `${padIndex(index + 1)} / ${padIndex(totalProjects)}`;
    const hasPortrait = portraitSupportedSlugs.has(project.slug);

    const sourceTag = hasPortrait
      ? `<source media="(max-aspect-ratio: 4/5)" data-srcset="assets/orbital/${escapeHtml(project.slug)}-portrait.webp" width="756" height="1344">`
      : "";

    return `
      <section
        class="scene scene-project${isFirst ? " is-first-project" : ""}"
        id="${escapeHtml(project.id)}"
        data-section="work"
        data-project-id="${escapeHtml(project.id)}"
        data-project-index="${index}"
        aria-labelledby="title-${escapeHtml(project.id)}"
      >
        <picture class="scene-bg" aria-hidden="true">
          ${sourceTag}
          <img
            data-src="assets/orbital/${escapeHtml(project.slug)}-wide.webp"
            alt=""
            width="1344"
            height="756"
            decoding="async"
            class="scene-img${isFirst ? " scene-img--card" : ""}"
          >
        </picture>
        <div class="scene-scrim" aria-hidden="true"></div>

        <div class="scene-inner">
          <div class="copy-column project-copy">
            <p class="eyebrow project-eyebrow">
              <span>SELECTED WORK</span>
              <span class="project-index" aria-label="Project ${index + 1} of ${totalProjects}">${indexLabel}</span>
            </p>
            <h2 class="project-title" id="title-${escapeHtml(project.id)}">${escapeHtml(project.title)}</h2>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <p class="project-tools">${formatTools(project.tools)}</p>
            <div class="project-actions">
              <button type="button" class="text-action" data-open-project="${escapeHtml(project.id)}">
                <span>View project</span>
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>

        <div class="project-nav" aria-label="Project navigation">
          <button
            type="button"
            class="arrow-btn"
            data-project-index="${index}"
            data-project-step="-1"
            aria-label="${prevProject ? `Previous project: ${escapeHtml(prevProject.title)}` : "Previous project (first project)"}"
            ${isFirst ? 'disabled aria-disabled="true"' : ""}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            class="arrow-btn"
            data-project-index="${index}"
            data-project-step="1"
            aria-label="${nextProject ? `Next project: ${escapeHtml(nextProject.title)}` : "Next project (last project)"}"
            ${isLast ? 'disabled aria-disabled="true"' : ""}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    `;
  }

  function hydrateContent() {
    const p = DATA.personal || {};
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && text) el.textContent = text;
    };

    setText("heroRole", p.role);
    setText("heroTitle", p.name);
    setText("heroSentence", p.heroSentence);
    setText("heroCtaLabel", p.ctaLabel);

    if (projectsContainer && moreProjectsContainer) {
      projectsContainer.innerHTML = buildProjectMarkup(projects[0], 0);
      moreProjectsContainer.innerHTML = projects
        .slice(1)
        .map((proj, idx) => buildProjectMarkup(proj, idx + 1))
        .join("");
    }

    if (DATA.about) {
      setText("aboutKicker", DATA.about.kicker);
      setText("aboutTitle", DATA.about.headline);
      setText("aboutOpener", DATA.about.opener);
      setText("aboutStory", DATA.about.story);
    }

    if (DATA.skills) {
      setText("skillsKicker", DATA.skills.kicker);
      setText("skillsTitle", DATA.skills.headline);
      setText("skillsSummary", DATA.skills.summary);

      const skillsList = document.getElementById("skillsGroupsList");
      if (skillsList && Array.isArray(DATA.skills.groups)) {
        skillsList.innerHTML = DATA.skills.groups
          .map((group) => {
            const links = (group.projects || [])
              .map(
                (proj) =>
                  `<a href="#${escapeHtml(proj.id)}" class="inline-project-link">${escapeHtml(proj.title)}</a>`
              )
              .join('<span aria-hidden="true">·</span>');
            return `
              <li class="skills-outcome-item">
                <span class="skills-group-name">${escapeHtml(group.title)}</span>
                <span class="skills-group-tools">${escapeHtml((group.tools || []).join(", "))}</span>
                <span class="skills-group-links">${links}</span>
              </li>
            `;
          })
          .join("");
      }
    }

    if (DATA.contact) {
      setText("contactKicker", DATA.contact.kicker);
      setText("contactTitle", DATA.contact.headline);
      setText("contactBody", DATA.contact.body);
      const emailLink = document.getElementById("contactEmailLink");
      if (emailLink && DATA.contact.email) {
        emailLink.href = `mailto:${DATA.contact.email}`;
        emailLink.textContent = DATA.contact.email;
      }
    }
  }

  /* =========================================================================
     ACCESSIBLE NATIVE DIALOGS (CASE STUDIES, DOSSIER, FULL SKILLS)
     ========================================================================= */
  function openDialog(kicker, title, html, triggerEl) {
    if (!detailDialog || !dialogBody) return;
    lastTriggerEl = triggerEl || document.activeElement;
    if (dialogKicker) dialogKicker.textContent = kicker;

    dialogBody.innerHTML = `
      <h3 class="dialog-title" id="dialogTitle">${escapeHtml(title)}</h3>
      ${html}
    `;

    if (typeof detailDialog.showModal === "function") {
      if (!detailDialog.open) detailDialog.showModal();
    } else {
      detailDialog.setAttribute("open", "");
    }
    dialogBody.scrollTop = 0;
    if (dialogCloseBtn) dialogCloseBtn.focus();
  }

  function closeDialog() {
    if (!detailDialog) return;
    if (typeof detailDialog.close === "function" && detailDialog.open) {
      detailDialog.close();
    } else {
      detailDialog.removeAttribute("open");
    }
  }

  function openProjectDialog(projectId, triggerEl) {
    const idx = projects.findIndex((item) => item.id === projectId);
    if (idx === -1) return;
    const proj = projects[idx];
    const indexLabel = `${padIndex(idx + 1)} / ${padIndex(totalProjects)}`;

    const linksHtml = [
      proj.demoUrl
        ? `<a href="${escapeHtml(proj.demoUrl)}" target="_blank" rel="noopener noreferrer" class="dialog-link-primary">Open live demo <span aria-hidden="true">↗</span></a>`
        : "",
      proj.githubUrl
        ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="dialog-link-secondary">View source on GitHub <span aria-hidden="true">↗</span></a>`
        : ""
    ]
      .filter(Boolean)
      .join("");

    const bodyHtml = `
      <p class="dialog-subtitle">${escapeHtml(proj.subtitle)} · ${escapeHtml(proj.status)}</p>
      <p class="dialog-meta-line">${escapeHtml((proj.tools || []).join("  /  "))}</p>

      <div class="dialog-block">
        <span class="dialog-block-label">Role</span>
        <p>${escapeHtml(proj.role)}</p>
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">Problem</span>
        <p>${escapeHtml(proj.problem)}</p>
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">Approach</span>
        <p>${escapeHtml(proj.approach)}</p>
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">Verified Evidence</span>
        <p class="dialog-note">${escapeHtml(proj.dataset)}</p>
        <ul class="dialog-list">
          ${(proj.evidence || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">What You Can Do</span>
        <p>${escapeHtml(proj.userAction)}</p>
        ${proj.demoNote ? `<p class="dialog-note">${escapeHtml(proj.demoNote)}</p>` : ""}
      </div>

      <div class="dialog-links">${linksHtml}</div>
    `;

    openDialog(`SELECTED WORK · ${indexLabel}`, proj.title, bodyHtml, triggerEl);
  }

  function openDossierDialog(triggerEl) {
    const about = DATA.about || {};
    const eduHtml = (about.education || [])
      .map(
        (e) => `
        <div class="dossier-row">
          <div>
            <strong>${escapeHtml(e.degree)}</strong>
            <p class="dialog-note">${escapeHtml(e.institution)}</p>
          </div>
          <div class="dossier-row-meta">
            <div>${escapeHtml(e.period)}</div>
            <div>${escapeHtml(e.score)}</div>
          </div>
        </div>
      `
      )
      .join("");

    const certHtml = (about.certifications || [])
      .map(
        (c) => `
        <div class="dossier-row">
          <div>
            <strong>${escapeHtml(c.title)}</strong>
            <p class="dialog-note">${escapeHtml(c.issuer)}</p>
          </div>
          <div class="dossier-row-meta">${escapeHtml(c.badge)}</div>
        </div>
      `
      )
      .join("");

    const bodyHtml = `
      <p class="dialog-subtitle">${escapeHtml(DATA.personal.location)}</p>

      <div class="dialog-block">
        <span class="dialog-block-label">${escapeHtml(about.philosophyTitle || "Engineering Philosophy")}</span>
        <p>${escapeHtml(about.philosophyBody)}</p>
        <p class="dialog-note">${escapeHtml(about.kanpurNote)}</p>
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">Education</span>
        ${eduHtml}
      </div>

      <div class="dialog-block">
        <span class="dialog-block-label">Verified Certifications</span>
        ${certHtml}
      </div>
    `;

    openDialog("ABOUT · DOSSIER", "Parth Saxena", bodyHtml, triggerEl);
  }

  function openSkillsDialog(triggerEl) {
    const arsenal = (DATA.skills && DATA.skills.fullArsenal) || {};
    const blocks = Object.entries(arsenal)
      .map(
        ([category, items]) => `
        <div class="dialog-block">
          <span class="dialog-block-label">${escapeHtml(category)}</span>
          <p>${escapeHtml((items || []).join(" · "))}</p>
        </div>
      `
      )
      .join("");

    openDialog("SKILLS · FULL STACK", "Technical Capabilities", blocks, triggerEl);
  }

  /* =========================================================================
     MOBILE NAVIGATION & ACCESSIBLE FOCUS MANAGEMENT
     ========================================================================= */
  function openMobileMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (menuClose) menuClose.focus();
  }

  function closeMobileMenu(restoreFocus = true) {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (restoreFocus) menuToggle.focus();
  }

  /* =========================================================================
     NAVIGATION TARGETS, LEGACY HASH MAPPING & SCROLL CHOREOGRAPHY
     ========================================================================= */
  const LEGACY_HASH_MAP = {
    "#hero": "#home",
    "#scene-hero": "#home",
    "#belief": "#about",
    "#scene-belief": "#about",
    "#craft": "#skills",
    "#scene-craft": "#skills",
    "#origin": "#about",
    "#scene-origin": "#about",
    "#works": "#work",
    "#scene-works": "#work",
    "#philosophy": "#about",
    "#scene-philosophy": "#about",
    "#kanpur": "#about",
    "#scene-kanpur": "#about",
    "#signal": "#contact",
    "#scene-contact": "#contact"
  };

  function normalizeHash(rawHash) {
    if (!rawHash) return "";
    const lower = rawHash.toLowerCase();
    if (LEGACY_HASH_MAP[lower]) return LEGACY_HASH_MAP[lower];
    if (lower.startsWith("#work/")) {
      return "#" + lower.slice(6);
    }
    return lower;
  }

  function getOpeningSettleY() {
    if (!openingStage) return 0;
    const travel = openingStage.offsetHeight - window.innerHeight;
    return openingStage.offsetTop + Math.max(0, travel);
  }

  function promoteSceneMedia(sceneEl) {
    if (!sceneEl) return;
    sceneEl.querySelectorAll("source[data-srcset]").forEach((source) => {
      source.setAttribute("srcset", source.getAttribute("data-srcset"));
      source.removeAttribute("data-srcset");
    });
    sceneEl.querySelectorAll("img[data-src]").forEach((img) => {
      img.setAttribute("src", img.getAttribute("data-src"));
      img.removeAttribute("data-src");
    });
  }

  function setupLazyScenes() {
    const scenes = Array.from(document.querySelectorAll(".scene:not(.scene-hero)"));
    if (!("IntersectionObserver" in window)) {
      scenes.forEach(promoteSceneMedia);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            promoteSceneMedia(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "55% 0px 55% 0px" }
    );

    scenes.forEach((sec) => {
      if (!sec.classList.contains("is-first-project")) {
        observer.observe(sec);
      }
    });

    const firstProject = document.querySelector(".is-first-project");
    if (firstProject) {
      const triggerFirstProjectLoad = () => {
        promoteSceneMedia(firstProject);
        if (moreProjectsContainer && moreProjectsContainer.firstElementChild) {
          promoteSceneMedia(moreProjectsContainer.firstElementChild);
        }
        window.removeEventListener("scroll", onFirstScroll);
        window.removeEventListener("wheel", triggerFirstProjectLoad);
        window.removeEventListener("touchstart", triggerFirstProjectLoad);
        window.removeEventListener("keydown", triggerFirstProjectLoad);
      };
      const onFirstScroll = () => {
        if (window.scrollY > 4) triggerFirstProjectLoad();
      };
      window.addEventListener("scroll", onFirstScroll, { passive: true });
      window.addEventListener("wheel", triggerFirstProjectLoad, { once: true, passive: true });
      window.addEventListener("touchstart", triggerFirstProjectLoad, { once: true, passive: true });
      window.addEventListener("keydown", triggerFirstProjectLoad, { once: true, passive: true });
    }
  }

  function getTargetScrollY(hash) {
    const normalized = normalizeHash(hash);
    if (!normalized || normalized === "#home") return 0;

    if (
      document.documentElement.classList.contains("has-orbital-motion") &&
      (normalized === "#work" || normalized === `#${projects[0].id}`)
    ) {
      return getOpeningSettleY();
    }

    const target = document.querySelector(normalized);
    if (!target) return null;
    return target.getBoundingClientRect().top + window.scrollY;
  }

  function jumpToHash(hash, { updateHistory = true, focusTarget = true } = {}) {
    const normalized = normalizeHash(hash);
    const y = getTargetScrollY(normalized);
    if (y === null) return false;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: y,
      behavior: prefersReduced ? "auto" : "instant"
    });

    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }

    if (updateHistory && normalized && window.location.hash !== normalized) {
      try {
        history.replaceState(null, "", normalized);
      } catch (_) {
        // Ignore history restriction on file://
      }
    }

    const targetElForMedia =
      normalized === "#work"
        ? document.getElementById(projects[0].id)
        : document.querySelector(normalized);
    if (targetElForMedia) {
      promoteSceneMedia(targetElForMedia);
      if (targetElForMedia.nextElementSibling && targetElForMedia.nextElementSibling.classList.contains("scene")) {
        promoteSceneMedia(targetElForMedia.nextElementSibling);
      }
    }

    if (focusTarget) {
      const targetEl =
        normalized === "#work"
          ? document.getElementById(projects[0].id)
          : document.querySelector(normalized);
      if (targetEl) {
        const heading = targetEl.querySelector("h1, h2") || targetEl;
        if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }

    updateActiveNavFromScroll();
    return true;
  }

  function setActiveNav(sectionKey) {
    document.querySelectorAll(".nav-link").forEach((link) => {
      if (link.dataset.nav === sectionKey) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveNavFromScroll() {
    const midY = window.scrollY + window.innerHeight * 0.45;
    const isDesktopMotion = document.documentElement.classList.contains("has-orbital-motion");

    if (isDesktopMotion && openingStage) {
      const settlePoint = openingStage.offsetTop + (openingStage.offsetHeight - window.innerHeight) * 0.55;
      if (window.scrollY < settlePoint) {
        setActiveNav("");
        return;
      }
      if (window.scrollY < openingStage.offsetTop + openingStage.offsetHeight) {
        setActiveNav("work");
        return;
      }
    }

    const sections = Array.from(document.querySelectorAll("section[data-section]"));
    let activeSection = "";
    for (const sec of sections) {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (midY >= top && midY < bottom) {
        activeSection = sec.dataset.section;
        break;
      }
    }
    if (activeSection === "home") activeSection = "";
    setActiveNav(activeSection);
  }

  /* =========================================================================
     LA VIDA-INSPIRED SCROLL CHOREOGRAPHY (GSAP + SCROLLTRIGGER)
     ========================================================================= */
  function initMotion() {
    if (motionContext) {
      motionContext.revert();
      motionContext = null;
    }
    document.documentElement.classList.remove("has-orbital-motion");

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLowMemoryPhone =
      navigator.deviceMemory && navigator.deviceMemory <= 2 && window.innerWidth <= 768;

    if (prefersReduced || isLowMemoryPhone || !window.gsap || !window.ScrollTrigger) {
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);
    const mm = window.gsap.matchMedia();
    motionContext = mm;

    mm.add("(min-width: 769px)", () => {
      document.documentElement.classList.add("has-orbital-motion");
      window.ScrollTrigger.refresh();

      const heroImg = document.querySelector(".scene-img--hero");
      const heroCopy = document.getElementById("heroCopy");
      const firstProject = document.querySelector(".is-first-project");
      const firstProjectImg = firstProject ? firstProject.querySelector(".scene-img--card") : null;
      const firstProjectCopy = firstProject ? firstProject.querySelector(".project-copy") : null;
      const firstProjectNav = firstProject ? firstProject.querySelector(".project-nav") : null;

      if (openingStage && heroImg && heroCopy && firstProject && firstProjectImg && firstProjectCopy) {
        window.gsap.set(firstProject, { autoAlpha: 0 });
        window.gsap.set(firstProjectCopy, { autoAlpha: 0, y: 18 });
        if (firstProjectNav) window.gsap.set(firstProjectNav, { autoAlpha: 0 });
        window.gsap.set(firstProjectImg, { scale: 1.04 });

        const openingTl = window.gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: openingStage,
            start: "top top",
            end: () => `+=${Math.max(200, openingStage.offsetHeight - window.innerHeight)}`,
            scrub: 0.45,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              firstProject.style.pointerEvents = self.progress >= 0.62 ? "auto" : "none";
              if (self.progress >= 0.55) {
                setActiveNav("work");
              } else {
                setActiveNav("");
              }
            }
          }
        });

        openingTl
          .to(scrollCue, { autoAlpha: 0, y: 10, duration: 0.16 }, 0)
          .to(heroCopy, { autoAlpha: 0, y: -24, duration: 0.36 }, 0.04)
          .to(heroImg, { scale: 1.07, duration: 0.68 }, 0)
          .to(firstProject, { autoAlpha: 1, duration: 0.34 }, 0.42)
          .to(firstProjectImg, { scale: 1, duration: 0.52 }, 0.42)
          .to(firstProjectCopy, { autoAlpha: 1, y: 0, duration: 0.28 }, 0.64)
          .to(firstProjectNav, { autoAlpha: 1, duration: 0.22 }, 0.72);
      }

      // Subtle reversible drift & settle on subsequent scenes (never moves text while reading)
      document.querySelectorAll(".scene:not(.scene-hero):not(.is-first-project)").forEach((sec) => {
        const img = sec.querySelector(".scene-img");
        const copy = sec.querySelector(".copy-column");
        if (img) {
          window.gsap.fromTo(
            img,
            { scale: 1.05 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sec,
                start: "top bottom",
                end: "top top",
                scrub: 0.4
              }
            }
          );
        }
        if (copy) {
          window.gsap.fromTo(
            copy,
            { autoAlpha: 0.25, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 82%",
                end: "top 35%",
                scrub: true
              }
            }
          );
        }
      });

      return () => {
        document.documentElement.classList.remove("has-orbital-motion");
      };
    });
  }

  /* =========================================================================
     EVENT BINDINGS
     ========================================================================= */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const openProjBtn = e.target.closest("[data-open-project]");
      if (openProjBtn) {
        openProjectDialog(openProjBtn.dataset.openProject, openProjBtn);
        return;
      }

      const stepBtn = e.target.closest("[data-project-step]");
      if (stepBtn && !stepBtn.disabled) {
        const currentIdx = Number(stepBtn.dataset.projectIndex || 0);
        const step = Number(stepBtn.dataset.projectStep || 0);
        const nextIdx = currentIdx + step;
        if (nextIdx >= 0 && nextIdx < totalProjects) {
          jumpToHash(`#${projects[nextIdx].id}`);
        }
        return;
      }

      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute("href");
        if (href && href.length > 1) {
          const handled = jumpToHash(href);
          if (handled) {
            e.preventDefault();
            if (mobileNav && !mobileNav.hidden) {
              closeMobileMenu(false);
            }
          }
        }
      }
    });

    if (scrollCue) {
      scrollCue.addEventListener("click", () => {
        jumpToHash("#work");
      });
    }

    const openDossierBtn = document.getElementById("openDossierBtn");
    if (openDossierBtn) {
      openDossierBtn.addEventListener("click", () => openDossierDialog(openDossierBtn));
    }

    const openSkillsBtn = document.getElementById("openSkillsBtn");
    if (openSkillsBtn) {
      openSkillsBtn.addEventListener("click", () => openSkillsDialog(openSkillsBtn));
    }

    if (dialogCloseBtn) {
      dialogCloseBtn.addEventListener("click", closeDialog);
    }

    if (detailDialog) {
      detailDialog.addEventListener("click", (e) => {
        if (e.target === detailDialog) closeDialog();
      });
      detailDialog.addEventListener("close", () => {
        if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
          lastTriggerEl.focus();
        }
        lastTriggerEl = null;
      });
    }

    if (menuToggle) {
      menuToggle.addEventListener("click", openMobileMenu);
    }
    if (menuClose) {
      menuClose.addEventListener("click", () => closeMobileMenu(true));
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileNav && !mobileNav.hidden) {
        closeMobileMenu(true);
      }
    });

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", () => {
        const email = (DATA.contact && DATA.contact.email) || DATA.personal.email;
        if (!email) return;
        const confirmCopy = () => {
          copyEmailBtn.textContent = "Copied";
          if (copyStatus) copyStatus.textContent = `Copied ${email} to clipboard`;
          setTimeout(() => {
            copyEmailBtn.textContent = "Copy email";
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(confirmCopy).catch(() => {
            window.location.href = `mailto:${email}`;
          });
        } else {
          window.location.href = `mailto:${email}`;
        }
      });
    }

    window.addEventListener("scroll", updateActiveNavFromScroll, { passive: true });
    window.addEventListener("hashchange", () => {
      if (window.location.hash) {
        jumpToHash(window.location.hash, { updateHistory: false });
      }
    });

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", () => {
        initMotion();
        updateActiveNavFromScroll();
      });
    }
  }

  function init() {
    hydrateContent();
    setupLazyScenes();
    bindEvents();
    initMotion();

    if (window.location.hash) {
      requestAnimationFrame(() => {
        jumpToHash(window.location.hash, { updateHistory: false, focusTarget: false });
      });
    } else {
      updateActiveNavFromScroll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
