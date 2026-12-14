/* ==========================================================================
   Bared Wire — Jonesboro, AR
   Complete Interactive Wiring: Hero Tabs, Visual Demo Cutaways, Live Collar
   Simulator, 3-Tab Before/After Slider, Pinned Materials Bench, Scope Builder,
   45-Mile Coverage Radar, Validation, and Dispatch Ticket Persistence.
   ========================================================================== */

(function () {
  "use strict";

  // Production integration config — drop in your live Formspree / Firebase / Zapier endpoint anytime
  const BARED_WIRE_CONFIG = {
    phoneDisplay: "(870) 919-3635",
    phoneRaw: "+18709193635",
    dispatchEmail: "baredfencing@gmail.com",
    quoteWebhookUrl: "", // Optional: e.g. "https://formspree.io/f/your-id"
    storageKey: "bared_wire_last_request_v2",
  };

  // Verified 35 towns strictly within a 45.0-mile straight-line radius of Jonesboro, AR 72404 (35.8423, -90.7043)
  const SERVICE_TOWNS = [
    { name: "Jonesboro", state: "AR", county: "Craighead", zips: ["72404", "72401", "72405", "72402", "72403"], lat: 35.8423, lon: -90.7043, dxMi: 0.0, dyMi: 0.0, miles: 0.0, tier: "Same-Day / Next-Day", hwy: "I-555 / US-49 / US-63", driveMin: 5, primary: true },
    { name: "Bono", state: "AR", county: "Craighead", zips: ["72416"], lat: 35.9106, lon: -90.8007, dxMi: -5.41, dyMi: -4.71, miles: 7.2, tier: "Same-Day / Next-Day", hwy: "US-63 N", driveMin: 12, primary: true },
    { name: "Brookland", state: "AR", county: "Craighead", zips: ["72417"], lat: 35.9037, lon: -90.5832, dxMi: 6.79, dyMi: -4.24, miles: 8.0, tier: "Same-Day / Next-Day", hwy: "US-49 N", driveMin: 13, primary: true },
    { name: "Bay", state: "AR", county: "Craighead", zips: ["72411"], lat: 35.7445, lon: -90.5621, dxMi: 7.97, dyMi: 6.75, miles: 10.4, tier: "Same-Day / Next-Day", hwy: "I-555 S / AR-463", driveMin: 15, primary: false },
    { name: "Cash", state: "AR", county: "Craighead", zips: ["72421"], lat: 35.7973, lon: -90.9332, dxMi: -12.84, dyMi: 3.11, miles: 13.2, tier: "1–2 Business Days", hwy: "AR-226 W", driveMin: 19, primary: false },
    { name: "Egypt", state: "AR", county: "Craighead", zips: ["72427"], lat: 35.8687, lon: -90.9462, dxMi: -13.56, dyMi: -1.82, miles: 13.7, tier: "1–2 Business Days", hwy: "AR-91 W", driveMin: 20, primary: false },
    { name: "Lake City", state: "AR", county: "Craighead", zips: ["72437"], lat: 35.8170, lon: -90.4348, dxMi: 15.11, dyMi: 1.75, miles: 15.2, tier: "1–2 Business Days", hwy: "AR-18 E", driveMin: 21, primary: false },
    { name: "Trumann", state: "AR", county: "Poinsett", zips: ["72472"], lat: 35.6748, lon: -90.5179, dxMi: 10.45, dyMi: 11.56, miles: 15.6, tier: "1–2 Business Days", hwy: "I-555 S", driveMin: 20, primary: true },
    { name: "Black Oak", state: "AR", county: "Craighead", zips: ["72414"], lat: 35.8331, lon: -90.3690, dxMi: 18.80, dyMi: 0.63, miles: 18.8, tier: "1–2 Business Days", hwy: "AR-18 E", driveMin: 24, primary: false },
    { name: "Paragould", state: "AR", county: "Greene", zips: ["72450", "72451"], lat: 36.0584, lon: -90.4973, dxMi: 11.61, dyMi: -14.91, miles: 18.9, tier: "1–2 Business Days", hwy: "US-49 N", driveMin: 25, primary: true },
    { name: "Weiner", state: "AR", county: "Poinsett", zips: ["72479"], lat: 35.6198, lon: -90.9037, dxMi: -11.18, dyMi: 15.35, miles: 19.0, tier: "1–2 Business Days", hwy: "US-49 S", driveMin: 25, primary: false },
    { name: "Harrisburg", state: "AR", county: "Poinsett", zips: ["72432"], lat: 35.5642, lon: -90.7168, dxMi: -0.70, dyMi: 19.19, miles: 19.2, tier: "1–2 Business Days", hwy: "AR-1 S", driveMin: 26, primary: true },
    { name: "Monette", state: "AR", county: "Craighead", zips: ["72447"], lat: 35.8895, lon: -90.3429, dxMi: 20.26, dyMi: -3.26, miles: 20.5, tier: "1–2 Business Days", hwy: "AR-18 E / AR-139", driveMin: 27, primary: false },
    { name: "Hoxie", state: "AR", county: "Lawrence", zips: ["72433"], lat: 36.0512, lon: -90.9748, dxMi: -15.17, dyMi: -14.41, miles: 20.9, tier: "1–2 Business Days", hwy: "US-63 N", driveMin: 28, primary: false },
    { name: "Walnut Ridge", state: "AR", county: "Lawrence", zips: ["72476"], lat: 36.0684, lon: -90.9557, dxMi: -14.10, dyMi: -15.60, miles: 21.0, tier: "1–2 Business Days", hwy: "US-63 N", driveMin: 29, primary: true },
    { name: "Caraway", state: "AR", county: "Craighead", zips: ["72419"], lat: 35.7587, lon: -90.3243, dxMi: 21.31, dyMi: 5.77, miles: 22.1, tier: "1–2 Business Days", hwy: "AR-18 E / AR-135", driveMin: 29, primary: false },
    { name: "Swifton", state: "AR", county: "Jackson", zips: ["72471"], lat: 35.8234, lon: -91.1296, dxMi: -23.85, dyMi: 1.30, miles: 23.9, tier: "2–3 Business Days", hwy: "AR-226 W / US-67", driveMin: 33, primary: false },
    { name: "Grubbs", state: "AR", county: "Jackson", zips: ["72431"], lat: 35.6476, lon: -91.0771, dxMi: -20.90, dyMi: 13.43, miles: 24.9, tier: "2–3 Business Days", hwy: "US-49 S / AR-37", driveMin: 35, primary: false },
    { name: "Leachville", state: "AR", county: "Mississippi", zips: ["72438"], lat: 35.9326, lon: -90.2562, dxMi: 25.12, dyMi: -6.23, miles: 25.8, tier: "2–3 Business Days", hwy: "AR-18 E / AR-77", driveMin: 34, primary: false },
    { name: "Lepanto", state: "AR", county: "Poinsett", zips: ["72354"], lat: 35.6117, lon: -90.3323, dxMi: 20.86, dyMi: 15.91, miles: 26.3, tier: "2–3 Business Days", hwy: "I-555 S / AR-140", driveMin: 36, primary: false },
    { name: "Marked Tree", state: "AR", county: "Poinsett", zips: ["72365"], lat: 35.5331, lon: -90.4207, dxMi: 15.90, dyMi: 21.33, miles: 26.6, tier: "2–3 Business Days", hwy: "I-555 S", driveMin: 32, primary: true },
    { name: "Cardwell", state: "MO", county: "Dunklin", zips: ["63829"], lat: 36.0462, lon: -90.2918, dxMi: 23.13, dyMi: -14.07, miles: 27.0, tier: "2–3 Business Days", hwy: "US-49 N / US-412 E", driveMin: 36, primary: true },
    { name: "Tuckerman", state: "AR", county: "Jackson", zips: ["72473"], lat: 35.7290, lon: -91.1993, dxMi: -27.75, dyMi: 7.82, miles: 28.8, tier: "2–3 Business Days", hwy: "AR-226 W / US-67 S", driveMin: 38, primary: false },
    { name: "Marmaduke", state: "AR", county: "Greene", zips: ["72443"], lat: 36.1887, lon: -90.3826, dxMi: 18.04, dyMi: -23.90, miles: 29.9, tier: "2–3 Business Days", hwy: "US-49 N", driveMin: 37, primary: false },
    { name: "Manila", state: "AR", county: "Mississippi", zips: ["72442"], lat: 35.8798, lon: -90.1684, dxMi: 30.05, dyMi: -2.59, miles: 30.1, tier: "2–3 Business Days", hwy: "AR-18 E", driveMin: 39, primary: true },
    { name: "Tyronza", state: "AR", county: "Poinsett", zips: ["72386"], lat: 35.4892, lon: -90.3568, dxMi: 19.48, dyMi: 24.36, miles: 31.2, tier: "2–3 Business Days", hwy: "I-555 S", driveMin: 37, primary: false },
    { name: "Pocahontas", state: "AR", county: "Randolph", zips: ["72455"], lat: 36.2615, lon: -90.9712, dxMi: -14.96, dyMi: -28.92, miles: 32.6, tier: "2–4 Business Days", hwy: "US-63 N / US-67 N", driveMin: 43, primary: true },
    { name: "Imboden", state: "AR", county: "Lawrence", zips: ["72434"], lat: 36.2026, lon: -91.1743, dxMi: -26.35, dyMi: -24.86, miles: 36.2, tier: "2–4 Business Days", hwy: "US-63 N / US-412 W", driveMin: 46, primary: false },
    { name: "Senath", state: "MO", county: "Dunklin", zips: ["63876"], lat: 36.1342, lon: -90.1645, dxMi: 30.27, dyMi: -20.14, miles: 36.3, tier: "2–4 Business Days", hwy: "US-49 N / US-412 E", driveMin: 46, primary: false },
    { name: "Newport", state: "AR", county: "Jackson", zips: ["72112"], lat: 35.6048, lon: -91.2818, dxMi: -32.38, dyMi: 16.39, miles: 36.3, tier: "2–4 Business Days", hwy: "AR-226 W / US-67 S", driveMin: 45, primary: true },
    { name: "Rector", state: "AR", county: "Clay", zips: ["72461"], lat: 36.2634, lon: -90.2923, dxMi: 23.10, dyMi: -29.06, miles: 37.1, tier: "2–4 Business Days", hwy: "US-49 N", driveMin: 45, primary: true },
    { name: "Corning", state: "AR", county: "Clay", zips: ["72422"], lat: 36.4076, lon: -90.5798, dxMi: 6.98, dyMi: -39.01, miles: 39.7, tier: "2–4 Business Days", hwy: "US-49 N / US-67 N", driveMin: 50, primary: true },
    { name: "Osceola", state: "AR", county: "Mississippi", zips: ["72370"], lat: 35.7051, lon: -89.9695, dxMi: 41.20, dyMi: 9.47, miles: 42.3, tier: "3–4 Business Days", hwy: "AR-18 E / I-55 S", driveMin: 54, primary: true },
    { name: "Wynne", state: "AR", county: "Cross", zips: ["72396"], lat: 35.2245, lon: -90.7868, dxMi: -4.63, dyMi: 42.63, miles: 42.9, tier: "3–4 Business Days", hwy: "AR-1 S", driveMin: 52, primary: true },
    { name: "Blytheville", state: "AR", county: "Mississippi", zips: ["72315"], lat: 35.9273, lon: -89.9190, dxMi: 44.03, dyMi: -5.86, miles: 44.4, tier: "3–4 Business Days", hwy: "AR-18 E", driveMin: 52, primary: true },
  ];

  function findTown(query) {
    const clean = (query || "").trim().toLowerCase();
    if (!clean) return null;
    const byZip = SERVICE_TOWNS.find((t) => t.zips.some((z) => z === clean));
    if (byZip) return byZip;
    if (/^\d{3,5}$/.test(clean)) {
      const partialZip = SERVICE_TOWNS.find((t) => t.zips.some((z) => z.startsWith(clean)));
      if (partialZip) return partialZip;
    }
    const exactName = SERVICE_TOWNS.find((t) => t.name.toLowerCase() === clean);
    if (exactName) return exactName;
    return (
      SERVICE_TOWNS.find(
        (t) =>
          t.name.toLowerCase().includes(clean) ||
          t.county.toLowerCase().includes(clean) ||
          `${t.name.toLowerCase()}, ${t.state.toLowerCase()}`.includes(clean)
      ) || null
    );
  }

  function safeStorageGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota / sandbox restrictions gracefully
    }
  }

  /* ------------------------------------------------------------------------
     1. Mobile Navigation + Active Section Scrollspy
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("primary-nav");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const spyIds = ["services", "visual-demos", "before-after", "materials", "service-area"];
  const spyNavMap = {};
  spyIds.forEach((id) => {
    const a = document.querySelector(`[data-nav-link="${id}"]`);
    if (a) spyNavMap[id] = a;
  });

  function updateScrollspy() {
    let activeId = "";
    const offset = window.scrollY + 140;
    spyIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= offset) {
        activeId = id;
      }
    });
    Object.keys(spyNavMap).forEach((id) => {
      spyNavMap[id].classList.toggle("is-current", id === activeId);
    });
  }
  window.addEventListener("scroll", updateScrollspy, { passive: true });
  updateScrollspy();

  /* ------------------------------------------------------------------------
     2. 24-Second Quote Form — Validation, Formatting, Ticket & Dispatch Actions
     ------------------------------------------------------------------------ */
  const quoteForm = document.getElementById("hero-quote-form");
  const quoteSuccess = document.getElementById("quote-success");
  const quoteResetBtn = document.getElementById("quote-reset-btn");
  const jobInput = document.getElementById("quote-job-type");
  const catInput = document.getElementById("quote-category");
  const locInput = document.getElementById("quote-location");
  const locFeedback = document.getElementById("quote-location-feedback");
  const nameInput = document.getElementById("quote-name");
  const phoneInput = document.getElementById("quote-contact");
  const noteInput = document.getElementById("quote-note");
  const urgentInput = document.getElementById("quote-urgent");

  const errLoc = document.getElementById("err-location");
  const errName = document.getElementById("err-name");
  const errPhone = document.getElementById("err-phone");

  const savedTicketBar = document.getElementById("saved-ticket-bar");
  const savedTicketLabel = document.getElementById("saved-ticket-label");
  const savedTicketViewBtn = document.getElementById("saved-ticket-view-btn");
  const ticketIdBadge = document.getElementById("ticket-id-badge");
  const ticketSummaryEl = document.getElementById("quote-success-summary");
  const ticketCallBtn = document.getElementById("ticket-call-btn");
  const ticketSmsBtn = document.getElementById("ticket-sms-btn");
  const ticketEmailBtn = document.getElementById("ticket-email-btn");
  const ticketCopyBtn = document.getElementById("ticket-copy-btn");
  const ticketPrintBtn = document.getElementById("ticket-print-btn");

  let activeTicket = null;

  function setSegmentedJob(val) {
    if (jobInput) jobInput.value = val;
    document.querySelectorAll("[data-job-choice]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.jobChoice === val);
    });
  }

  function setCategoryChoice(val) {
    if (catInput) catInput.value = val;
    document.querySelectorAll("[data-cat-choice]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.catChoice === val);
    });
  }

  function openQuoteFormWithPrefill({ category, job, location, note, focusField }) {
    if (category) setCategoryChoice(category);
    if (job) setSegmentedJob(job);
    if (location && locInput) {
      locInput.value = location;
      updateLocationHint(location);
    }
    if (note && noteInput) {
      noteInput.value = note;
    }
    if (quoteSuccess && quoteForm) {
      quoteSuccess.classList.remove("is-visible");
      quoteForm.style.display = "block";
    }
    const quoteCard = document.getElementById("quote");
    if (quoteCard) {
      quoteCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      if (focusField === "name" && nameInput) nameInput.focus();
      else if (locInput && !locInput.value.trim()) locInput.focus();
      else if (nameInput) nameInput.focus();
    }, 350);
  }

  document.querySelectorAll("[data-job-choice]").forEach((btn) => {
    btn.addEventListener("click", () => setSegmentedJob(btn.dataset.jobChoice));
  });

  document.querySelectorAll("[data-cat-choice]").forEach((btn) => {
    btn.addEventListener("click", () => setCategoryChoice(btn.dataset.catChoice));
  });

  document.querySelectorAll("[data-prefill-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: btn.dataset.prefillQuote,
        job: btn.dataset.prefillJob || "Repair",
      });
    });
  });

  function formatPhoneUS(val) {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }

  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      const formatted = formatPhoneUS(e.target.value);
      e.target.value = formatted;
      if (formatted.replace(/\D/g, "").length >= 10) {
        phoneInput.classList.remove("is-error");
        if (errPhone) errPhone.classList.remove("is-visible");
      }
    });
  }

  if (nameInput) {
    nameInput.addEventListener("input", () => {
      if (nameInput.value.trim()) {
        nameInput.classList.remove("is-error");
        if (errName) errName.classList.remove("is-visible");
      }
    });
  }

  function updateLocationHint(val) {
    if (!locFeedback) return;
    const trimmed = val.trim();
    if (trimmed) {
      locInput.classList.remove("is-error");
      if (errLoc) errLoc.classList.remove("is-visible");
    }
    if (!trimmed) {
      locFeedback.textContent = "Covers Jonesboro + 34 NEA towns within 45 miles.";
      locFeedback.className = "location-feedback";
      return;
    }
    const match = findTown(trimmed);
    if (match) {
      locFeedback.textContent =
        match.miles === 0
          ? `✓ Jonesboro Home Base (${match.tier})`
          : `✓ Covered: ${match.name}, ${match.state} — ${match.miles} mi from Jonesboro (${match.tier})`;
      locFeedback.className = "location-feedback is-valid";
    } else if (trimmed.length >= 3) {
      locFeedback.textContent = "Outside our 35 listed towns? Submit anyway — we confirm mileage by phone.";
      locFeedback.className = "location-feedback is-warn";
    }
  }

  if (locInput) {
    locInput.addEventListener("input", (e) => updateLocationHint(e.target.value));
  }

  function buildPlainTicketText(t) {
    return [
      `Bared Wire Dispatch Request (${t.id})`,
      `Service: ${t.job} — ${t.category}`,
      `Priority: ${t.urgent ? "URGENT CONTAINMENT BREACH" : "Standard Same-Day Callback"}`,
      `Area: ${t.areaText}`,
      `Customer: ${t.name} | Phone: ${t.phone}`,
      t.note ? `Notes: ${t.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function renderTicketView(ticket) {
    activeTicket = ticket;
    if (ticketIdBadge) ticketIdBadge.textContent = ticket.id;
    if (ticketSummaryEl) {
      ticketSummaryEl.innerHTML = `
        <strong>${ticket.job} — ${ticket.category}</strong>${ticket.urgent ? ' <span style="color:#991b1b;font-weight:800;">[URGENT PRIORITY]</span>' : ""}<br/>
        <strong>Area:</strong> ${ticket.areaText}<br/>
        <strong>Contact:</strong> ${ticket.name} · ${ticket.phone}${ticket.note ? `<br/><strong>Details:</strong> ${ticket.note}` : ""}
      `;
    }
    const plain = buildPlainTicketText(ticket);
    if (ticketCallBtn) ticketCallBtn.href = `tel:${BARED_WIRE_CONFIG.phoneRaw}`;
    if (ticketSmsBtn) ticketSmsBtn.href = `sms:${BARED_WIRE_CONFIG.phoneRaw}?body=${encodeURIComponent(plain)}`;
    if (ticketEmailBtn) {
      ticketEmailBtn.href = `mailto:${BARED_WIRE_CONFIG.dispatchEmail}?subject=${encodeURIComponent(
        `Bared Wire Quote Request ${ticket.id} — ${ticket.category}`
      )}&body=${encodeURIComponent(plain)}`;
    }
    if (savedTicketBar && savedTicketLabel) {
      savedTicketLabel.textContent = `Last Logged Request: ${ticket.id} (${ticket.category})`;
      savedTicketBar.classList.add("is-visible");
    }
    if (quoteForm && quoteSuccess) {
      quoteForm.style.display = "none";
      quoteSuccess.classList.add("is-visible");
    }
  }

  if (quoteForm && quoteSuccess) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const locVal = locInput ? locInput.value.trim() : "";
      const nameVal = nameInput ? nameInput.value.trim() : "";
      const phoneVal = phoneInput ? phoneInput.value.trim() : "";
      const phoneDigits = phoneVal.replace(/\D/g, "");

      let valid = true;
      if (!locVal) {
        locInput.classList.add("is-error");
        errLoc.classList.add("is-visible");
        valid = false;
      }
      if (!nameVal) {
        nameInput.classList.add("is-error");
        errName.classList.add("is-visible");
        valid = false;
      }
      if (phoneDigits.length < 10) {
        phoneInput.classList.add("is-error");
        errPhone.classList.add("is-visible");
        valid = false;
      }
      if (!valid) {
        const firstErr = quoteForm.querySelector(".is-error");
        if (firstErr) firstErr.focus();
        return;
      }

      const job = jobInput ? jobInput.value : "Repair";
      const category = catInput ? catInput.value : "Underground Dog Fence";
      const match = findTown(locVal);
      const areaText = match
        ? `${match.name}, ${match.state} (${match.miles === 0 ? "Local Hub" : match.miles + " mi"} · Est. ${match.tier})`
        : locVal;
      const ticket = {
        id: `#BW-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`,
        job,
        category,
        areaText,
        name: nameVal,
        phone: formatPhoneUS(phoneDigits),
        note: noteInput ? noteInput.value.trim() : "",
        urgent: Boolean(urgentInput && urgentInput.checked),
        createdAt: new Date().toISOString(),
      };

      safeStorageSet(BARED_WIRE_CONFIG.storageKey, ticket);
      renderTicketView(ticket);

      if (BARED_WIRE_CONFIG.quoteWebhookUrl) {
        fetch(BARED_WIRE_CONFIG.quoteWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(ticket),
        }).catch(() => {});
      }
    });
  }

  if (quoteResetBtn && quoteForm && quoteSuccess) {
    quoteResetBtn.addEventListener("click", () => {
      quoteSuccess.classList.remove("is-visible");
      quoteForm.style.display = "block";
    });
  }

  if (savedTicketViewBtn) {
    savedTicketViewBtn.addEventListener("click", () => {
      const saved = safeStorageGet(BARED_WIRE_CONFIG.storageKey);
      if (saved) renderTicketView(saved);
    });
  }

  if (ticketCopyBtn) {
    ticketCopyBtn.addEventListener("click", () => {
      if (!activeTicket) return;
      const text = buildPlainTicketText(activeTicket);
      const showCopied = () => {
        ticketCopyBtn.textContent = "✓ Copied!";
        setTimeout(() => {
          ticketCopyBtn.textContent = "Copy Summary";
        }, 1800);
      };
      const fallbackCopy = () => {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (_) {}
        showCopied();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  if (ticketPrintBtn) {
    ticketPrintBtn.addEventListener("click", () => window.print());
  }

  // Restore saved ticket notification bar if returning visitor
  const existingSaved = safeStorageGet(BARED_WIRE_CONFIG.storageKey);
  if (existingSaved && savedTicketBar && savedTicketLabel) {
    savedTicketLabel.textContent = `Saved Request: ${existingSaved.id} (${existingSaved.category})`;
    savedTicketBar.classList.add("is-visible");
  }

  /* ------------------------------------------------------------------------
     3. Interactive 3-Tab Hero Visual Showcase
     ------------------------------------------------------------------------ */
  const HERO_TABS_DATA = {
    dog: {
      img: "assets/dog-fence-open-lawn.jpg",
      alt: "Open unfenced Jonesboro brick ranch front yard with golden retriever sitting safely inside white underground dog fence boundary flags",
      caption: "<strong>Open-Yard Containment:</strong> 14-ga solid copper buried 4–6&quot; deep. Zero physical fence, zero lawn scars.",
      specCode: "SPEC · BW-DOG-14G",
      specTelemetry: "14-GA SOLID COPPER · 4–6\" TURF SLIT · RF LOCATABLE",
      btnText: "Inspect Dog Fence Cutaway →",
      category: "Underground Dog Fence",
      demoTab: "dog",
    },
    wood: {
      img: "assets/wood-privacy-front-after.jpg",
      alt: "Newly constructed 6-foot Western Red Cedar cap-and-trim wooden privacy fence with matching swing gate in Jonesboro Arkansas",
      caption: "<strong>Wooden Privacy Built to Last:</strong> 6-ft &amp; 8-ft Western Red Cedar or Treated Pine on galvanized steel posts that never rot at grade.",
      specCode: "SPEC · BW-WOOD-30S",
      specTelemetry: "#1 RED CEDAR / PINE · 30\" BELLED STEEL POSTS · 3 RAILS",
      btnText: "Inspect Wood Privacy Demo →",
      category: "Wood Privacy Fence",
      demoTab: "wood",
    },
    farm: {
      img: "assets/hero-ranch-fence.jpg",
      alt: "Newly installed 5-strand Class-3 galvanized barbed wire fence with welded 2-3/8 inch steel pipe H-brace corner in Northeast Arkansas",
      caption: "<strong>Cattle-Grade Perimeter:</strong> Welded 2-3/8&quot; oilfield pipe H-brace set 36&quot; deep &amp; tight 5-strand Class-3 barbed wire.",
      specCode: "SPEC · BW-AG-C3",
      specTelemetry: "12.5-GA CLASS-3 ZINC · 2-3/8\" WELDED H-BRACE · 1.33 LB T-POSTS",
      btnText: "Inspect Barbed Wire Blueprint →",
      category: "Farm & Barbed Wire",
      demoTab: "farm",
    },
    comm: {
      img: "assets/commercial-security-after.jpg",
      alt: "Commercial 7-foot galvanized chain-link security perimeter fence with 45-degree barb arms and double swing drive gate in Northeast Arkansas",
      caption: "<strong>Commercial &amp; Chain-Link Strength:</strong> Sch-40 steel posts in belled concrete footings—security chain-link or black vinyl.",
      specCode: "SPEC · BW-SEC-7FT",
      specTelemetry: "9-GA MESH · SCH-40 POSTS · 36\" FOOTINGS · 45° 3-STRAND BARB",
      btnText: "Inspect Footings & Gates →",
      category: "Commercial / Chain-Link",
      demoTab: "comm",
    },
  };

  let currentHeroTab = "dog";
  const heroStageImg = document.getElementById("hero-stage-img");
  const heroStageCaption = document.getElementById("hero-stage-caption");
  const heroSpecCode = document.getElementById("hero-spec-code");
  const heroSpecTelemetry = document.getElementById("hero-spec-telemetry");
  const heroOpenDemoBtn = document.getElementById("hero-open-demo-btn");

  function setHeroTab(key) {
    const cfg = HERO_TABS_DATA[key];
    if (!cfg) return;
    currentHeroTab = key;
    document.querySelectorAll("[data-hero-tab]").forEach((btn) => {
      const active = btn.dataset.heroTab === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (heroStageImg) {
      if (heroStageImg.getAttribute("src") !== cfg.img) {
        heroStageImg.classList.remove("is-photo-swapping");
        void heroStageImg.offsetWidth;
        heroStageImg.classList.add("is-photo-swapping");
      }
      heroStageImg.src = cfg.img;
      heroStageImg.alt = cfg.alt;
    }
    if (heroStageCaption) heroStageCaption.innerHTML = cfg.caption;
    if (heroSpecCode) heroSpecCode.textContent = cfg.specCode;
    if (heroSpecTelemetry) heroSpecTelemetry.textContent = cfg.specTelemetry;
    if (heroOpenDemoBtn) heroOpenDemoBtn.textContent = cfg.btnText;
    setCategoryChoice(cfg.category);
  }

  // Reusable Precision CAD Instrument Header + Tappable Hotspot Overlay for Visual Demos
  function mountCadWithHotspots(mountEl, { specId, telemetry, svgInner, hotspots }) {
    if (!mountEl) return;
    const hsList = hotspots || [];
    const hsSvg = hsList
      .map(
        (h, idx) => `
      <g class="cad-hotspot ${idx === 0 ? "is-active" : ""}" data-hs-idx="${idx}" role="button" tabindex="0" aria-label="Inspect ${h.title}">
        <circle cx="${h.x}" cy="${h.y}" r="20" fill="transparent"/>
        <circle class="hs-pulse" cx="${h.x}" cy="${h.y}" r="13" fill="none" stroke="#e06d38" stroke-width="2"/>
        <circle class="hs-ring" cx="${h.x}" cy="${h.y}" r="12.5" fill="${idx === 0 ? "#9e3f16" : "#15191e"}" fill-opacity="0.92" stroke="#ffffff" stroke-width="2"/>
        <text x="${h.x}" y="${h.y + 4}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff" pointer-events="none">${h.code}</text>
      </g>
    `
      )
      .join("");

    const injectedSvg = svgInner.replace("</svg>", `${hsSvg}</svg>`);
    const first = hsList[0];

    mountEl.innerHTML = `
      <div class="cad-header">
        <span><strong>${specId}</strong> · ${telemetry}</span>
        <span class="cad-hint">TAP A–${hsList[hsList.length - 1]?.code || "C"} ON DIAGRAM</span>
      </div>
      ${injectedSvg}
      ${
        first
          ? `
      <div class="hotspot-inspector">
        <div class="hotspot-inspector-main">
          <span class="hotspot-code" data-hs-code>${first.code}</span>
          <div>
            <strong data-hs-title>${first.title}:</strong>
            <span class="hs-detail" data-hs-detail>${first.detail}</span>
          </div>
        </div>
        <div class="hotspot-pills">
          ${hsList
            .map(
              (h, idx) =>
                `<button type="button" class="hs-pill-btn ${idx === 0 ? "is-active" : ""}" data-hs-pill="${idx}">${h.code} · ${h.short}</button>`
            )
            .join("")}
        </div>
      </div>`
          : ""
      }
    `;

    function selectHotspot(idx) {
      const h = hsList[idx];
      if (!h) return;
      mountEl.querySelectorAll("[data-hs-idx]").forEach((node) => {
        const active = Number(node.dataset.hsIdx) === idx;
        node.classList.toggle("is-active", active);
        const ring = node.querySelector(".hs-ring");
        if (ring) ring.setAttribute("fill", active ? "#9e3f16" : "#15191e");
      });
      mountEl.querySelectorAll("[data-hs-pill]").forEach((pill) => {
        pill.classList.toggle("is-active", Number(pill.dataset.hsPill) === idx);
      });
      const codeEl = mountEl.querySelector("[data-hs-code]");
      const titleEl = mountEl.querySelector("[data-hs-title]");
      const detailEl = mountEl.querySelector("[data-hs-detail]");
      if (codeEl) codeEl.textContent = h.code;
      if (titleEl) titleEl.textContent = `${h.title}:`;
      if (detailEl) detailEl.textContent = h.detail;
    }

    mountEl.querySelectorAll("[data-hs-idx]").forEach((node) => {
      node.addEventListener("click", () => selectHotspot(Number(node.dataset.hsIdx)));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectHotspot(Number(node.dataset.hsIdx));
        }
      });
    });
    mountEl.querySelectorAll("[data-hs-pill]").forEach((pill) => {
      pill.addEventListener("click", () => selectHotspot(Number(pill.dataset.hsPill)));
    });
  }

  document.querySelectorAll("[data-hero-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setHeroTab(btn.dataset.heroTab));
  });

  if (heroOpenDemoBtn) {
    heroOpenDemoBtn.addEventListener("click", () => {
      activateDemoTab(HERO_TABS_DATA[currentHeroTab].demoTab, true);
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Visual Demo Lab — All 3 Main Tabs + 10 Sub-Modes + Live Sliders
     ------------------------------------------------------------------------ */
  const demoTabBtns = document.querySelectorAll("[data-demo-tab]");
  const demoPanels = document.querySelectorAll("[data-demo-panel]");

  function activateDemoTab(tabId, shouldScroll) {
    demoTabBtns.forEach((b) => {
      const active = b.dataset.demoTab === tabId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    demoPanels.forEach((p) => {
      p.classList.toggle("is-active", p.dataset.demoPanel === tabId);
    });
    if (shouldScroll) {
      const el = document.getElementById("visual-demos");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  demoTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateDemoTab(btn.dataset.demoTab, false));
  });

  document.querySelectorAll("[data-jump-demo]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      activateDemoTab(el.dataset.jumpDemo, true);
    });
  });

  /* --- DEMO TAB 1: UNDERGROUND ELECTRIC DOG FENCE --- */
  const dogSvgMount = document.getElementById("svg-dog-demo");
  const dogRange = document.getElementById("dog-field-range");
  const dogRangeReadout = document.getElementById("dog-field-readout");
  const dogApproachRange = document.getElementById("dog-approach-range");
  const dogCollarStatus = document.getElementById("dog-collar-status");
  const dogSlidersRow = document.getElementById("dog-sliders-row");
  const dogPhotoInset = document.getElementById("dog-photo-inset");
  const dogPhotoLabel = document.getElementById("dog-photo-label");
  const dogSpecTitle = document.getElementById("dog-spec-title");
  const dogSpecDesc = document.getElementById("dog-spec-desc");
  const dogSpecList = document.getElementById("dog-spec-list");
  const dogSpecNote = document.getElementById("dog-spec-note");
  const dogDemoQuoteBtn = document.getElementById("dog-demo-quote-btn");

  let dogMode = "install"; // "install" | "repair" | "zones"
  let dogFieldFeet = 8;
  let dogApproachPct = 25;

  function renderDogDemo() {
    if (!dogSvgMount) return;
    if (dogSlidersRow) {
      dogSlidersRow.style.display = dogMode === "install" ? "flex" : "none";
    }

    const groundY = 178;
    const wireY = 250;
    const wireX = 468;

    if (dogMode === "zones") {
      // Top-down property layout schematic showing Driveway Saw-Cut + Flowerbed Exclusion Loop
      mountCadWithHotspots(dogSvgMount, {
        specId: "CAD · BW-DOG-ZONES",
        telemetry: "TOP-DOWN PROPERTY LOOP · NEUTRAL LEAD-IN + EXCLUSION ISLAND",
        svgInner: `
        <svg viewBox="0 0 680 340" role="img" aria-label="Top-down underground dog fence property layout showing twisted neutral lead-in, driveway expansion cut, and garden bed exclusion island">
          <rect x="0" y="0" width="680" height="340" fill="#dbe9d6"/>
          <!-- Street along bottom -->
          <rect x="0" y="294" width="680" height="46" fill="#5b626c"/>
          <line x1="0" y1="317" x2="680" y2="317" stroke="#f6f4ef" stroke-width="2" stroke-dasharray="18 14" opacity="0.5"/>
          <text x="662" y="313" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">NEIGHBORHOOD STREET</text>

          <!-- Concrete Driveway -->
          <rect x="40" y="138" width="114" height="156" fill="#d9d4c9" stroke="#bab3a5" stroke-width="2"/>
          <text x="97" y="216" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#434952">DRIVEWAY</text>

          <!-- Brick Ranch Home -->
          <rect x="40" y="28" width="236" height="110" rx="4" fill="#9a5b44" stroke="#6c3a29" stroke-width="2"/>
          <rect x="64" y="46" width="84" height="72" fill="#824936" stroke="#f6f4ef" stroke-width="1" opacity="0.6"/>
          <text x="158" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800" fill="#ffffff">HOME &amp; GARAGE TX</text>

          <!-- Flowerbed / Pool Exclusion Island -->
          <ellipse cx="475" cy="148" rx="76" ry="44" fill="#7c573c" stroke="#5b3e29" stroke-width="2"/>
          <circle cx="448" cy="146" r="14" fill="#2f6642"/>
          <circle cx="484" cy="136" r="16" fill="#3a7a4f"/>
          <circle cx="508" cy="156" r="13" fill="#2f6642"/>
          <text x="475" y="182" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#ffffff">PROTECTED GARDEN / POOL</text>

          <!-- Active Outer Perimeter Boundary Loop (14-Ga Copper) -->
          <rect x="18" y="18" width="644" height="256" rx="14" fill="none" stroke="#9e3f16" stroke-width="4" stroke-dasharray="10 4"/>

          <!-- Saw-Cut Expansion Joint across Driveway -->
          <line x1="40" y1="274" x2="154" y2="274" stroke="#15191e" stroke-width="5"/>
          <rect x="26" y="244" width="144" height="22" rx="4" fill="#15191e"/>
          <text x="98" y="259" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">SAW-CUT + SEALED JOINT</text>

          <!-- Twisted Neutral Run from Garage to Outer Loop (Zero Signal) -->
          <line x1="165" y1="138" x2="295" y2="274" stroke="#1f4232" stroke-width="4.5" stroke-dasharray="6 4"/>
          <rect x="190" y="196" width="146" height="22" rx="4" fill="#1f4232"/>
          <text x="263" y="211" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">TWISTED NEUTRAL (SAFE)</text>

          <!-- Twisted Neutral Feed to Garden Exclusion Loop -->
          <line x1="556" y1="148" x2="662" y2="148" stroke="#1f4232" stroke-width="4" stroke-dasharray="5 3"/>
          <ellipse cx="475" cy="148" rx="86" ry="54" fill="none" stroke="#9e3f16" stroke-width="3" stroke-dasharray="8 4"/>
          <rect x="372" y="64" width="206" height="22" rx="4" fill="#9e3f16"/>
          <text x="475" y="79" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">EXCLUSION LOOP KEEPS DOGS OUT</text>

          <text x="348" y="45" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" fill="#1f4232">Wide-Open Safe Yard (Full Front &amp; Back)</text>
        </svg>
      `,
        hotspots: [
          { code: "A", short: "Driveway Cut", x: 98, y: 274, title: "Sealed Driveway Expansion Cut", detail: "14-ga wire tucked into an expansion joint or clean 1/4\" saw cut and sealed flush with concrete-grade polyurethane." },
          { code: "B", short: "Neutral Run", x: 222, y: 174, title: "Twisted Neutral Lead-In", detail: "Tightly twisted wire pair cancels out radio signal so your dog walks freely from garage/porch into the safe yard." },
          { code: "C", short: "Keep-Out Loop", x: 475, y: 120, title: "Garden & Pool Exclusion Island", detail: "Protects mulch beds, pools, or AC units on the exact same transmitter with zero extra monthly fees." },
        ],
      });
      dogPhotoInset.src = "assets/dog-fence-open-lawn.jpg";
      dogPhotoLabel.textContent = "CUSTOM LOOPS: DRIVEWAYS & BEDS";
      dogSpecTitle.textContent = "Custom Yard Loops: Driveways, Pools & Flowerbeds";
      dogSpecDesc.textContent = "Twisted neutral runs cancel the radio signal wherever your dog needs to pass freely, while exclusion loops protect pools, gardens, and HVAC units.";
      dogSpecList.innerHTML = `
        <div class="spec-kv"><strong>Driveway Crossing</strong><span>Expansion Joint or 1/4&quot; Saw-Cut + Polyurethane Seal</span></div>
        <div class="spec-kv"><strong>Garden / Pool Keep-Out</strong><span>Dedicated Exclusion Island on Same Transmitter</span></div>
        <div class="spec-kv"><strong>Twisted Neutral Lead-In</strong><span>Zero Signal Between Garage &amp; Boundary Edge</span></div>
        <div class="spec-kv"><strong>Yard Coverage Capacity</strong><span>1/4 Acre City Lots up to 10+ Acre Homesteads</span></div>
      `;
      dogSpecNote.innerHTML = "<strong>What You Get:</strong> Full custom layout mapped with you during your walk—never a lazy rectangle that traps dogs off the porch.";
      return;
    }

    if (dogMode === "repair") {
      mountCadWithHotspots(dogSvgMount, {
        specId: "CAD · BW-DOG-RF-REPAIR",
        telemetry: "RF TONE LOCATOR (±2 IN) · SILICONE GEL CAPSULE",
        svgInner: `
        <svg viewBox="0 0 680 340" role="img" aria-label="Underground electric dog fence RF break pinpoint locator and waterproof silicone gel splice repair cutaway">
          <defs>
            <linearGradient id="skyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8f0f5"/><stop offset="100%" stop-color="#f6f4ef"/></linearGradient>
            <linearGradient id="clayR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87583a"/><stop offset="100%" stop-color="#5d3a24"/></linearGradient>
          </defs>
          <rect x="0" y="0" width="680" height="${groundY}" fill="url(#skyR)"/>
          <rect x="0" y="${groundY - 8}" width="680" height="16" fill="#3a6b48"/>
          <rect x="0" y="${groundY + 8}" width="680" height="${340 - groundY - 8}" fill="url(#clayR)"/>

          <!-- Existing Wire Left & Right -->
          <line x1="28" y1="${wireY}" x2="310" y2="${wireY}" stroke="#15191e" stroke-width="4.5"/>
          <line x1="370" y1="${wireY}" x2="652" y2="${wireY}" stroke="#15191e" stroke-width="4.5"/>

          <!-- RF Tone Locator Wand -->
          <line x1="255" y1="54" x2="322" y2="164" stroke="#15191e" stroke-width="6" stroke-linecap="round"/>
          <rect x="210" y="34" width="90" height="30" rx="5" fill="#9e3f16"/>
          <text x="255" y="53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">RF LOCATOR</text>
          <circle cx="326" cy="168" r="10" fill="#1f4232" stroke="#ffffff" stroke-width="2"/>
          <!-- RF Pulse Arcs -->
          <path d="M 308 186 Q 340 206 372 186" fill="none" stroke="#f6f4ef" stroke-width="1.6" stroke-dasharray="4 3"/>
          <path d="M 318 202 Q 340 216 362 202" fill="none" stroke="#f6f4ef" stroke-width="1.6" stroke-dasharray="4 3"/>

          <!-- Small 4-Inch Surgical Turf Flap -->
          <rect x="296" y="${groundY}" width="88" height="84" rx="4" fill="#6d482f" opacity="0.45" stroke="#ffffff" stroke-dasharray="4 3"/>
          <rect x="410" y="128" width="212" height="24" rx="4" fill="#15191e"/>
          <text x="516" y="144" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">ONLY 4&quot; TURF FLAP LIFTED</text>
          <line x1="410" y1="140" x2="365" y2="${groundY - 4}" stroke="#15191e" stroke-width="1.4" stroke-dasharray="3 2"/>

          <!-- Waterproof Silicone Gel Burial Splice Capsule -->
          <rect x="304" y="${wireY - 14}" width="72" height="28" rx="14" fill="#2c77b0" stroke="#ffffff" stroke-width="2.2"/>
          <rect x="322" y="${wireY - 6}" width="36" height="12" rx="4" fill="#d97742"/>
          <text x="340" y="${wireY + 34}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#ffffff">CRIMP + WATERPROOF SILICONE GEL CAPSULE</text>
          <text x="340" y="${wireY + 50}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#e4efe9">Zero groundwater corrosion · Full loop ohm-tested before leaving</text>
        </svg>
      `,
        hotspots: [
          { code: "A", short: "RF Wand", x: 184, y: 50, title: "RF Signal Break Locator", detail: "Injects a safe diagnostic frequency into the buried loop to pinpoint the exact break within 2 inches—zero yard trenching." },
          { code: "B", short: "4\" Turf Flap", x: 376, y: 176, title: "Surgical 4-Inch Sod Flap", detail: "We lift one tiny sod hinge, complete the repair, and press the grass back flush so your lawn looks untouched." },
          { code: "C", short: "Gel Capsule", x: 340, y: 250, title: "Silicone Gel Direct-Burial Capsule", detail: "Solid copper crimp locked inside dielectric waterproof gel—blocks Arkansas rainwater and clay minerals permanently." },
        ],
      });
      dogPhotoInset.src = "assets/dog-wire-repair-closeup.jpg";
      dogPhotoLabel.textContent = "REAL REPAIR: GEL SPLICE CAPSULE";
      dogSpecTitle.textContent = "Pinpoint Wire Break Repair — Any Brand";
      dogSpecDesc.textContent = "We trace buried breaks under lawns, flowerbeds, and driveway joints within inches—zero trenching across your grass.";
      dogSpecList.innerHTML = `
        <div class="spec-kv"><strong>Compatible Systems</strong><span>Invisible Fence®, PetSafe®, SportDOG®, DogWatch®</span></div>
        <div class="spec-kv"><strong>Break Detection</strong><span>RF Tone Locator (±2 inch accuracy)</span></div>
        <div class="spec-kv"><strong>Splice Hardware</strong><span>Copper Crimp + Silicone Gel Burial Capsule</span></div>
        <div class="spec-kv"><strong>Typical Service Visit</strong><span>45 – 90 Minutes On-Site</span></div>
      `;
      dogSpecNote.innerHTML = "<strong>What You Get:</strong> Full loop continuity &amp; ohm test, permanent waterproof splice, transmitter surge check, and collar test on the repaired boundary.";
      return;
    }

    // Mode: "install" with live Field Width + Interactive Dog Approach Simulator!
    const fieldPx = 34 + (dogFieldFeet - 4) * 9.5; // 34..110 px half-zone scale
    const outerLeft = wireX - fieldPx * 1.35;
    const innerLeft = wireX - fieldPx * 0.75;
    // Map dogApproachPct (0..100) smoothly across lawn to boundary wire; trigger based on receiver collar position (dogX + 10)
    const dogX = Math.round(170 + (dogApproachPct / 100) * (wireX - 170));
    const collarX = dogX + 10;

    let statusText = "SAFE LAWN · NO TONE";
    let statusClass = "collar-status-badge";
    let collarColor = "#1f4232";
    let bubbleText = "SAFE PLAY";

    if (collarX >= innerLeft) {
      statusText = "CORRECTION ZONE · BOUNDARY HOLD";
      statusClass = "collar-status-badge is-alert";
      collarColor = "#b42318";
      bubbleText = "CORRECTION";
    } else if (collarX >= outerLeft) {
      statusText = "WARNING BEEP ZONE · DOG TURNS BACK";
      statusClass = "collar-status-badge is-warn";
      collarColor = "#b45309";
      bubbleText = "BEEP! BEEP!";
    }

    if (dogRangeReadout) dogRangeReadout.textContent = `${dogFieldFeet} ft`;
    if (dogCollarStatus) {
      dogCollarStatus.textContent = statusText;
      dogCollarStatus.className = statusClass;
    }

    mountCadWithHotspots(dogSvgMount, {
      specId: "CAD · BW-DOG-14G",
      telemetry: `DEPTH: 4–6" · FIELD: ${dogFieldFeet} FT · ZONE: ${bubbleText}`,
      svgInner: `
      <svg viewBox="0 0 680 340" role="img" aria-label="Underground electric dog fence cutaway diagram with interactive signal field and collar zone simulator">
        <defs>
          <linearGradient id="skyI" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8f0f5"/><stop offset="100%" stop-color="#f6f4ef"/></linearGradient>
          <linearGradient id="clayI" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87583a"/><stop offset="100%" stop-color="#5d3a24"/></linearGradient>
        </defs>
        <rect x="0" y="0" width="680" height="${groundY}" fill="url(#skyI)"/>
        <rect x="0" y="${groundY - 8}" width="680" height="16" fill="#3a6b48"/>
        <rect x="0" y="${groundY + 8}" width="680" height="${340 - groundY - 8}" fill="url(#clayI)"/>

        <!-- Garage Wall & Transmitter -->
        <rect x="16" y="44" width="106" height="${groundY - 44}" fill="#e6dfd5" stroke="#bdb4a6" stroke-width="2"/>
        <polygon points="8,46 69,14 130,46" fill="#434952"/>
        <rect x="40" y="90" width="58" height="42" rx="4" fill="#15191e"/>
        <circle cx="55" cy="106" r="4" fill="#6fd3a0"/>
        <rect x="65" y="102" width="24" height="8" rx="2" fill="#434952"/>
        <text x="69" y="124" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="#f6f4ef">TX + SURGE</text>
        <text x="69" y="78" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="700" fill="#161a1f">GARAGE WALL</text>

        <!-- Twisted Neutral Lead-In -->
        <path d="M 69 132 L 69 220 L 250 220 Q 280 220 298 250 L ${wireX - 10} 250" fill="none" stroke="#15191e" stroke-width="4"/>
        <path d="M 73 132 L 73 216 L 250 216" fill="none" stroke="#d97742" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="112" y="229" width="148" height="19" rx="4" fill="rgba(21,25,30,0.84)"/>
        <text x="186" y="242" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#ffffff">TWISTED NEUTRAL LEAD-IN</text>

        <!-- Buried Boundary Loop Continuation -->
        <line x1="${wireX + 10}" y1="${wireY}" x2="656" y2="${wireY}" stroke="#15191e" stroke-width="4"/>

        <!-- Outer Warning Beep Field & Inner Correction Field -->
        <ellipse cx="${wireX}" cy="${wireY}" rx="${fieldPx * 1.35}" ry="${fieldPx * 1.12}" fill="#b45309" fill-opacity="0.11" stroke="#b45309" stroke-width="1.5" stroke-dasharray="5 4"/>
        <ellipse cx="${wireX}" cy="${wireY}" rx="${fieldPx * 0.75}" ry="${fieldPx * 0.62}" fill="#9e3f16" fill-opacity="0.2" stroke="#9e3f16" stroke-width="2"/>

        <!-- White Boundary Training Flag at Outer Edge -->
        <line x1="${outerLeft}" y1="${groundY}" x2="${outerLeft}" y2="${groundY - 40}" stroke="#434952" stroke-width="2"/>
        <polygon points="${outerLeft},${groundY - 40} ${outerLeft + 21},${groundY - 33} ${outerLeft},${groundY - 24}" fill="#ffffff" stroke="#161a1f" stroke-width="1.2"/>
        <text x="${outerLeft}" y="${groundY + 21}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700" fill="#f6f4ef">FLAG</text>

        <!-- Clean Dimension Header Above Rings -->
        <line x1="${outerLeft}" y1="42" x2="${outerLeft}" y2="${groundY - 10}" stroke="#9e3f16" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
        <line x1="${wireX + fieldPx * 1.35}" y1="42" x2="${wireX + fieldPx * 1.35}" y2="${groundY - 10}" stroke="#9e3f16" stroke-width="1" stroke-dasharray="3 3" opacity="0.45"/>
        <line x1="${outerLeft}" y1="42" x2="${wireX + fieldPx * 1.35}" y2="42" stroke="#9e3f16" stroke-width="1.5"/>
        <rect x="${wireX - 68}" y="29" width="136" height="24" rx="4" fill="#9e3f16"/>
        <text x="${wireX}" y="45" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">${dogFieldFeet} FT SIGNAL FIELD</text>

        <!-- Animated Dog Silhouette + Live Receiver Collar -->
        <g transform="translate(${dogX}, ${groundY - 4})">
          <!-- Body -->
          <rect x="-24" y="-28" width="32" height="16" rx="7" fill="#c68a3f"/>
          <!-- Legs -->
          <line x1="-18" y1="-12" x2="-18" y2="0" stroke="#a66f2b" stroke-width="4" stroke-linecap="round"/>
          <line x1="-10" y1="-12" x2="-10" y2="0" stroke="#c68a3f" stroke-width="4" stroke-linecap="round"/>
          <line x1="2" y1="-12" x2="2" y2="0" stroke="#a66f2b" stroke-width="4" stroke-linecap="round"/>
          <line x1="7" y1="-12" x2="7" y2="0" stroke="#c68a3f" stroke-width="4" stroke-linecap="round"/>
          <!-- Tail -->
          <path d="M -23 -23 Q -32 -32 -28 -38" fill="none" stroke="#c68a3f" stroke-width="4" stroke-linecap="round"/>
          <!-- Head -->
          <circle cx="13" cy="-31" r="9.5" fill="#d4984d"/>
          <ellipse cx="22" cy="-29" rx="5.5" ry="4" fill="#d4984d"/>
          <ellipse cx="9" cy="-29" rx="3.5" ry="6.5" fill="#9b6525"/>
          <circle cx="16" cy="-33" r="1.5" fill="#15191e"/>
          <!-- Smart Receiver Collar -->
          <rect x="4" y="-25" width="9" height="5" rx="2" fill="${collarColor}" stroke="#ffffff" stroke-width="1"/>
          <!-- Live Status Pill Above Dog -->
          <rect x="-38" y="-66" width="84" height="20" rx="4" fill="${collarColor}"/>
          <text x="4" y="-53" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="700" fill="#ffffff">${bubbleText}</text>
        </g>

        <!-- Narrow Slit & 14-Ga Copper Wire -->
        <line x1="${wireX}" y1="${groundY}" x2="${wireX}" y2="${wireY - 8}" stroke="#3b2718" stroke-width="2.6" stroke-dasharray="3 2"/>
        <circle cx="${wireX}" cy="${wireY}" r="8.5" fill="#15191e" stroke="#d6a760" stroke-width="2.8"/>
        <text x="${wireX}" y="${wireY + 28}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" font-weight="700" fill="#ffffff">14-GA SOLID COPPER (4–6&quot; DEEP)</text>

        <!-- Depth Ruler -->
        <line x1="628" y1="${groundY}" x2="628" y2="${wireY}" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="620" y1="${groundY}" x2="636" y2="${groundY}" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="620" y1="${wireY}" x2="636" y2="${wireY}" stroke="#ffffff" stroke-width="1.5"/>
        <text x="642" y="${(groundY + wireY) / 2 + 4}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">4–6&quot;</text>

        <text x="20" y="320" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="rgba(255,255,255,0.8)">DRAG "TEST DOG POSITION" SLIDER ABOVE OR TAP HOTSPOTS A–C</text>
      </svg>
    `,
      hotspots: [
        { code: "A", short: "Wall TX", x: 112, y: 110, title: "Wall Transmitter & Lightning Surge", detail: "Mounted neatly inside your garage with a dedicated lightning/surge module and live wire-break alarm." },
        { code: "B", short: "Neutral Path", x: 186, y: 205, title: "Twisted Neutral Lead-In", detail: "Cancels out radio signal between the house and outer boundary so pets can cross safely near doors and porches." },
        { code: "C", short: "14-Ga Core", x: 540, y: 250, title: "14-Gauge Direct-Burial Copper", detail: "45-mil heavy HMW jacket slit 4–6\" underground—more than 3× tougher than retail 20-ga dog fence wire." },
      ],
    });

    dogPhotoInset.src = "assets/dog-fence-open-lawn.jpg";
    dogPhotoLabel.textContent = "REAL RESULT: OPEN LAWN + FLAGS";
    dogSpecTitle.textContent = "Pro-Grade 14-Ga Underground Dog Fence Install";
    dogSpecDesc.textContent = "Slit cleanly 4–6 inches underground with zero lawn trenching. Slide the dog position above to see the progressive warning beep before boundary correction.";
    dogSpecList.innerHTML = `
      <div class="spec-kv"><strong>Boundary Wire</strong><span>14-Ga Solid Copper (45-mil HMW Jacket)</span></div>
      <div class="spec-kv"><strong>Burial Depth</strong><span>4 – 6 Inches (Closed 1/4&quot; Turf Slit)</span></div>
      <div class="spec-kv"><strong>Signal Field Width</strong><span>Adjustable 4 – 12 ft (Set to ${dogFieldFeet} ft)</span></div>
      <div class="spec-kv"><strong>Included Setup</strong><span>TX + Surge Protector + Flags + Collar Calibration</span></div>
    `;
    dogSpecNote.innerHTML = "<strong>What You Get:</strong> Wide-open curb appeal, safe progressive beep-first training, and Arkansas 811 locate compliance before we cut turf.";
  }

  document.querySelectorAll("[data-dog-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      dogMode = btn.dataset.dogMode;
      document.querySelectorAll("[data-dog-mode]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.dogMode === dogMode)
      );
      renderDogDemo();
    });
  });

  if (dogRange) {
    dogRange.addEventListener("input", (e) => {
      dogFieldFeet = Number(e.target.value);
      renderDogDemo();
    });
  }
  if (dogApproachRange) {
    dogApproachRange.addEventListener("input", (e) => {
      dogApproachPct = Number(e.target.value);
      renderDogDemo();
    });
  }
  if (dogDemoQuoteBtn) {
    dogDemoQuoteBtn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: "Underground Dog Fence",
        job: dogMode === "repair" ? "Repair" : "New Installation",
        note: dogMode === "repair" ? "Pinpoint underground dog wire break repair" : `New 14-ga underground dog fence (${dogFieldFeet} ft zone)`,
      });
    });
  }

  /* --- DEMO TAB 2: WOODEN PRIVACY FENCE BUILDER --- */
  const woodSvgMount = document.getElementById("svg-wood-demo");
  const woodPhotoInset = document.getElementById("wood-photo-inset");
  const woodPhotoLabel = document.getElementById("wood-photo-label");
  const woodSpecTitle = document.getElementById("wood-spec-title");
  const woodSpecDesc = document.getElementById("wood-spec-desc");
  const woodSpecList = document.getElementById("wood-spec-list");
  const woodSpecNote = document.getElementById("wood-spec-note");
  const woodDemoQuoteBtn = document.getElementById("wood-demo-quote-btn");

  let woodStyle = "cap"; // "cap" | "dogear" | "bob" | "pine"
  let woodPostMode = "steel"; // "steel" | "compare"

  const WOOD_SPECS = {
    cap: {
      title: "6-Ft Western Red Cedar Cap & Trim Privacy",
      desc: "Clean architectural top cap and fascia trim over #1 Western Red Cedar pickets, backed by galvanized steel posts so Arkansas storms never snap posts off at dirt level.",
      photo: "assets/wood-privacy-front-after.jpg",
      photoLabel: "REAL BUILD: CAP & TRIM CEDAR",
      picketColor: "#c98b4e",
      picketStroke: "#9d6733",
      capRail: true,
      dogEar: false,
      boardOnBoard: false,
      kvs: [
        ["Lumber Spec", "#1 Western Red Cedar Pickets + Top Cap & Fascia Trim"],
        ["Structural Posts", "Galvanized Steel Round / Postmaster Posts @ 8 ft Max"],
        ["Rails & Nails", "3 Horizontal 2×4 Rails + Stainless Ring-Shank Nails"],
        ["Footings & Gates", "30\" Belled Concrete Footings + Steel-Framed Swing Gate"],
      ],
      note: "<strong>What You Get:</strong> Level architectural top line, warm cedar grain, zero sag on walk or drive gates, and posts that will not rot in wet clay.",
    },
    dogear: {
      title: "6-Ft Western Red Cedar Dog-Ear Privacy",
      desc: "Our most popular Jonesboro backyard privacy fence—classic dog-ear cedar pickets mounted to three horizontal 2×4 rails and concealed galvanized steel posts.",
      photo: "assets/cedar-privacy-steel-post.jpg",
      photoLabel: "INSIDE VIEW: GALVANIZED STEEL POSTS",
      picketColor: "#c4884c",
      picketStroke: "#945f2d",
      capRail: false,
      dogEar: true,
      boardOnBoard: false,
      kvs: [
        ["Lumber Spec", "6 ft or 8 ft #1 Western Red Cedar Dog-Ear Pickets"],
        ["Structural Posts", "2-3/8\" Galvanized Steel Posts Set 30\" Deep in Concrete"],
        ["Horizontal Framing", "3 Full-Width 2×4 Rails + Heavy Steel Pipe Brackets"],
        ["Fasteners", "Ring-Shank Hot-Dip / Stainless (Zero Rust Streaks)"],
      ],
      note: "<strong>What You Get:</strong> Naturally rot- and insect-resistant cedar pickets with steel-post longevity for decades of quiet backyard privacy.",
    },
    bob: {
      title: "6-Ft / 8-Ft Board-on-Board Zero-Gap Cedar",
      desc: "Overlapping double-row cedar pickets eliminate shrinkage gaps completely—even after dry Northeast Arkansas summers—while adding extra wind rigidity.",
      photo: "assets/wood-privacy-front-after.jpg",
      photoLabel: "ZERO-GAP OVERLAP PRIVACY SPEC",
      picketColor: "#be7f42",
      picketStroke: "#8a5525",
      capRail: true,
      dogEar: false,
      boardOnBoard: true,
      kvs: [
        ["Overlap Layout", "1.5\" Overlapping Board-on-Board (100% Zero Sightline)"],
        ["Structural Posts", "Galvanized Steel Posts @ 8 ft Centers in 30\" Concrete"],
        ["Top Finish", "Full Cap & Trim Top Rail + Rot-Board Kickplate Option"],
        ["Ideal For", "Pools, Corner Lots, Dogs & Total Backyard Privacy"],
      ],
      note: "<strong>What You Get:</strong> Zero peek-through gaps as lumber seasons, higher sound blocking, and a crisp finished look from both sides.",
    },
    pine: {
      title: "6-Ft Pressure-Treated Pine Privacy (Steel-Post Upgrade)",
      desc: "Budget-friendly Southern Yellow Pine privacy fencing built to the exact same heavy structural standard—three 2×4 rails, 30\" concrete footings, and steel posts.",
      photo: "assets/cedar-privacy-steel-post.jpg",
      photoLabel: "BUDGET-SMART STEEL-POST PINE",
      picketColor: "#b89c6a",
      picketStroke: "#8c7347",
      capRail: false,
      dogEar: true,
      boardOnBoard: false,
      kvs: [
        ["Lumber Spec", "#2 Ground-Contact Pressure-Treated Southern Yellow Pine"],
        ["Structural Posts", "Galvanized Steel Posts (or 4×4 Treated Upon Request)"],
        ["Rails & Hardware", "3 Horizontal 2×4 Rails + Heavy Gate Strap Hinges"],
        ["Best For", "Cost-Effective Full Backyards & Rental / Storm Rebuilds"],
      ],
      note: "<strong>What You Get:</strong> Smart upfront savings without sacrificing deep concrete footings, 3-rail wind resistance, or straight gate frames.",
    },
  };

  function renderWoodDemo() {
    if (!woodSvgMount) return;
    const cfg = WOOD_SPECS[woodStyle];
    const groundY = 246;

    let art = "";
    if (woodPostMode === "compare") {
      art = `
        <!-- Left: Bared Wire Galvanized Steel Post -->
        <rect x="44" y="26" width="268" height="24" rx="4" fill="#1f4232"/>
        <text x="178" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">BARED WIRE: STEEL POST IN 30&quot; CONCRETE</text>
        <path d="M 90 ${groundY + 6} L 130 ${groundY + 6} L 144 ${groundY + 78} L 76 ${groundY + 78} Z" fill="#c7c1b6" stroke="#8f897e" stroke-width="1.5"/>
        <rect x="103" y="74" width="14" height="${groundY - 74 + 72}" rx="2" fill="#5b6470" stroke="#283039" stroke-width="1.2"/>
        <rect x="117" y="96" width="22" height="10" fill="#d6a760"/>
        <rect x="117" y="156" width="22" height="10" fill="#d6a760"/>
        <rect x="117" y="216" width="22" height="10" fill="#d6a760"/>
        <text x="150" y="124" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1f4232">NEVER ROTS AT SOIL LINE</text>
        <text x="150" y="142" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Wood stays dry above turf</text>
        <text x="150" y="158" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Holds straight in 60+ mph gusts</text>
        <text x="154" y="${groundY + 50}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">30&quot; BELLED FOOTING</text>

        <line x1="340" y1="22" x2="340" y2="332" stroke="#15191e" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.35"/>

        <!-- Right: Rotted 4x4 Wood Post -->
        <rect x="368" y="26" width="268" height="24" rx="4" fill="#9e3f16"/>
        <text x="502" y="42" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">COMMON 4×4 WOOD POST FAILURE</text>
        <ellipse cx="426" cy="${groundY + 26}" rx="24" ry="20" fill="#a89e8e" stroke="#7d7466" stroke-width="1.5"/>
        <g transform="rotate(14 426 244)">
          <rect x="416" y="76" width="20" height="${groundY - 76 + 32}" fill="#8e623d" stroke="#5d3d22" stroke-width="1.5"/>
          <polygon points="416,${groundY - 5} 429,${groundY + 4} 416,${groundY + 13}" fill="#2b190d"/>
        </g>
        <text x="478" y="124" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#9e3f16">SNAPS AT WET CLAY LINE</text>
        <text x="478" y="142" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Moisture rots 4×4s in 5–8 yrs</text>
        <text x="478" y="158" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Entire panel blows over in storm</text>
        <text x="478" y="${groundY + 50}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">ROTS EVEN INSIDE CONCRETE</text>
      `;
    } else {
      let pickets = "";
      if (cfg.boardOnBoard) {
        // Back layer pickets
        for (let x = 96; x <= 574; x += 28) {
          pickets += `<rect x="${x}" y="86" width="24" height="${groundY - 88}" fill="${cfg.picketStroke}" stroke="#6c421d" stroke-width="0.9"/>`;
        }
        // Overlapping front layer pickets
        for (let x = 110; x <= 560; x += 28) {
          pickets += `<rect x="${x}" y="86" width="24" height="${groundY - 88}" fill="${cfg.picketColor}" stroke="${cfg.picketStroke}" stroke-width="1"/>`;
        }
      } else {
        for (let x = 96; x <= 574; x += 25) {
          if (cfg.dogEar) {
            pickets += `<polygon points="${x + 4},84 ${x + 19},84 ${x + 23},91 ${x + 23},${groundY - 2} ${x},${groundY - 2} ${x},91" fill="${cfg.picketColor}" stroke="${cfg.picketStroke}" stroke-width="1"/>`;
          } else {
            pickets += `<rect x="${x}" y="86" width="23" height="${groundY - 88}" fill="${cfg.picketColor}" stroke="${cfg.picketStroke}" stroke-width="1"/>`;
          }
        }
      }

      const capMarkup = cfg.capRail
        ? `
          <rect x="90" y="72" width="510" height="10" rx="1.5" fill="#b3743b" stroke="#7c4d24" stroke-width="1.2"/>
          <rect x="94" y="82" width="502" height="11" fill="#d1965c" stroke="#8a5729" stroke-width="1"/>
        `
        : "";

      art = `
        <!-- Belled 30" Concrete Footings -->
        <path d="M 96 ${groundY + 6} L 126 ${groundY + 6} L 134 ${groundY + 74} L 88 ${groundY + 74} Z" fill="#c7c1b6"/>
        <path d="M 330 ${groundY + 6} L 360 ${groundY + 6} L 368 ${groundY + 74} L 322 ${groundY + 74} Z" fill="#c7c1b6"/>
        <path d="M 556 ${groundY + 6} L 586 ${groundY + 6} L 594 ${groundY + 74} L 548 ${groundY + 74} Z" fill="#c7c1b6"/>
        <!-- Concealed Galvanized Steel Posts -->
        <rect x="105" y="86" width="12" height="${groundY - 86 + 68}" fill="#5b6470"/>
        <rect x="339" y="86" width="12" height="${groundY - 86 + 68}" fill="#5b6470"/>
        <rect x="565" y="86" width="12" height="${groundY - 86 + 68}" fill="#5b6470"/>
        <!-- Wood Pickets & Optional Cap/Trim -->
        ${pickets}
        ${capMarkup}
        <!-- X-Ray Cutaway Showing Galvanized Steel Post + 3 Horizontal 2x4 Rails -->
        <rect x="356" y="102" width="194" height="132" rx="6" fill="rgba(21,25,30,0.9)" stroke="#ffffff" stroke-width="2"/>
        <rect x="364" y="116" width="178" height="10" fill="#d9a468"/>
        <rect x="364" y="162" width="178" height="10" fill="#d9a468"/>
        <rect x="364" y="208" width="178" height="10" fill="#d9a468"/>
        <rect x="446" y="104" width="14" height="128" fill="#9ea6b2"/>
        <text x="453" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">STEEL POST + 3 RAILS</text>
        <text x="453" y="196" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#6fd3a0">8 FT MAX POST SPACING</text>

        <!-- Header Badge & Depth Ruler -->
        <rect x="210" y="24" width="260" height="24" rx="4" fill="#15191e"/>
        <text x="340" y="40" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">${cfg.boardOnBoard ? "ZERO-GAP BOARD-ON-BOARD" : cfg.capRail ? "CAP & TRIM WESTERN RED CEDAR" : woodStyle === "pine" ? "PRESSURE-TREATED PINE + STEEL" : "6-FT DOG-EAR CEDAR + STEEL"}</text>

        <line x1="620" y1="${groundY}" x2="620" y2="${groundY + 72}" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="612" y1="${groundY}" x2="628" y2="${groundY}" stroke="#ffffff" stroke-width="1.5"/>
        <line x1="612" y1="${groundY + 72}" x2="628" y2="${groundY + 72}" stroke="#ffffff" stroke-width="1.5"/>
        <text x="634" y="${groundY + 40}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">30&quot;</text>
      `;
    }

    mountCadWithHotspots(woodSvgMount, {
      specId: woodPostMode === "compare" ? "CAD · BW-POST-COMPARE" : `CAD · BW-WOOD-${woodStyle.toUpperCase()}`,
      telemetry: woodPostMode === "compare" ? "STEEL 30\" BELLED VS. 4×4 WOOD ROT" : "8 FT MAX CENTERS · 3 RAILS · 30\" CONCRETE",
      svgInner: `
      <svg viewBox="0 0 680 340" role="img" aria-label="Wooden privacy fence construction cutaway with galvanized steel posts and 30-inch concrete footings">
        <rect x="0" y="0" width="680" height="${groundY}" fill="#f1f5f8"/>
        <rect x="0" y="${groundY}" width="680" height="${340 - groundY}" fill="#7c573c"/>
        <rect x="0" y="${groundY - 4}" width="680" height="8" fill="#3a6b48"/>
        ${art}
      </svg>
    `,
      hotspots:
        woodPostMode === "compare"
          ? [
              { code: "A", short: "Steel Core", x: 112, y: 175, title: "Galvanized Steel Core Post", detail: "Zero wood-to-soil contact eliminates ground-line rot and handles 60+ mph Northeast Arkansas spring gusts." },
              { code: "B", short: "Belled Base", x: 112, y: 295, title: "30-Inch Belled Concrete Footing", detail: "Flared bell bottom anchors beneath shifting clay so panels and gates never heave or sag." },
              { code: "C", short: "Rot Failure", x: 432, y: 236, title: "Wood 4×4 Soil-Line Failure", detail: "Water trapped between concrete and wood rots 4×4 posts right at grass level in 5–8 years." },
            ]
          : [
              { code: "A", short: "Picket Spec", x: 215, y: 120, title: cfg.title, detail: "Precision-spaced cedar or treated pine pickets fastened with ring-shank stainless/hot-dip nails that never streak." },
              { code: "B", short: "Steel + 3 Rails", x: 382, y: 167, title: "Concealed Steel Post & 3 Rails", detail: "Three full 2×4 horizontal rails bolted with steel brackets to galvanized posts prevent warping and wind rattle." },
              { code: "C", short: "30\" Concrete", x: 112, y: 288, title: "30-Inch Belled Footing", detail: "Deep poured concrete below the clay shift zone keeps every corner and gate post plumb for decades." },
            ],
    });

    woodPhotoInset.src = cfg.photo;
    woodPhotoInset.alt = cfg.title;
    woodPhotoLabel.textContent = cfg.photoLabel;
    woodSpecTitle.textContent = cfg.title;
    woodSpecDesc.textContent = cfg.desc;
    woodSpecList.innerHTML = cfg.kvs
      .map(([k, v]) => `<div class="spec-kv"><strong>${k}</strong><span>${v}</span></div>`)
      .join("");
    woodSpecNote.innerHTML = cfg.note;
  }

  document.querySelectorAll("[data-wood-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      woodStyle = btn.dataset.woodStyle;
      document.querySelectorAll("[data-wood-style]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.woodStyle === woodStyle)
      );
      renderWoodDemo();
    });
  });

  document.querySelectorAll("[data-wood-post]").forEach((btn) => {
    btn.addEventListener("click", () => {
      woodPostMode = btn.dataset.woodPost;
      document.querySelectorAll("[data-wood-post]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.woodPost === woodPostMode)
      );
      renderWoodDemo();
    });
  });

  if (woodDemoQuoteBtn) {
    woodDemoQuoteBtn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: "Wood Privacy Fence",
        job: "New Installation",
        note: `${WOOD_SPECS[woodStyle].title} (${woodPostMode === "steel" ? "Galvanized Steel Posts" : "Post Upgrade Quote"})`,
      });
    });
  }

  /* --- DEMO TAB 3: FARM & BARBED WIRE --- */
  const farmSvgMount = document.getElementById("svg-farm-demo");
  const farmPhotoInset = document.getElementById("farm-photo-inset");
  const farmPhotoLabel = document.getElementById("farm-photo-label");
  const farmSpecTitle = document.getElementById("farm-spec-title");
  const farmSpecDesc = document.getElementById("farm-spec-desc");
  const farmSpecList = document.getElementById("farm-spec-list");
  const farmSpecNote = document.getElementById("farm-spec-note");
  const farmCountBadge = document.getElementById("farm-count-badge");
  const farmDemoQuoteBtn = document.getElementById("farm-demo-quote-btn");

  let farmMode = "5strand"; // "5strand" | "4strand" | "woven" | "repair"
  let farmSpacing = 10; // 10 | 12

  const FARM_SPECS = {
    "5strand": {
      title: "5-Strand Cattle Barbed Wire + Welded Steel H-Brace",
      desc: "Our standard Northeast Arkansas cattle herd specification. Built to stay drum-tight through wet Delta clay winters and summer droughts.",
      heights: [10, 19, 28, 38, 48],
      woven: false,
      photo: "assets/hero-ranch-fence.jpg",
      photoLabel: "REAL BUILD: WELDED PIPE H-BRACE",
      kvs: [
        ["Wire Spec", "12.5-Ga Class-3 Galvanized (4-Pt Barbs)"],
        ["Corner / End Brace", "2-3/8\" Welded Oilfield Pipe H-Brace (36\" Deep)"],
        ["Line Posts", "6.5 ft Studded Steel T-Posts (1.33 lb/ft)"],
        ["Strand Elevations", "10\" · 19\" · 28\" · 38\" · 48\" above grade"],
      ],
      note: "<strong>What You Get:</strong> Straight sightlines, inline ratchet tensioners, diagonal brace wire on every corner, and cleared brush lines.",
    },
    "4strand": {
      title: "4-Strand Pasture & Acreage Boundary Barbed Wire",
      desc: "Dependable, cost-effective heavy-gauge perimeter wire for large tracts, timber borders, and rotational pasture divisions.",
      heights: [12, 22, 33, 44],
      woven: false,
      photo: "assets/hero-ranch-fence.jpg",
      photoLabel: "REAL BUILD: 4-STRAND BOUNDARY",
      kvs: [
        ["Wire Spec", "12.5-Ga Class-3 Galvanized Double-Strand"],
        ["Corner / End Brace", "2-3/8\" Welded Steel H-Brace + Tension Wire"],
        ["Line Posts", "6.5 ft Studded Steel T-Posts (1.33 lb/ft)"],
        ["Strand Elevations", "12\" · 22\" · 33\" · 44\" above grade"],
      ],
      note: "<strong>What You Get:</strong> Fast linear-foot turnaround using heavy crimp sleeves and zero weak hand-twisted splices.",
    },
    woven: {
      title: "39\" Woven Field Fence + Top Barbed Wire Strand",
      desc: "Engineered for goats, sheep, calves, horses, and homesteads requiring tight lower containment plus a top anti-lean strand.",
      heights: [46],
      woven: true,
      photo: "assets/hero-ranch-fence.jpg",
      photoLabel: "HOMESTEAD & SMALL LIVESTOCK SPEC",
      kvs: [
        ["Woven Mesh", "39\" Class-3 Galvanized Hinge-Joint / Fixed-Knot"],
        ["Top Wire", "12.5-Ga Barbed Wire @ 46\" (or Smooth Horse Wire)"],
        ["Corner Assembly", "Double-H Welded Pipe Brace for Heavy Pull"],
        ["Line Posts", "6.5 ft T-Posts + Heavy Galvanized Clips"],
      ],
      note: "<strong>What You Get:</strong> Tightly pulled bottom contour hugging the ground so calves, goats, and farm dogs cannot slip beneath.",
    },
    repair: {
      title: "Storm-Damage Corner Replacement & Wire Re-Stretch",
      desc: "Tree fell across your fence or a rotted wood corner gave out? We weld in a steel H-brace, pull the line back drum-tight, and save your good wire.",
      heights: [10, 19, 28, 38, 48],
      woven: false,
      photo: "assets/repair-before-fence.jpg",
      photoLabel: "PRIORITY LIVESTOCK REPAIR",
      kvs: [
        ["Emergency Dispatch", "Priority Same-Day / Next-Day for Active Herds"],
        ["Corner Upgrade", "Replace Rotted Timber w/ 2-3/8\" Steel H-Brace"],
        ["Tension Restoration", "Inline Ratchet Strainers + Heavy Crimp Sleeves"],
        ["Post & Clip Reset", "Replace Bent T-Posts & Clear Downed Limbs"],
      ],
      note: "<strong>What You Get:</strong> Honest repair-first pricing that restores full containment fast without paying for an unnecessary full-perimeter rebuild.",
    },
  };

  function renderFarmDemo() {
    if (!farmSvgMount) return;
    const cfg = FARM_SPECS[farmMode];
    const groundY = 258;
    const pxPerInch = 3.5;
    const postsX = farmSpacing === 10 ? [246, 348, 450, 552, 646] : [254, 382, 510, 638];
    const postsPer1k = Math.ceil(1000 / farmSpacing);
    if (farmCountBadge) {
      farmCountBadge.textContent = `~${postsPer1k} T-POSTS / 1,000 FT (${farmSpacing} FT CENTERS)`;
    }

    let strandsMarkup = "";
    if (cfg.woven) {
      const wovenTop = groundY - 39 * pxPerInch;
      [4, 8, 13, 18, 24, 31, 39].forEach((inch) => {
        const y = groundY - inch * pxPerInch;
        strandsMarkup += `<line x1="65" y1="${y}" x2="656" y2="${y}" stroke="#5f6773" stroke-width="1.6"/>`;
      });
      for (let x = 80; x <= 650; x += 22) {
        strandsMarkup += `<line x1="${x}" y1="${wovenTop}" x2="${x}" y2="${groundY - 4 * pxPerInch}" stroke="#7b8491" stroke-width="1" opacity="0.75"/>`;
      }
      const topY = groundY - 46 * pxPerInch;
      strandsMarkup += `<line x1="65" y1="${topY}" x2="656" y2="${topY}" stroke="#161a1f" stroke-width="2.4"/>`;
      for (let bx = 95; bx <= 640; bx += 45) {
        strandsMarkup += `<path d="M ${bx - 4} ${topY - 4} L ${bx + 4} ${topY + 4} M ${bx + 4} ${topY - 4} L ${bx - 4} ${topY + 4}" stroke="#9e3f16" stroke-width="1.5"/>`;
      }
      strandsMarkup += `
        <text x="18" y="${topY + 4}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#9e3f16">46&quot;</text>
        <text x="18" y="${wovenTop + 4}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1f4232">39&quot;</text>
      `;
    } else {
      cfg.heights.forEach((inch) => {
        const y = groundY - inch * pxPerInch;
        strandsMarkup += `<line x1="65" y1="${y}" x2="656" y2="${y}" stroke="#161a1f" stroke-width="2.2"/>`;
        for (let bx = 95; bx <= 640; bx += 52) {
          strandsMarkup += `<path d="M ${bx - 3.5} ${y - 3.5} L ${bx + 3.5} ${y + 3.5} M ${bx + 3.5} ${y - 3.5} L ${bx - 3.5} ${y + 3.5}" stroke="#9e3f16" stroke-width="1.4"/>`;
        }
        strandsMarkup += `<text x="18" y="${y + 4}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#161a1f">${inch}&quot;</text>`;
      });
    }

    const tPostsMarkup = postsX
      .map(
        (x) => `
      <rect x="${x - 3}" y="82" width="6" height="${groundY - 82 + 46}" fill="#1f4232"/>
      <rect x="${x - 3}" y="82" width="6" height="14" fill="#ffffff" stroke="#1f4232" stroke-width="1"/>
      <polygon points="${x - 8},${groundY + 24} ${x + 8},${groundY + 24} ${x + 8},${groundY + 42} ${x - 8},${groundY + 42}" fill="#142b21"/>
    `
      )
      .join("");

    const ratchetHighlight =
      farmMode === "repair"
        ? `
        <rect x="292" y="122" width="118" height="22" rx="4" fill="#9e3f16"/>
        <text x="351" y="137" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#ffffff">RATCHET RE-STRETCH</text>
        <circle cx="351" cy="159" r="7" fill="#a88142" stroke="#161a1f" stroke-width="1.6"/>
        <circle cx="351" cy="191" r="7" fill="#a88142" stroke="#161a1f" stroke-width="1.6"/>
      `
        : "";

    mountCadWithHotspots(farmSvgMount, {
      specId: `CAD · BW-AG-${farmMode.toUpperCase()}`,
      telemetry: `CLASS-3 12.5-GA · H-BRACE 36" DEEP · T-POSTS @ ${farmSpacing} FT`,
      svgInner: `
      <svg viewBox="0 0 680 340" role="img" aria-label="Farm barbed wire and welded H-brace elevation blueprint">
        <rect x="0" y="0" width="680" height="${groundY}" fill="#f4f6f2"/>
        <rect x="0" y="${groundY}" width="680" height="${340 - groundY}" fill="#7c573c"/>
        <rect x="0" y="${groundY - 4}" width="680" height="8" fill="#3a6b48"/>

        <!-- Welded Steel Pipe H-Brace Assembly -->
        <rect x="58" y="74" width="14" height="${groundY - 74 + 64}" rx="2" fill="#283039"/>
        <rect x="172" y="74" width="14" height="${groundY - 74 + 64}" rx="2" fill="#283039"/>
        <rect x="50" y="${groundY + 6}" width="30" height="62" rx="4" fill="#b7b2a8" opacity="0.78"/>
        <rect x="164" y="${groundY + 6}" width="30" height="62" rx="4" fill="#b7b2a8" opacity="0.78"/>
        <rect x="70" y="108" width="104" height="11" fill="#3a404a"/>
        <line x1="72" y1="242" x2="172" y2="114" stroke="#9e3f16" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="122" cy="178" r="6" fill="#9e3f16" stroke="#ffffff" stroke-width="1.5"/>

        ${tPostsMarkup}
        ${strandsMarkup}
        ${ratchetHighlight}

        <!-- Blueprint Callouts -->
        <rect x="52" y="22" width="146" height="24" rx="4" fill="#15191e"/>
        <text x="125" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">2-3/8&quot; STEEL H-BRACE</text>
        <line x1="125" y1="46" x2="125" y2="106" stroke="#15191e" stroke-width="1.2" stroke-dasharray="3 2"/>

        <line x1="${postsX[0]}" y1="54" x2="${postsX[1]}" y2="54" stroke="#1f4232" stroke-width="1.5"/>
        <rect x="${(postsX[0] + postsX[1]) / 2 - 42}" y="42" width="84" height="22" rx="4" fill="#1f4232"/>
        <text x="${(postsX[0] + postsX[1]) / 2}" y="57" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">${farmSpacing} FT SPAN</text>

        <text x="196" y="316" font-family="IBM Plex Mono, monospace" font-size="10" fill="#f4f2ec">H-BRACE FOOTING: 36&quot; CONCRETE</text>
        <text x="454" y="316" font-family="IBM Plex Mono, monospace" font-size="10" fill="#f4f2ec">T-POST PLATE: 20&quot; IN CLAY</text>
      </svg>
    `,
      hotspots: [
        { code: "A", short: "H-Brace", x: 122, y: 178, title: "Welded 2-3/8\" Steel Pipe H-Brace", detail: "Set 36\" deep in concrete with a tensioned diagonal brace wire so high-pull cattle stretches never pull corners over." },
        { code: "B", short: "Class-3 Wire", x: 400, y: 162, title: "Class-3 Galvanized 12.5-Ga Wire", detail: "2.5× zinc coating resists Delta humidity for 20+ years, paired with inline ratchet strainers for future tightening." },
        { code: "C", short: "T-Post Anchor", x: 552, y: 288, title: "1.33 lb/ft Studded Steel T-Post", detail: "Driven 20\" deep with full anchor spade engaged in clay and locked to wire with pre-formed galvanized clips." },
      ],
    });

    farmPhotoInset.src = cfg.photo;
    farmPhotoLabel.textContent = cfg.photoLabel;
    farmSpecTitle.textContent = cfg.title;
    farmSpecDesc.textContent = cfg.desc;
    farmSpecList.innerHTML = cfg.kvs
      .map(([k, v]) => `<div class="spec-kv"><strong>${k}</strong><span>${v}</span></div>`)
      .join("");
    farmSpecNote.innerHTML = cfg.note;
  }

  document.querySelectorAll("[data-farm-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmMode = btn.dataset.farmMode;
      document.querySelectorAll("[data-farm-mode]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.farmMode === farmMode)
      );
      renderFarmDemo();
    });
  });

  document.querySelectorAll("[data-farm-spacing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      farmSpacing = Number(btn.dataset.farmSpacing);
      document.querySelectorAll("[data-farm-spacing]").forEach((b) =>
        b.classList.toggle("is-active", Number(b.dataset.farmSpacing) === farmSpacing)
      );
      renderFarmDemo();
    });
  });

  if (farmDemoQuoteBtn) {
    farmDemoQuoteBtn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: "Farm & Barbed Wire",
        job: farmMode === "repair" ? "Repair" : "New Installation",
        note: `${FARM_SPECS[farmMode].title} (${farmSpacing} ft T-post spacing)`,
      });
    });
  }

  /* --- DEMO TAB 3: COMMERCIAL & RESIDENTIAL --- */
  const commSvgMount = document.getElementById("svg-comm-demo");
  const commPhotoInset = document.getElementById("comm-photo-inset");
  const commPhotoLabel = document.getElementById("comm-photo-label");
  const commSpecTitle = document.getElementById("comm-spec-title");
  const commSpecDesc = document.getElementById("comm-spec-desc");
  const commSpecList = document.getElementById("comm-spec-list");
  const commSpecNote = document.getElementById("comm-spec-note");
  const commDemoQuoteBtn = document.getElementById("comm-demo-quote-btn");

  let commMode = "security"; // "security" | "cedar" | "chainlink"
  let commFootingView = "pro"; // "pro" | "compare"

  const COMM_SPECS = {
    security: {
      title: "Commercial 7-Ft Security Chain-Link + 3-Strand Barb",
      desc: "Built for Jonesboro equipment yards, warehouses, and ag supply lots needing serious perimeter deterrence and smooth double drive gates.",
      photo: "assets/commercial-security-after.jpg",
      photoLabel: "REAL BUILD: 7-FT COMMERCIAL SECURITY",
      kvs: [
        ["Fence Height", "6 ft Heavy 9-Ga Mesh + 1 ft 45° Barb Arm"],
        ["Topping Wire", "3 Strands 12.5-Ga 4-Point Galvanized Barb"],
        ["Post & Rail", "Sch-40 2-7/8\" Terminal / 1-5/8\" Top & Mid Rail"],
        ["Concrete Footing", "36\" Deep Belled Concrete + Heavy Gate Hinges"],
      ],
      note: "<strong>What You Get:</strong> Fast impact/storm repair turnaround or turnkey perimeter builds that stay plumb and latch cleanly.",
    },
    cedar: {
      title: "Steel-Post Western Red Cedar Privacy Fence",
      desc: "Classic warm cedar curb appeal backed by straight galvanized steel posts so Arkansas rain and clay never rot posts off at dirt level.",
      photo: "assets/cedar-privacy-steel-post.jpg",
      photoLabel: "REAL BUILD: STEEL-POST CEDAR PRIVACY",
      kvs: [
        ["Pickets", "6 ft #1 Western Red Cedar (Dog-Ear or Cap & Trim)"],
        ["Structural Posts", "Galvanized Steel Round Posts @ 8 ft Max Centers"],
        ["Rails & Fasteners", "3 Horizontal 2×4 Rails + Galvanized Steel Brackets"],
        ["Concrete Footing", "30\" Deep Belled Concrete Below Frost/Clay Shift"],
      ],
      note: "<strong>What You Get:</strong> Zero snapped 4×4 wood posts in 5 years, level sightlines, and rigid steel-framed walk/drive gates.",
    },
    chainlink: {
      title: "Black Vinyl or Galvanized Residential Chain-Link",
      desc: "Clean, open-visibility backyard and property containment built with SS40 steel framework and drum-tight 9-gauge finish fabric.",
      photo: "assets/residential-commercial-fence.jpg",
      photoLabel: "REAL BUILD: BLACK VINYL CHAIN-LINK",
      kvs: [
        ["Fabric Spec", "9-Ga Finish Black Vinyl or Galvanized 2\" Mesh"],
        ["Post Spec", "2-3/8\" Terminal / 1-7/8\" Line (SS40 Steel)"],
        ["Concrete Footing", "30\" Deep × 10\" Belled Concrete Footing"],
        ["Hardware", "Steel Tension Bands, Rail Ends & Self-Latch Gate"],
      ],
      note: "<strong>What You Get:</strong> Zero sagging corners, clean turf edges over concrete footings, and gates that latch with one finger.",
    },
  };

  function renderCommDemo() {
    if (!commSvgMount) return;
    const cfg = COMM_SPECS[commMode];
    const groundY = 244;

    let fenceArt = "";
    if (commFootingView === "compare") {
      // Side-by-side Footing Comparison: Bared Wire 36" Belled Steel vs Typical Shallow 18" Wood/Light Post
      fenceArt = `
        <!-- Left: Bared Wire Pro Belled Footing -->
        <rect x="44" y="28" width="268" height="24" rx="4" fill="#1f4232"/>
        <text x="178" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">BARED WIRE: 30–36&quot; BELLED STEEL</text>
        <path d="M 92 ${groundY + 6} L 134 ${groundY + 6} L 148 ${groundY + 80} L 78 ${groundY + 80} Z" fill="#c7c1b6" stroke="#8f897e" stroke-width="1.5"/>
        <rect x="105" y="72" width="16" height="${groundY - 72 + 74}" rx="2" fill="#283039"/>
        <text x="142" y="132" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#1f4232">PLUMB &amp; ANCHORED</text>
        <text x="142" y="149" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Bell base resists clay heave</text>
        <text x="142" y="165" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Zero wood-to-soil rot</text>
        <text x="160" y="${groundY + 50}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">30–36&quot; BELLED</text>

        <!-- Divider -->
        <line x1="340" y1="22" x2="340" y2="332" stroke="#15191e" stroke-width="1.5" stroke-dasharray="5 4" opacity="0.35"/>

        <!-- Right: Shortcut Shallow Leaning Post -->
        <rect x="368" y="28" width="268" height="24" rx="4" fill="#9e3f16"/>
        <text x="502" y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">SHORTCUT: 16–18&quot; SHALLOW POST</text>
        <ellipse cx="428" cy="${groundY + 26}" rx="25" ry="21" fill="#a89e8e" stroke="#7d7466" stroke-width="1.5"/>
        <g transform="rotate(11 428 244)">
          <rect x="418" y="74" width="20" height="${groundY - 74 + 34}" fill="#8e623d" stroke="#5d3d22" stroke-width="1.5"/>
          <polygon points="418,${groundY - 2} 427,${groundY + 5} 418,${groundY + 12}" fill="#3c2614"/>
        </g>
        <text x="478" y="132" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#9e3f16">LEANS &amp; ROTS AT GRADE</text>
        <text x="478" y="149" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Gates drag in 1–2 winters</text>
        <text x="478" y="165" text-anchor="start" font-family="Plus Jakarta Sans, sans-serif" font-size="10.5" fill="#434952">Wood snaps at wet clay line</text>
        <text x="478" y="${groundY + 50}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">SHALLOW 16&quot; HEAVES UP</text>
      `;
    } else if (commMode === "cedar") {
      let pickets = "";
      for (let x = 112; x <= 558; x += 26) {
        pickets += `<rect x="${x}" y="84" width="24" height="${groundY - 84}" fill="#c48a4e" stroke="#996432" stroke-width="1"/>`;
      }
      fenceArt = `
        <path d="M 96 ${groundY + 6} L 126 ${groundY + 6} L 134 ${groundY + 76} L 88 ${groundY + 76} Z" fill="#c7c1b6"/>
        <path d="M 324 ${groundY + 6} L 354 ${groundY + 6} L 362 ${groundY + 76} L 316 ${groundY + 76} Z" fill="#c7c1b6"/>
        <path d="M 548 ${groundY + 6} L 578 ${groundY + 6} L 586 ${groundY + 76} L 540 ${groundY + 76} Z" fill="#c7c1b6"/>
        <rect x="105" y="88" width="12" height="${groundY - 88 + 70}" fill="#5b6470"/>
        <rect x="333" y="88" width="12" height="${groundY - 88 + 70}" fill="#5b6470"/>
        <rect x="557" y="88" width="12" height="${groundY - 88 + 70}" fill="#5b6470"/>
        ${pickets}
        <!-- X-Ray Cutaway Window -->
        <rect x="358" y="96" width="184" height="136" rx="6" fill="rgba(21,25,30,0.9)" stroke="#ffffff" stroke-width="2"/>
        <rect x="366" y="114" width="168" height="10" fill="#d9a468"/>
        <rect x="366" y="160" width="168" height="10" fill="#d9a468"/>
        <rect x="366" y="206" width="168" height="10" fill="#d9a468"/>
        <rect x="444" y="98" width="14" height="132" fill="#9ea6b2"/>
        <text x="450" y="150" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">STEEL POST + 3 RAILS</text>
        <text x="450" y="195" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#6fd3a0">ZERO GROUND-LINE ROT</text>
      `;
    } else {
      const isSec = commMode === "security";
      const meshColor = isSec ? "#6d7580" : "#1c2026";
      const postColor = isSec ? "#7c8591" : "#15191e";
      const topY = isSec ? 102 : 90;
      let meshLines = "";
      for (let x = 115; x <= 555; x += 18) {
        meshLines += `<line x1="${x}" y1="${topY}" x2="${Math.min(565, x + 54)}" y2="${groundY - 4}" stroke="${meshColor}" stroke-width="1.3" opacity="0.65"/>`;
        meshLines += `<line x1="${Math.min(565, x + 54)}" y1="${topY}" x2="${x}" y2="${groundY - 4}" stroke="${meshColor}" stroke-width="1.3" opacity="0.65"/>`;
      }
      const barbArms = isSec
        ? `
          <line x1="110" y1="${topY}" x2="88" y2="60" stroke="#434952" stroke-width="5" stroke-linecap="round"/>
          <line x1="338" y1="${topY}" x2="316" y2="60" stroke="#434952" stroke-width="5" stroke-linecap="round"/>
          <line x1="562" y1="${topY}" x2="540" y2="60" stroke="#434952" stroke-width="5" stroke-linecap="round"/>
          <line x1="88" y1="60" x2="540" y2="60" stroke="#9e3f16" stroke-width="2"/>
          <line x1="95" y1="74" x2="547" y2="74" stroke="#9e3f16" stroke-width="2"/>
          <line x1="102" y1="88" x2="554" y2="88" stroke="#9e3f16" stroke-width="2"/>
          <rect x="228" y="22" width="218" height="24" rx="4" fill="#9e3f16"/>
          <text x="337" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">45° ARM + 3-STRAND BARB WIRE</text>
        `
        : `
          <rect x="228" y="32" width="218" height="24" rx="4" fill="#15191e"/>
          <text x="337" y="48" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">9-GA VINYL CHAIN-LINK + SS40</text>
        `;
      fenceArt = `
        <path d="M 96 ${groundY + 6} L 126 ${groundY + 6} L 134 ${groundY + 76} L 88 ${groundY + 76} Z" fill="#c7c1b6"/>
        <path d="M 324 ${groundY + 6} L 354 ${groundY + 6} L 362 ${groundY + 76} L 316 ${groundY + 76} Z" fill="#c7c1b6"/>
        <path d="M 548 ${groundY + 6} L 578 ${groundY + 6} L 586 ${groundY + 76} L 540 ${groundY + 76} Z" fill="#c7c1b6"/>
        ${meshLines}
        <rect x="110" y="${topY}" width="454" height="7" fill="${postColor}"/>
        <line x1="110" y1="${groundY - 6}" x2="564" y2="${groundY - 6}" stroke="${postColor}" stroke-width="${isSec ? 4 : 2.5}"/>
        <rect x="103" y="${topY - 4}" width="14" height="${groundY - topY + 74}" rx="2" fill="${postColor}"/>
        <rect x="331" y="${topY - 4}" width="14" height="${groundY - topY + 74}" rx="2" fill="${postColor}"/>
        <rect x="555" y="${topY - 4}" width="14" height="${groundY - topY + 74}" rx="2" fill="${postColor}"/>
        ${barbArms}
      `;
    }

    mountCadWithHotspots(commSvgMount, {
      specId: commFootingView === "compare" ? "CAD · BW-FOOTING-COMPARE" : `CAD · BW-COMM-${commMode.toUpperCase()}`,
      telemetry: commMode === "security" ? "7-FT SECURITY · 36\" BELLED CONCRETE · SCH-40" : "SS40 STEEL POSTS · 30\" BELLED CONCRETE",
      svgInner: `
      <svg viewBox="0 0 680 340" role="img" aria-label="Commercial and residential fence footing engineering cutaway">
        <rect x="0" y="0" width="680" height="${groundY}" fill="#f1f5f8"/>
        <rect x="0" y="${groundY}" width="680" height="${340 - groundY}" fill="#7c573c"/>
        <rect x="0" y="${groundY - 4}" width="680" height="8" fill="#3a6b48"/>
        ${fenceArt}
        ${
          commFootingView === "pro"
            ? `
          <line x1="606" y1="${groundY}" x2="606" y2="${groundY + 74}" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="598" y1="${groundY}" x2="614" y2="${groundY}" stroke="#ffffff" stroke-width="1.5"/>
          <line x1="598" y1="${groundY + 74}" x2="614" y2="${groundY + 74}" stroke="#ffffff" stroke-width="1.5"/>
          <text x="620" y="${groundY + 41}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700" fill="#ffffff">${commMode === "security" ? "36&quot;" : "30&quot;"}</text>
        `
            : ""
        }
      </svg>
    `,
      hotspots:
        commFootingView === "compare"
          ? [
              { code: "A", short: "Belled Steel", x: 113, y: 285, title: "30–36\" Belled Concrete Footing", detail: "Flared bell shape locks steel posts beneath seasonal clay movement so heavy gates stay square." },
              { code: "B", short: "Shallow Blob", x: 428, y: 270, title: "Shortcut 16\" Shallow Pour", detail: "Heaves upward in wet Arkansas clay, causing leaning corners and scraping drive gates within 1–2 winters." },
            ]
          : [
              { code: "A", short: commMode === "security" ? "Barb Arm" : "Top Rail", x: 222, y: commMode === "security" ? 76 : 94, title: commMode === "security" ? "45° Arm + 3-Strand Barbed Wire" : "Heavy Top Tension Rail", detail: commMode === "security" ? "Heavy pressed-steel extension arms hold 3 tight Class-3 barbed strands for commercial yard security." : "SS40 continuous top rail keeps chain-link fabric or cedar panels straight across long spans." },
              { code: "B", short: "Framework", x: 338, y: 170, title: "SS40 / Sch-40 Galvanized Post", detail: "Commercial-wall galvanized steel posts sized for wind load and heavy double drive gates." },
              { code: "C", short: "Concrete", x: 111, y: 286, title: `${commMode === "security" ? "36\"" : "30\""} Belled Concrete Footing`, detail: "Poured deep with clean turf grade over the top—zero visible concrete mounds or post heave." },
            ],
    });

    commPhotoInset.src = cfg.photo;
    commPhotoInset.alt = cfg.title;
    commPhotoLabel.textContent = cfg.photoLabel;
    commSpecTitle.textContent = cfg.title;
    commSpecDesc.textContent = cfg.desc;
    commSpecList.innerHTML = cfg.kvs
      .map(([k, v]) => `<div class="spec-kv"><strong>${k}</strong><span>${v}</span></div>`)
      .join("");
    commSpecNote.innerHTML = cfg.note;
  }

  document.querySelectorAll("[data-comm-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      commMode = btn.dataset.commMode;
      document.querySelectorAll("[data-comm-mode]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.commMode === commMode)
      );
      renderCommDemo();
    });
  });

  document.querySelectorAll("[data-comm-footing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      commFootingView = btn.dataset.commFooting;
      document.querySelectorAll("[data-comm-footing]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.commFooting === commFootingView)
      );
      renderCommDemo();
    });
  });

  if (commDemoQuoteBtn) {
    commDemoQuoteBtn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: "Commercial / Chain-Link",
        job: "New Installation",
        note: COMM_SPECS[commMode].title,
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. 4-Tab Draggable Before / After Repair Comparison Slider
     ------------------------------------------------------------------------ */
  const BA_CASES = {
    farm: {
      beforeImg: "assets/repair-before-fence.jpg",
      beforeAlt: "Before repair: snapped leaning wooden corner post and sagging rusted barbed wire",
      afterImg: "assets/hero-ranch-fence.jpg",
      afterAlt: "After Bared Wire repair: welded steel pipe H-brace and tightly tensioned 5-strand Class-3 barbed wire",
      beforeLabel: "BEFORE: SNAPPED CORNER & SLACK WIRE",
      afterLabel: "AFTER: WELDED H-BRACE & RE-STRETCH",
      summary: "<strong>Scope Completed:</strong> Pulled rotted timber corner, welded 2-3/8&quot; steel pipe H-brace set 36&quot; deep in concrete, replaced bent T-posts, and re-stretched all 5 strands drum-tight.",
      category: "Farm & Barbed Wire",
      note: "Barbed wire corner H-brace replacement & wire re-stretch",
    },
    wood: {
      beforeImg: "assets/wood-privacy-damaged-before.jpg",
      beforeAlt: "Before repair: storm-damaged wooden privacy fence with rotted 4x4 wood posts snapped off at soil level and leaning panels",
      afterImg: "assets/wood-privacy-front-after.jpg",
      afterAlt: "After Bared Wire rebuild: laser-straight 6-foot Western Red Cedar cap-and-trim wooden privacy fence on galvanized steel posts with matching swing gate",
      beforeLabel: "BEFORE: SNAPPED 4×4 POSTS & BLOWN PANELS",
      afterLabel: "AFTER: STEEL-POST CEDAR PRIVACY & GATE",
      summary: "<strong>Scope Completed:</strong> Removed snapped rotted 4×4 wood posts, augered 30&quot; belled footings for galvanized steel posts, built #1 Western Red Cedar cap-and-trim panels with 3 horizontal rails, and hung a steel-framed swing gate.",
      category: "Wood Privacy Fence",
      note: "Storm-damaged wood privacy fence rebuild with galvanized steel posts",
    },
    dog: {
      beforeImg: "assets/dog-wire-broken-before.jpg",
      beforeAlt: "Before repair: corroded DIY 20-gauge underground dog wire with peeling electrical tape and plastic wire nut causing dead loop",
      afterImg: "assets/dog-wire-repair-closeup.jpg",
      afterAlt: "After Bared Wire repair: technician installing waterproof silicone gel-filled burial splice capsule on heavy 14-gauge copper wire over small turf flap",
      beforeLabel: "BEFORE: CORRODED DIY TAPE & DEAD LOOP",
      afterLabel: "AFTER: WATERPROOF GEL SPLICE CAPSULE",
      summary: "<strong>Scope Completed:</strong> Pinpointed buried break with RF locator, cut out corroded taped splice, crimped permanent silicone gel burial capsule, and verified loop ohms &amp; collar signal.",
      category: "Underground Dog Fence",
      note: "Underground dog wire break locate & waterproof gel splice repair",
    },
    comm: {
      beforeImg: "assets/damaged-chainlink-before.jpg",
      beforeAlt: "Before repair: vehicle-bent leaning commercial chain-link corner post, sagging mesh, drooped barbed arms, and scraping drive gate",
      afterImg: "assets/commercial-security-after.jpg",
      afterAlt: "After Bared Wire repair: plumb Schedule-40 galvanized commercial security chain-link with 3-strand barbed arms and aligned double drive gate",
      beforeLabel: "BEFORE: BENT POST & DRAGGING GATE",
      afterLabel: "AFTER: SCH-40 RESET & ALIGNED GATE",
      summary: "<strong>Scope Completed:</strong> Extracted bent terminal post, poured 36&quot; belled concrete footing, re-tensioned 9-ga diamond fabric, aligned 45° 3-strand barb arms, and rebuilt double drive gate.",
      category: "Commercial / Chain-Link",
      note: "Commercial chain-link corner reset, re-stretch & gate rebuild",
    },
  };

  let currentBaCase = "farm";
  const baRange = document.getElementById("ba-range-input");
  const baBeforeWrap = document.getElementById("ba-before-wrap");
  const baHandle = document.getElementById("ba-handle");
  const baSlider = document.getElementById("ba-slider");
  const baBeforeImg = document.getElementById("ba-before-img");
  const baAfterImg = document.getElementById("ba-after-img");
  const baLabelBefore = document.getElementById("ba-label-before");
  const baLabelAfter = document.getElementById("ba-label-after");
  const baCaseSummary = document.getElementById("ba-case-summary");
  const baQuoteBtn = document.getElementById("ba-quote-btn");

  function syncBaWidth() {
    if (!baSlider || !baBeforeImg) return;
    baBeforeImg.style.width = `${baSlider.clientWidth}px`;
  }

  const baSplitReadout = document.getElementById("ba-split-readout");

  function updateBaSlider(pct, smoothSnap) {
    if (!baBeforeWrap || !baHandle) return;
    const clamped = Math.max(5, Math.min(95, Math.round(Number(pct))));
    if (baSlider) {
      baSlider.classList.toggle("is-snapping", Boolean(smoothSnap));
      if (smoothSnap) {
        baSlider.classList.add("has-interacted");
        window.clearTimeout(baSlider._snapTimer);
        baSlider._snapTimer = window.setTimeout(() => baSlider.classList.remove("is-snapping"), 420);
      }
    }
    baBeforeWrap.style.width = `${clamped}%`;
    baHandle.style.left = `${clamped}%`;
    if (baRange) baRange.value = String(clamped);
    if (baSplitReadout) baSplitReadout.textContent = `SPLIT: ${clamped}%`;
    document.querySelectorAll("[data-ba-snap]").forEach((btn) => {
      const target = Number(btn.dataset.baSnap);
      btn.classList.toggle("is-active", Math.abs(clamped - target) <= 6);
    });
  }

  document.querySelectorAll("[data-ba-snap]").forEach((btn) => {
    btn.addEventListener("click", () => updateBaSlider(btn.dataset.baSnap, true));
  });

  function setBaCase(key) {
    const cfg = BA_CASES[key];
    if (!cfg) return;
    currentBaCase = key;
    document.querySelectorAll("[data-ba-case]").forEach((btn) => {
      const active = btn.dataset.baCase === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (baBeforeImg) {
      baBeforeImg.src = cfg.beforeImg;
      baBeforeImg.alt = cfg.beforeAlt;
    }
    if (baAfterImg) {
      baAfterImg.src = cfg.afterImg;
      baAfterImg.alt = cfg.afterAlt;
    }
    if (baLabelBefore) baLabelBefore.textContent = cfg.beforeLabel;
    if (baLabelAfter) baLabelAfter.textContent = cfg.afterLabel;
    if (baCaseSummary) baCaseSummary.innerHTML = cfg.summary;
    if (baRange) baRange.value = "50";
    syncBaWidth();
    updateBaSlider(50);
  }

  document.querySelectorAll("[data-ba-case]").forEach((btn) => {
    btn.addEventListener("click", () => setBaCase(btn.dataset.baCase));
  });

  if (baRange) {
    baRange.addEventListener("input", (e) => {
      if (baSlider) baSlider.classList.add("has-interacted");
      updateBaSlider(e.target.value, false);
    });
    window.addEventListener("resize", syncBaWidth);
    syncBaWidth();
    updateBaSlider(50, false);
  }

  if (baQuoteBtn) {
    baQuoteBtn.addEventListener("click", () => {
      const cfg = BA_CASES[currentBaCase];
      openQuoteFormWithPrefill({
        category: cfg.category,
        job: "Repair",
        note: cfg.note,
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Pro Materials Bench — Interactive Filter Tabs + 6 Clickable Callout Pins
     ------------------------------------------------------------------------ */
  const MATERIALS_META = {
    "1": {
      title: "01 · 14-Gauge Solid Copper Direct-Burial Wire",
      desc: "45-mil HMW polyethylene burial jacket over solid copper core—over 3× tougher than retail 20-gauge dog fence kits. Built to survive Arkansas shifting clay, tree roots, and yard work.",
    },
    "2": {
      title: "02 · Inline Ratchet Wire Tensioners",
      desc: "Heavy galvanized gear strainers installed inline so long pasture or commercial barb runs can be pulled tight on day one and re-tensioned years later without cutting wire.",
    },
    "3": {
      title: "03 · Class-3 Galvanized 12.5-Gauge Barbed Wire",
      desc: "2.5× heavier zinc coating than economy Class-1 farm wire. Holds up for 20+ years across humid Northeast Arkansas pastures and 7-ft commercial security arms.",
    },
    "4": {
      title: "04 · Heavy Pre-Formed T-Post Clips",
      desc: "Stiff spring-steel galvanized clips lock strands firmly onto 1.33 lb/ft studded T-posts so livestock leaning on the fence can't pop wire off the posts.",
    },
    "5": {
      title: "05 · Heavy-Duty Galvanized Steel Gate Hinges",
      desc: "Commercial bolt-through and strap hinges engineered to hold wide pasture, backyard, and commercial drive gates level without sagging into the dirt.",
    },
    "6": {
      title: "06 · Waterproof Silicone Gel-Filled Splice Capsules",
      desc: "Every underground dog wire break is crimped in solid copper and snapped into dielectric silicone gel—100% waterproof underground so corrosion never kills your boundary loop again.",
    },
  };

  const benchActiveTitle = document.getElementById("bench-active-title");
  const benchActiveDesc = document.getElementById("bench-active-desc");

  function highlightMaterial(id) {
    const meta = MATERIALS_META[id];
    if (!meta) return;
    document.querySelectorAll("[data-pin-id]").forEach((pin) => {
      pin.classList.toggle("is-active", pin.dataset.pinId === id);
    });
    document.querySelectorAll("[data-mat-id]").forEach((card) => {
      card.classList.toggle("is-highlighted", card.dataset.matId === id);
    });
    if (benchActiveTitle) benchActiveTitle.textContent = meta.title;
    if (benchActiveDesc) benchActiveDesc.textContent = meta.desc;
  }

  document.querySelectorAll("[data-pin-id]").forEach((pin) => {
    pin.addEventListener("click", () => {
      // Ensure card is visible if filtered
      const targetCard = document.querySelector(`[data-mat-id="${pin.dataset.pinId}"]`);
      if (targetCard && targetCard.classList.contains("is-hidden")) {
        filterMaterials("all");
      }
      highlightMaterial(pin.dataset.pinId);
    });
  });

  document.querySelectorAll("[data-mat-id]").forEach((card) => {
    card.addEventListener("click", () => highlightMaterial(card.dataset.matId));
  });

  function filterMaterials(cat) {
    document.querySelectorAll("[data-mat-filter]").forEach((btn) => {
      const active = btn.dataset.matFilter === cat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    let firstVisibleId = null;
    document.querySelectorAll("[data-mat-id]").forEach((card) => {
      const cats = (card.dataset.matCat || "").split(" ");
      const visible = cat === "all" || cats.includes(cat);
      card.classList.toggle("is-hidden", !visible);
      if (visible && !firstVisibleId) firstVisibleId = card.dataset.matId;
    });
    if (firstVisibleId) highlightMaterial(firstVisibleId);
  }

  document.querySelectorAll("[data-mat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => filterMaterials(btn.dataset.matFilter));
  });

  /* ------------------------------------------------------------------------
     7. Interactive Scope & Material Kit Builder
     ------------------------------------------------------------------------ */
  const estCategory = document.getElementById("est-category");
  const estJob = document.getElementById("est-job");
  const estSize = document.getElementById("est-size");
  const estSizeLabel = document.getElementById("est-size-label");
  const estSizeReadout = document.getElementById("est-size-readout");
  const estTimeline = document.getElementById("est-timeline");
  const estWarranty = document.getElementById("est-warranty");
  const estKitList = document.getElementById("est-kit-list");
  const estSendBtn = document.getElementById("est-send-quote");

  function updateEstimator() {
    if (!estCategory || !estJob || !estSize) return;
    const cat = estCategory.value;
    const job = estJob.value;
    const val = Number(estSize.value);

    let sizeText = "";
    let timeText = "";
    let warrantyText = "";
    let items = [];

    if (cat === "Underground Dog Fence") {
      if (job === "Repair") {
        estSizeLabel.textContent = "Estimated Yard Size / Loop Area";
        const acres = (val / 20).toFixed(2).replace(/\.00$/, "");
        sizeText = `~${acres} ${acres === "1" ? "Acre" : "Acres"}`;
        timeText = val <= 40 ? "45 – 90 Minutes" : "1.5 – 2.5 Hours";
        warrantyText = "1-Yr Waterproof Splice";
        items = [
          "RF pinpoint wire break locate (±2 in accuracy — zero yard trenching)",
          "Copper crimp + silicone gel-filled direct-burial splice capsule(s)",
          "Full loop resistance/ohm check & indoor transmitter surge verification",
          "Collar boundary field check along repaired line before leaving",
        ];
      } else {
        estSizeLabel.textContent = "Containment Area";
        const acres = Math.max(0.25, +(val / 20).toFixed(2));
        const estFt = Math.round(Math.sqrt(acres * 43560) * 4);
        sizeText = `${acres} ${acres === 1 ? "Acre" : "Acres"} (~${estFt.toLocaleString()} ft loop)`;
        timeText = acres <= 1.5 ? "Half Day (3–5 hrs)" : "1 Full Day";
        warrantyText = "3-Yr Install + 14-Ga Wire";
        items = [
          `~${Math.ceil(estFt / 500)} spool(s) of 14-Ga solid copper 45-mil direct-burial wire`,
          "Arkansas 811 locate + narrow 1/4\" closed turf slit at 4–6\" depth",
          "Surge-protected wall transmitter + twisted neutral lead-in + driveway seal",
          "White perimeter training flags + progressive beep/correction collar setup",
        ];
      }
    } else if (cat === "Wood Privacy Fence") {
      const feet = Math.round(val * 6); // 24..600 linear feet
      const posts = Math.max(2, Math.ceil(feet / 8) + 1);
      const pickets = Math.ceil(feet * 2.25); // ~5.5" cedar/pine pickets per foot
      estSizeLabel.textContent = job === "Repair" ? "Damaged Privacy Fence Length" : "New Privacy Fence Length";
      sizeText = `${feet.toLocaleString()} Linear Feet`;
      if (job === "Repair") {
        timeText = feet <= 80 ? "2 – 4 Hours" : "1 Full Day";
        warrantyText = "Steel-Post Upgrade Ready";
        items = [
          `Extract snapped/rotted 4×4 wood posts & swap up to ~${Math.max(2, Math.ceil(posts * 0.4))} galvanized steel posts in 30" concrete`,
          "Re-hang storm-blown panels & replace split or missing cedar/pine pickets",
          "Re-square sagging backyard walk or drive gates with heavy strap hinges",
          "Haul off old rotted posts, broken pickets, and nail-sweep lawn",
        ];
      } else {
        timeText = feet <= 180 ? "1–2 Days" : feet <= 350 ? "2–3 Days" : "3–4 Days";
        warrantyText = "3-Yr Build + Zero-Rot Posts";
        items = [
          `~${posts} galvanized steel posts @ 8 ft max centers set 30" deep in belled concrete`,
          `~${pickets.toLocaleString()} #1 Western Red Cedar or #2 Treated Pine pickets (dog-ear, cap & trim, or board-on-board)`,
          "3 horizontal 2×4 rails per bay + ring-shank hot-dip/stainless fasteners",
          "Steel-framed sag-free walk or drive gate + Arkansas 811 locate & full cleanup",
        ];
      }
    } else if (cat === "Farm & Barbed Wire") {
      const feet = Math.round(val * 25); // 100..2500 ft
      const tPosts = Math.ceil(feet / 10);
      estSizeLabel.textContent = job === "Repair" ? "Damaged Fence Run Length" : "New Fence Run Length";
      sizeText = `${feet.toLocaleString()} Linear Feet`;
      if (job === "Repair") {
        timeText = feet <= 500 ? "Half Day" : "1 Full Day";
        warrantyText = "Tight-Stretch Guarantee";
        items = [
          "Pull snapped timber corner & weld replacement 2-3/8\" steel pipe H-brace",
          "Re-stretch sagging strands using inline ratchet tensioners & crimp sleeves",
          `Replace damaged studded T-posts (~${Math.max(4, Math.ceil(tPosts * 0.25))} est.) & re-clip tight`,
          "Clear downed storm limbs and haul off rusted loose wire",
        ];
      } else {
        const rolls = Math.ceil((feet * 5) / 1320);
        timeText = feet <= 650 ? "1 Day" : feet <= 1500 ? "2 Days" : "3–4 Days";
        warrantyText = "Class-3 20-Yr Wire Rating";
        items = [
          `${rolls} roll(s) of 12.5-Ga Class-3 galvanized barbed wire (5-strand spec)`,
          `~${tPosts} heavy 6.5 ft studded steel T-posts (1.33 lb/ft) @ 10 ft centers`,
          "Welded 2-3/8\" oilfield pipe H-brace corners set 36\" deep in concrete",
          "Inline ratchet strainers + heavy cattle gate hang & latch alignment",
        ];
      }
    } else {
      const feet = Math.round(val * 10); // 40..1000 ft
      const linePosts = Math.ceil(feet / 8);
      estSizeLabel.textContent = job === "Repair" ? "Section / Gate Repair Scope" : "New Perimeter Length";
      sizeText = `${feet.toLocaleString()} Linear Feet`;
      if (job === "Repair") {
        timeText = feet <= 150 ? "2 – 4 Hours" : "1 Day";
        warrantyText = "Structural Reset Backing";
        items = [
          "Extract leaning/bent posts & re-pour 30–36\" belled concrete footings",
          "Re-tension chain-link fabric or replace wind-damaged cedar bays",
          "Rebuild sagging walk or drive gates with heavy commercial hinges",
          "Restring 3-strand barbed wire topping on commercial security arms",
        ];
      } else {
        timeText = feet <= 250 ? "1–2 Days" : "2–4 Days";
        warrantyText = "3-Yr Workmanship Backing";
        items = [
          `~${linePosts} galvanized SS40/Sch-40 steel posts set 30–36\" in concrete`,
          "7-ft commercial security chain-link, black vinyl mesh, or #1 cedar pickets",
          "Arkansas 811 locate + square-hung swing or drive gates",
          "Complete jobsite haul-off and clean finished turf around every post",
        ];
      }
    }

    estSizeReadout.textContent = sizeText;
    estTimeline.textContent = timeText;
    estWarranty.textContent = warrantyText;
    estKitList.innerHTML = items.map((i) => `<li>${i}</li>`).join("");
  }

  [estCategory, estJob, estSize].forEach((el) => {
    if (el) el.addEventListener("input", updateEstimator);
  });

  if (estSendBtn) {
    estSendBtn.addEventListener("click", () => {
      openQuoteFormWithPrefill({
        category: estCategory.value,
        job: estJob.value,
        note: `Scope Builder: ${estJob.value} — ${estCategory.value} (${estSizeReadout.textContent})`,
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. High-Tech Zoomable 45-Mile GIS Dispatch Radar (All 35 Towns Tappable)
     ------------------------------------------------------------------------ */
  const townChipsMount = document.getElementById("town-chips");
  const radiusSearchInput = document.getElementById("radius-search-input");
  const radiusMapMount = document.getElementById("svg-radius-map");
  const mapSubtitleTelemetry = document.getElementById("map-subtitle-telemetry");

  const hudTownName = document.getElementById("hud-town-name");
  const hudCountyMeta = document.getElementById("hud-county-meta");
  const hudStatusChip = document.getElementById("hud-status-chip");
  const hudDistance = document.getElementById("hud-distance");
  const hudCorridor = document.getElementById("hud-corridor");
  const hudTier = document.getElementById("hud-tier");
  const hudCoords = document.getElementById("hud-coords");
  const hudRadiusPct = document.getElementById("hud-radius-pct");
  const hudGaugeFill = document.getElementById("hud-gauge-fill");
  const radiusQuoteTownBtn = document.getElementById("radius-quote-town-btn");

  let selectedTownName = "Jonesboro";
  let activeRingFilter = "all"; // "all" | "15" | "30" | "45"
  let activeCountyFilter = "all";
  let mapZoomMiles = 45; // 45 (full) | 17 (0-15 mi core zoom)

  // Real NEA highway polyline corridors referencing town names
  const HWY_CORRIDORS = [
    { label: "I-555", towns: ["Jonesboro", "Bay", "Trumann", "Marked Tree", "Tyronza"], color: "#4e7a9e", width: 2.2 },
    { label: "US-63", towns: ["Jonesboro", "Bono", "Hoxie", "Walnut Ridge", "Imboden"], color: "#5b6d82", width: 1.8 },
    { label: "US-49", towns: ["Weiner", "Jonesboro", "Brookland", "Paragould", "Marmaduke", "Rector"], color: "#766954", width: 1.8 },
    { label: "AR-18", towns: ["Jonesboro", "Lake City", "Black Oak", "Monette", "Manila", "Blytheville"], color: "#4d6b5e", width: 1.8 },
    { label: "AR-1", towns: ["Jonesboro", "Harrisburg", "Wynne"], color: "#5c6776", width: 1.6 },
    { label: "US-67", towns: ["Newport", "Tuckerman", "Swifton", "Hoxie", "Pocahontas", "Corning"], color: "#4f5b6b", width: 1.4 },
  ];

  // Smart label offsets (angle/offset) for primary towns to prevent any text collision
  const LABEL_NUDGE = {
    Jonesboro: { dx: 0, dy: 19, anchor: "middle" },
    Bono: { dx: -10, dy: -6, anchor: "end" },
    Brookland: { dx: 10, dy: 12, anchor: "start" },
    Bay: { dx: 10, dy: 5, anchor: "start" },
    Cash: { dx: -10, dy: 12, anchor: "end" },
    Egypt: { dx: -10, dy: -6, anchor: "end" },
    "Lake City": { dx: -10, dy: -8, anchor: "end" },
    Trumann: { dx: 10, dy: 5, anchor: "start" },
    Paragould: { dx: -11, dy: -6, anchor: "end" },
    Harrisburg: { dx: 0, dy: 15, anchor: "middle" },
    "Walnut Ridge": { dx: -10, dy: -4, anchor: "end" },
    "Marked Tree": { dx: 10, dy: 5, anchor: "start" },
    Cardwell: { dx: 10, dy: 4, anchor: "start" },
    Manila: { dx: 0, dy: 15, anchor: "middle" },
    Pocahontas: { dx: -8, dy: -9, anchor: "middle" },
    Newport: { dx: 0, dy: 15, anchor: "middle" },
    Rector: { dx: 10, dy: -5, anchor: "start" },
    Corning: { dx: 0, dy: -10, anchor: "middle" },
    Osceola: { dx: -8, dy: 15, anchor: "middle" },
    Wynne: { dx: 0, dy: 15, anchor: "middle" },
    Blytheville: { dx: -6, dy: -10, anchor: "middle" },
  };

  function getTownByName(name) {
    return SERVICE_TOWNS.find((t) => t.name === name);
  }

  function renderRadiusMap(selectedName) {
    if (!radiusMapMount) return;
    const W = 520;
    const H = 440;
    const cx = 260;
    const cy = 220;
    const maxR = 186;
    const scale = maxR / mapZoomMiles;
    const proj = (t) => ({ x: cx + t.dxMi * scale, y: cy + t.dyMi * scale });

    const selTown = getTownByName(selectedName) || SERVICE_TOWNS[0];
    const selPt = proj(selTown);

    // Subtle concentric distance rings adapted to current zoom
    const rings = mapZoomMiles === 45 ? [15, 30, 45] : [5, 10, 15];
    const ringMarkup = rings
      .map((mi, i) => {
        const r = mi * scale;
        const isOuter = i === rings.length - 1;
        const stroke = isOuter ? "#34d399" : i === 0 ? "#e06d38" : "#566373";
        return `
          <circle cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${i === 0 ? "#e06d38" : "#34d399"}" fill-opacity="${i === 0 ? "0.06" : "0.03"}" stroke="${stroke}" stroke-width="${isOuter ? "1.6" : "1"}" stroke-dasharray="${isOuter ? "6 4" : "3 4"}" opacity="${isOuter ? "0.85" : "0.55"}"/>
          <text x="${(cx - r).toFixed(1)}" y="${cy + 14}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="700" fill="${stroke}" stroke="#0f141a" stroke-width="3" paint-order="stroke">${mi} MI</text>
        `;
      })
      .join("");

    // Real highway corridor vectors clipped inside radar viewport
    const hwyMarkup = HWY_CORRIDORS.map((cor) => {
      const pts = cor.towns
        .map((n) => getTownByName(n))
        .filter(Boolean)
        .map((t) => {
          const p = proj(t);
          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
        })
        .join(" ");
      return `<polyline points="${pts}" fill="none" stroke="${cor.color}" stroke-width="${cor.width}" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>`;
    }).join("");

    // Animated dispatch vector line from Jonesboro HQ to selected town
    const dispatchVector =
      selTown.miles > 0 && Math.hypot(selPt.x - cx, selPt.y - cy) <= maxR + 28
        ? `
        <line x1="${cx}" y1="${cy}" x2="${selPt.x.toFixed(1)}" y2="${selPt.y.toFixed(1)}" stroke="#e06d38" stroke-width="2.2" stroke-dasharray="7 7" class="bw-dispatch-vector"/>
        <rect x="${((cx + selPt.x) / 2 - 28).toFixed(1)}" y="${((cy + selPt.y) / 2 - 11).toFixed(1)}" width="56" height="18" rx="4" fill="#151b22" stroke="#e06d38" stroke-width="1"/>
        <text x="${((cx + selPt.x) / 2).toFixed(1)}" y="${((cy + selPt.y) / 2 + 2).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="700" fill="#f6f4ef">${selTown.miles} MI</text>
      `
        : "";

    // Plot ALL 35 towns in 45-mi mode, or the inner 0-16 mi core towns in Core Zoom so zero labels clip at radar edges
    const visibleTowns = SERVICE_TOWNS.filter((t) => {
      if (mapZoomMiles < 25) return t.miles <= 16.5;
      const p = proj(t);
      return p.x >= 22 && p.x <= W - 22 && p.y >= 22 && p.y <= H - 22;
    }).map((t) => ({ town: t, p: proj(t) }));

    // Compute nearest-neighbor distance so every town gets the largest possible hit radius with zero overlap
    visibleTowns.forEach((item, idx) => {
      let minDist = 40;
      for (let j = 0; j < visibleTowns.length; j++) {
        if (idx === j) continue;
        const d = Math.hypot(item.p.x - visibleTowns[j].p.x, item.p.y - visibleTowns[j].p.y);
        if (d < minDist) minDist = d;
      }
      item.hitR = Math.max(3.8, Math.min(15, minDist * 0.47));
    });

    const labelsMarkup = visibleTowns
      .map(({ town: t, p }) => {
        const isCenter = t.name === "Jonesboro";
        const isSel = selectedName && t.name.toLowerCase() === selectedName.toLowerCase();
        const matchesCounty = activeCountyFilter !== "all" && t.county === activeCountyFilter;
        const showLabel = mapZoomMiles < 25 || isCenter || isSel || matchesCounty || t.primary;
        if (!showLabel) return "";
        let nudge = LABEL_NUDGE[t.name] || { dx: p.x >= cx ? 9 : -9, dy: p.y >= cy ? 13 : -7, anchor: p.x >= cx ? "start" : "end" };
        // Keep zoomed core labels safely inside viewport edges
        if (mapZoomMiles < 25) {
          if (p.x < 120) nudge = { dx: 10, dy: nudge.dy, anchor: "start" };
          else if (p.x > W - 120) nudge = { dx: -10, dy: nudge.dy, anchor: "end" };
        }
        const labelText = mapZoomMiles < 25 && t.zips[0] ? `${t.name} (${t.zips[0]})` : t.name;
        return `<text x="${(p.x + nudge.dx).toFixed(1)}" y="${(p.y + nudge.dy).toFixed(1)}" text-anchor="${nudge.anchor}" font-family="Plus Jakarta Sans, sans-serif" font-size="${isCenter || isSel ? 11.2 : mapZoomMiles < 25 ? 10.2 : 9.4}" font-weight="${isCenter || isSel ? 800 : 600}" fill="${isCenter || isSel ? "#ffffff" : matchesCounty ? "#7ee2b8" : "#cbd5e1"}" stroke="#0f141a" stroke-width="3.2" paint-order="stroke">${labelText}</text>`;
      })
      .join("");

    const dotsMarkup = visibleTowns
      .map(({ town: t, p, hitR }) => {
        const isCenter = t.name === "Jonesboro";
        const isSel = selectedName && t.name.toLowerCase() === selectedName.toLowerCase();
        const matchesCounty = activeCountyFilter !== "all" && t.county === activeCountyFilter;
        const tierColor = isCenter || isSel ? "#e06d38" : t.miles <= 15 ? "#34d399" : t.miles <= 30 ? "#e4ba74" : "#7fa6c9";
        const dotR = isCenter ? 6.8 : isSel ? 6.2 : matchesCounty ? 5.2 : t.primary ? 4.4 : 3.4;

        return `
          <g class="map-town-node" data-map-town="${t.name}" role="button" tabindex="0" aria-label="Check service coverage for ${t.name}, ${t.state} (${t.miles} miles from Jonesboro)" style="cursor:pointer;">
            <title>${t.name}, ${t.state} (${t.miles} mi · ${t.hwy})</title>
            <circle class="town-hit" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${hitR.toFixed(1)}" fill="rgba(255,255,255,0.001)" pointer-events="all"/>
            ${isSel ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dotR + 5}" fill="none" stroke="#e06d38" stroke-width="2" class="bw-target-pulse" pointer-events="none"/>` : ""}
            ${isCenter ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="12" fill="#e06d38" opacity="0.22" pointer-events="none"/>` : ""}
            <circle class="town-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${dotR}" fill="${tierColor}" stroke="#0f141a" stroke-width="1.6" pointer-events="none"/>
          </g>
        `;
      })
      .join("");

    if (mapSubtitleTelemetry) {
      mapSubtitleTelemetry.textContent =
        mapZoomMiles === 45
          ? `35 TAPPABLE TOWNS · TRUE-BEARING GPS · HQ 35.8423°N, 90.7043°W`
          : `CORE ZOOM (0–15 MI) · ${visibleTowns.length} INNER TOWNS EXPANDED · HQ 72404`;
    }

    radiusMapMount.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Interactive 45-mile GIS dispatch coverage radar centered on Jonesboro, Arkansas">
        <defs>
          <radialGradient id="gisBg" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stop-color="#1a2430"/>
            <stop offset="100%" stop-color="#0f141a"/>
          </radialGradient>
          <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#34d399" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
          </linearGradient>
          <clipPath id="gisClip">
            <rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="8"/>
          </clipPath>
        </defs>

        <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="url(#gisBg)" pointer-events="none"/>

        <g clip-path="url(#gisClip)">
          <g pointer-events="none">
            <!-- Subtle Rotating Radar Sweep Wedge -->
            <g class="bw-radar-sweep">
              <path d="M ${cx} ${cy} L ${cx} ${cy - maxR} A ${maxR} ${maxR} 0 0 1 ${(cx + maxR * 0.72).toFixed(1)} ${(cy - maxR * 0.69).toFixed(1)} Z" fill="url(#radarSweepGrad)"/>
            </g>

            <!-- Subtle compass & 45-degree sector bearings -->
            <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="#273240" stroke-width="1" stroke-dasharray="3 4"/>
            <line x1="16" y1="${cy}" x2="${W - 16}" y2="${cy}" stroke="#273240" stroke-width="1" stroke-dasharray="3 4"/>
            <line x1="${cx - 165}" y1="${cy - 165}" x2="${cx + 165}" y2="${cy + 165}" stroke="#1f2935" stroke-width="1"/>
            <line x1="${cx + 165}" y1="${cy - 165}" x2="${cx - 165}" y2="${cy + 165}" stroke="#1f2935" stroke-width="1"/>

            <!-- Real Highway Corridors -->
            ${hwyMarkup}

            <!-- Distance Rings -->
            ${ringMarkup}

            <!-- Active Dispatch Route Vector -->
            ${dispatchVector}

            <!-- Town Labels (non-blocking layer) -->
            ${labelsMarkup}
          </g>

          <!-- All Tappable Town Nodes (non-overlapping hit targets) -->
          ${dotsMarkup}
        </g>

        <!-- Compass Rose & Instrument Corners -->
        <text x="${cx}" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8b98a6" pointer-events="none">N</text>
        <text x="${cx}" y="${H - 10}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8b98a6" pointer-events="none">S</text>
        <text x="16" y="${cy + 3}" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8b98a6" pointer-events="none">W</text>
        <text x="${W - 22}" y="${cy + 3}" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="700" fill="#8b98a6" pointer-events="none">E</text>
        <text x="18" y="${H - 12}" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#6d7c8d" pointer-events="none">I-555 · US-63 · US-49 · AR-18</text>
        <text x="${W - 18}" y="${H - 12}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#e4ba74" pointer-events="none">BARED WIRE GIS · 72404</text>
      </svg>
    `;

    radiusMapMount.querySelectorAll("[data-map-town]").forEach((node) => {
      node.addEventListener("click", () => selectServiceTown(node.dataset.mapTown, false));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectServiceTown(node.dataset.mapTown, false);
        }
      });
    });
  }

  function renderTownChips(filterText, selectedName) {
    if (!townChipsMount) return;
    const q = (filterText || "").trim().toLowerCase();
    let list = SERVICE_TOWNS.filter((t) => {
      const ringOk =
        activeRingFilter === "15"
          ? t.miles <= 15.0
          : activeRingFilter === "30"
          ? t.miles > 15.0 && t.miles <= 30.0
          : activeRingFilter === "45"
          ? t.miles > 30.0
          : true;
      const countyOk = activeCountyFilter === "all" || t.county === activeCountyFilter;
      return ringOk && countyOk;
    });

    if (q) {
      list = SERVICE_TOWNS.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.county.toLowerCase().includes(q) ||
          t.hwy.toLowerCase().includes(q) ||
          t.zips.some((z) => z.includes(q))
      );
    }

    if (list.length === 0) {
      townChipsMount.innerHTML = `<span style="font-size:0.84rem;color:var(--ink-muted);">No listed town matched "${filterText}". Call ${BARED_WIRE_CONFIG.phoneDisplay} — we often travel beyond 45 miles for larger farm or commercial runs.</span>`;
      return;
    }

    townChipsMount.innerHTML = list
      .map(
        (t) => `
      <button type="button" class="town-chip ${selectedName === t.name ? "is-highlighted" : ""}" data-town-chip="${t.name}">
        <span>${t.name}, ${t.state}</span>
        <small>${t.miles === 0 ? "HQ" : t.miles + " mi"}</small>
      </button>
    `
      )
      .join("");

    townChipsMount.querySelectorAll("[data-town-chip]").forEach((btn) => {
      btn.addEventListener("click", () => selectServiceTown(btn.dataset.townChip, false));
    });
  }

  function updateDispatchHud(town) {
    if (!hudTownName) return;
    hudTownName.classList.remove("hud-pop");
    void hudTownName.offsetWidth;
    hudTownName.classList.add("hud-pop");
    if (!town) {
      hudTownName.textContent = "Custom Mileage Check";
      if (hudCountyMeta) hudCountyMeta.textContent = "Outside our 35-town quick index — call to verify travel";
      if (hudStatusChip) hudStatusChip.textContent = "CALL TO VERIFY";
      if (hudDistance) hudDistance.textContent = "45+ mi";
      if (hudCorridor) hudCorridor.textContent = "NEA / Bootheel";
      if (hudTier) hudTier.textContent = "Custom Schedule";
      if (hudCoords) hudCoords.textContent = "HQ 35.8423° N, 90.7043° W";
      if (hudRadiusPct) hudRadiusPct.textContent = "CALL (870) 919-3635";
      if (hudGaugeFill) hudGaugeFill.style.width = "100%";
      if (radiusQuoteTownBtn) radiusQuoteTownBtn.textContent = "Request Mileage Check →";
      return;
    }

    hudTownName.textContent = `${town.name}, ${town.state}`;
    if (hudCountyMeta) {
      hudCountyMeta.textContent = `${town.county} County · ZIP ${town.zips.join(", ")}`;
    }
    if (hudStatusChip) {
      hudStatusChip.textContent = town.miles === 0 ? "★ JONESBORO HQ" : "✓ IN 45-MI ZONE";
    }
    if (hudDistance) {
      hudDistance.textContent = `${town.miles.toFixed(1)} mi · ~${town.driveMin} min`;
    }
    if (hudCorridor) {
      hudCorridor.textContent = town.hwy;
    }
    if (hudTier) {
      hudTier.textContent = town.tier;
    }
    if (hudCoords) {
      hudCoords.textContent = `GPS ${town.lat.toFixed(4)}° N, ${Math.abs(town.lon).toFixed(4)}° W`;
    }
    if (hudRadiusPct) {
      hudRadiusPct.textContent = `${town.miles.toFixed(1)} / 45.0 MI RADIUS`;
    }
    if (hudGaugeFill) {
      const pct = Math.max(4, Math.min(100, Math.round((town.miles / 45) * 100)));
      hudGaugeFill.style.width = `${pct}%`;
    }
    if (radiusQuoteTownBtn) {
      radiusQuoteTownBtn.textContent = `Schedule ${town.name} Site Walk →`;
    }
  }

  if (radiusQuoteTownBtn) {
    radiusQuoteTownBtn.addEventListener("click", () => {
      const t = getTownByName(selectedTownName) || SERVICE_TOWNS[0];
      openQuoteFormWithPrefill({
        location: `${t.name}, ${t.state}`,
        focusField: "name",
      });
    });
  }

  function selectServiceTown(townName, scrollToArea) {
    const t = getTownByName(townName);
    if (!t) return;
    selectedTownName = t.name;
    // If currently zoomed into 0-15 mi core and user picks an outer town, smoothly zoom out to Full 45 Mi so it's visible!
    if (mapZoomMiles < 25 && t.miles > 16.5) {
      setMapZoom(45, false);
    }
    updateDispatchHud(t);
    if (locInput) {
      locInput.value = `${t.name}, ${t.state}`;
      updateLocationHint(locInput.value);
    }
    renderRadiusMap(t.name);
    renderTownChips(radiusSearchInput ? radiusSearchInput.value : "", t.name);
    if (scrollToArea) {
      const area = document.getElementById("service-area");
      if (area) area.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function setMapZoom(miles, rerender) {
    mapZoomMiles = miles === 15 ? 17 : 45;
    document.querySelectorAll("[data-map-zoom]").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.mapZoom) === miles);
    });
    if (rerender) renderRadiusMap(selectedTownName);
  }

  document.querySelectorAll("[data-map-zoom]").forEach((btn) => {
    btn.addEventListener("click", () => setMapZoom(Number(btn.dataset.mapZoom), true));
  });

  document.querySelectorAll("[data-ring-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRingFilter = btn.dataset.ringFilter;
      document.querySelectorAll("[data-ring-filter]").forEach((b) => {
        const active = b.dataset.ringFilter === activeRingFilter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (activeRingFilter === "15") setMapZoom(15, true);
      else setMapZoom(45, true);
      if (radiusSearchInput) radiusSearchInput.value = "";
      renderTownChips("", selectedTownName);
    });
  });

  document.querySelectorAll("[data-county-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCountyFilter = btn.dataset.countyFilter;
      document.querySelectorAll("[data-county-filter]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.countyFilter === activeCountyFilter);
      });
      if (activeCountyFilter !== "all") {
        activeRingFilter = "all";
        document.querySelectorAll("[data-ring-filter]").forEach((b) =>
          b.classList.toggle("is-active", b.dataset.ringFilter === "all")
        );
        const firstInCounty = SERVICE_TOWNS.find((t) => t.county === activeCountyFilter);
        if (firstInCounty) {
          selectedTownName = firstInCounty.name;
          updateDispatchHud(firstInCounty);
          if (firstInCounty.miles > 16.5 && mapZoomMiles < 25) setMapZoom(45, false);
        }
      }
      renderRadiusMap(selectedTownName);
      renderTownChips(radiusSearchInput ? radiusSearchInput.value : "", selectedTownName);
    });
  });

  document.querySelectorAll("[data-jump-town]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      activeRingFilter = "all";
      activeCountyFilter = "all";
      document.querySelectorAll("[data-ring-filter]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.ringFilter === "all")
      );
      document.querySelectorAll("[data-county-filter]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.countyFilter === "all")
      );
      selectServiceTown(el.dataset.jumpTown, true);
    });
  });

  if (radiusSearchInput) {
    radiusSearchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      const match = findTown(val);
      renderTownChips(val, match ? match.name : "");
      if (match) {
        selectedTownName = match.name;
        if (mapZoomMiles < 25 && match.miles > 16.5) setMapZoom(45, false);
        updateDispatchHud(match);
        renderRadiusMap(match.name);
      } else if (val.trim().length >= 3) {
        updateDispatchHud(null);
        renderRadiusMap("");
      } else if (!val.trim()) {
        const j = SERVICE_TOWNS[0];
        selectedTownName = j.name;
        updateDispatchHud(j);
        renderRadiusMap(j.name);
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. FAQ Accordion & Purposeful Scroll-Reveal Choreography
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  function initScrollReveal() {
    const targets = document.querySelectorAll(
      ".section-head, .service-card, .demo-shell, .ba-section, .materials-layout, .process-step, .estimator-card, .map-card, .radius-search-box"
    );
    if (!targets.length) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    targets.forEach((el) => {
      el.classList.add("bw-reveal");
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      const idx = siblings.indexOf(el);
      if (el.classList.contains("service-card") || el.classList.contains("process-step")) {
        el.style.setProperty("--reveal-delay", `${Math.min(idx, 3) * 65}ms`);
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      }
    });

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) obs.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Initial Hydration
     ------------------------------------------------------------------------ */
  setHeroTab("dog");
  renderDogDemo();
  renderWoodDemo();
  renderFarmDemo();
  renderCommDemo();
  setBaCase("farm");
  highlightMaterial("1");
  updateEstimator();
  updateDispatchHud(SERVICE_TOWNS[0]);
  renderRadiusMap("Jonesboro");
  renderTownChips("", "Jonesboro");
  initScrollReveal();
})();
