(() => {
  const $ = (id) => document.getElementById(id);

  // Sticky topbar blur on scroll
  window.addEventListener(
    "scroll",
    () => {
      $("topbar").classList.toggle("scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  // Hero Auto-Scrolling Stage Carousel
  const STAGE_TOOLS = [
    {
      title: "Précis",
      desc: "Local-first editorial resume builder & ATS matcher",
      url: "https://precis.pages.dev/",
    },
    {
      title: "OnlyPassport Studio",
      desc: "300 DPI passport & visa print sheets",
      url: "https://onlypassport.pages.dev/",
    },
    {
      title: "OnlyFormPrep Studio",
      desc: "Strict KB compressor, resize & PDF merger",
      url: "https://onlyformprep.pages.dev/",
    },
    {
      title: "OnlyExif",
      desc: "Lossless EXIF, GPS & XMP metadata stripper",
      url: "https://onlyexif.pages.dev/",
    },
    {
      title: "OnlyFrame",
      desc: "Photo framing, custom backgrounds & screenshot redaction",
      url: "https://onlyframe.pages.dev/",
    },
    {
      title: "OnlyUPI",
      desc: "NPCI UPI cards, custom amounts & A4 standees",
      url: "https://onlyupi.pages.dev/",
    },
    {
      title: "ChartDeck",
      desc: "CSV & table charts, KPI cards, PNG & SVG export",
      url: "https://chartdeck.pages.dev/",
    },
  ];

  let stageIdx = 0;
  let stagePaused = false;
  const stageTrack = $("stageTrack");
  const updateStageMeta = (idx) => {
    const item = STAGE_TOOLS[idx % STAGE_TOOLS.length];
    $("stageTitle").textContent = item.title;
    $("stageDesc").textContent = item.desc;
    $("stageLink").href = item.url;
  };

  if (stageTrack) {
    setInterval(() => {
      if (stagePaused) return;
      stageIdx++;
      stageTrack.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
      stageTrack.style.transform = `translate3d(-${stageIdx * (100 / 8)}%, 0, 0)`;
      updateStageMeta(stageIdx);
      if (stageIdx === STAGE_TOOLS.length) {
        setTimeout(() => {
          stageTrack.style.transition = "none";
          stageIdx = 0;
          stageTrack.style.transform = "translate3d(0, 0, 0)";
        }, 680);
      }
    }, 3200);
    $("stageLink")?.addEventListener("mouseenter", () => { stagePaused = true; });
    $("stageLink")?.addEventListener("mouseleave", () => { stagePaused = false; });
  }

  // Scroll-Pinned Orbital Dial (Expand -> Rotate -> Contract)
  const ORBIT_ITEMS = [
    { idx: "01 / 04", title: "Instant", copy: "No queues, no uploads, no waiting on a server. Drop a file or type a UPI ID and watch the output update live.", angle: 54 },
    { idx: "02 / 04", title: "Private", copy: "Your passport photos, exam documents, EXIF data, and bank VPAs stay strictly inside your own browser tab.", angle: 18 },
    { idx: "03 / 04", title: "Exact", copy: "Built for strict real-world specs: 300 DPI print sheets, Min/Max KB limits, lossless binary chunks, and NPCI UPI URIs.", angle: -18 },
    { idx: "04 / 04", title: "Zero Cost", copy: "No accounts, no watermarks, no daily export caps—open any tool directly and get the job done.", angle: -54 },
  ];

  let activeOrbit = 0;
  let orbitLocked = false;
  let orbitCompletedDir = 0; // 1 = exited downward, -1 = exited upward
  let orbitWheelCooldown = 0;
  let orbitTouchY = null;

  const stepOrbit = (dir) => {
    const now = performance.now();
    if (now < orbitWheelCooldown) return;
    orbitWheelCooldown = now + 260;

    if (dir > 0) {
      if (activeOrbit < ORBIT_ITEMS.length - 1) {
        setOrbit(activeOrbit + 1);
      } else {
        orbitCompletedDir = 1;
        setOrbitExpanded(false);
      }
    } else {
      if (activeOrbit > 0) {
        setOrbit(activeOrbit - 1);
      } else {
        orbitCompletedDir = -1;
        setOrbitExpanded(false);
      }
    }
  };

  const setOrbit = (idx) => {
    activeOrbit = idx;
    const item = ORBIT_ITEMS[idx];
    const arc = $("orbitArc");
    if (arc) arc.style.setProperty("--arc-rot", `${item.angle}deg`);
    $("orbitIdx").textContent = item.idx;
    $("orbitTitle").textContent = item.title;
    $("orbitCopy").textContent = item.copy;
    document.querySelectorAll(".orbit-node, .orbit-pill").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.orbit) === idx);
    });
  };

  document.querySelectorAll(".orbit-node, .orbit-pill").forEach((el) => {
    el.addEventListener("click", () => setOrbit(Number(el.dataset.orbit)));
  });

  const setOrbitExpanded = (expanded) => {
    const curtain = $("orbitCurtain");
    const backdrop = $("orbitBackdrop");
    if (!curtain) return;
    orbitLocked = expanded;
    curtain.classList.toggle("is-expanded", expanded);
    backdrop?.classList.toggle("is-open", expanded);
    document.body.style.overflow = expanded ? "hidden" : "";
  };

  window.addEventListener(
    "scroll",
    () => {
      const sec = $("orbit");
      if (!sec || orbitLocked) return;
      const r = sec.getBoundingClientRect();
      const centerY = r.top + r.height / 2;
      const vh = window.innerHeight;
      if (centerY < vh * 0.25 || centerY > vh * 0.75) {
        orbitCompletedDir = 0;
      }
      if (orbitCompletedDir === 0 && centerY >= vh * 0.38 && centerY <= vh * 0.62) {
        const targetTop = window.scrollY + (centerY - vh / 2);
        window.scrollTo({ top: targetTop, behavior: "instant" });
        setOrbitExpanded(true);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "wheel",
    (e) => {
      if (!orbitLocked) return;
      e.preventDefault();
      if (Math.abs(e.deltaY) < 6) return;
      stepOrbit(e.deltaY);
    },
    { passive: false }
  );

  window.addEventListener(
    "touchstart",
    (e) => {
      if (!orbitLocked || !e.touches.length) return;
      orbitTouchY = e.touches[0].clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (!orbitLocked || !e.touches.length) return;
      e.preventDefault();
      if (orbitTouchY === null) {
        orbitTouchY = e.touches[0].clientY;
        return;
      }
      const deltaY = orbitTouchY - e.touches[0].clientY;
      if (Math.abs(deltaY) < 28) return;
      orbitTouchY = e.touches[0].clientY;
      stepOrbit(deltaY);
    },
    { passive: false }
  );

  window.addEventListener(
    "touchend",
    () => {
      orbitTouchY = null;
    },
    { passive: true }
  );

  setOrbit(0);

  // MyHealthPrac-inspired split-word scroll reveals
  const splitTargetSelector = ".hero-title, .orbit-header h2, .section-title, .tool-head h3";
  document.querySelectorAll(splitTargetSelector).forEach((el) => {
    if (el.dataset.splitDone) return;
    el.dataset.splitDone = "1";
    const html = el.innerHTML
      .split(/<br\s*\/?>/i)
      .map((line) =>
        line
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((w, idx) => `<span class="word-mask"><span class="word-inner" style="transition-delay:${idx * 45}ms">${w}</span></span>`)
          .join(" ")
      )
      .join("<br>");
    el.innerHTML = html;
  });

  document.querySelectorAll(".hero-lead, .dir-sub, .tool-body p, .faq-item").forEach((el) => {
    el.classList.add("reveal-fade");
  });

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(`${splitTargetSelector}, .reveal-fade`).forEach((el) => revealObs.observe(el));

  // Category & search filter
  let activeCat = "all";
  const applyFilters = () => {
    const q = ($("toolSearch").value || "").trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll(".tool-row"));
    let visible = 0;
    cards.forEach((card) => {
      const cats = (card.dataset.cat || "").split(" ");
      const kw = `${card.dataset.keywords || ""} ${card.textContent || ""}`.toLowerCase();
      const matchCat = activeCat === "all" || cats.includes(activeCat);
      const matchQ = !q || kw.includes(q);
      const show = matchCat && matchQ;
      card.hidden = !show;
      if (show) visible++;
    });
    $("emptyState").hidden = visible > 0;
  };

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      applyFilters();
    });
  });

  $("toolSearch").addEventListener("input", applyFilters);

  // Smoke QR Popover + Full-Screen Lightbox
  const setSmokeOpen = (open) => {
    $("smokePopover").hidden = !open;
    $("smokeBtn").setAttribute("aria-expanded", String(open));
  };

  $("smokeBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    setSmokeOpen($("smokePopover").hidden);
  });

  $("smokeCloseBtn").addEventListener("click", () => setSmokeOpen(false));

  $("smokeQrTrigger").addEventListener("click", () => {
    setSmokeOpen(false);
    $("lightboxModal").hidden = false;
  });

  $("lightboxCloseBtn").addEventListener("click", () => {
    $("lightboxModal").hidden = true;
  });

  $("lightboxModal").addEventListener("click", (e) => {
    if (e.target === $("lightboxModal")) $("lightboxModal").hidden = true;
  });

  document.addEventListener("click", (e) => {
    if (!$("smokePopover").hidden && !e.target.closest(".smoke-wrap")) {
      setSmokeOpen(false);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!$("lightboxModal").hidden) $("lightboxModal").hidden = true;
      else if (!$("smokePopover").hidden) setSmokeOpen(false);
    }
  });
})();
