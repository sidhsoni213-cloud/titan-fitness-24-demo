(function () {
  const cfg = window.GYM_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);
  const locale = cfg.locale || {};
  const numLocale = locale.numberFormat || "en-US";
  const isImperial = locale.units === "imperial";
  const ctaMode = locale.ctaMode || "whatsapp";

  const cleanWa = String(cfg.contact.whatsappNumber || "").replace(/\D/g, "");
  const cleanSms = String(cfg.contact.smsNumber || "").replace(/\D/g, "");
  const cleanTel = String(cfg.contact.phoneTel || "").trim();
  const hasDirect = ctaMode === "sms" ? cleanSms.length >= 10 : cleanWa.length >= 8;

  const directLink = (text) => {
    if (ctaMode === "sms" && cleanSms.length >= 10) {
      return `sms:${cleanSms}?body=${encodeURIComponent(text)}`;
    }
    if (cleanWa.length >= 8) {
      return `https://wa.me/${cleanWa}?text=${encodeURIComponent(text)}`;
    }
    return "#trial";
  };

  let toastTimer = null;
  function showDemoNotice(message) {
    let toast = $("demo-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "demo-toast";
      toast.className = "demo-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4400);
  }

  function bindDirectAction(el, textProvider, demoMessage) {
    if (!el) return;
    if (hasDirect) {
      el.href = directLink(textProvider());
      if (ctaMode !== "sms") {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    } else {
      el.href = "#trial";
      el.removeAttribute("target");
      el.removeAttribute("rel");
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showDemoNotice(demoMessage);
      });
    }
  }

  const demoMsgGeneric =
    ctaMode === "sms"
      ? `Demo preview: connects directly to ${cfg.brand.name}'s front desk texting/booking once approved.`
      : "Demo preview: this button opens the gym's WhatsApp once their real number is added to config.js.";

  // Title
  document.title = `${cfg.brand.name} — ${cfg.brand.tagline} | ${cfg.brand.city}`;

  const setText = (id, value) => {
    const el = $(id);
    if (el) el.textContent = value;
  };

  // Header & hero
  setText("brand-name", cfg.brand.name);
  setText("footer-brand", cfg.brand.name);
  setText("hero-location", cfg.brand.city);
  setText("hero-headline", cfg.brand.heroHeadline);
  setText("hero-subheadline", cfg.brand.heroSubheadline);
  setText("hero-cta-primary", cfg.brand.primaryCta);
  setText("hero-cta-secondary", cfg.brand.secondaryCta);
  setText("hero-hours", cfg.contact.hoursWeekday);
  setText("hero-phone", cfg.contact.phoneDisplay);
  setText("footer-note", cfg.footerNote);

  // Contact details
  setText("contact-address", cfg.contact.address);
  setText("contact-hours-week", cfg.contact.hoursWeekday);
  setText("contact-hours-sun", cfg.contact.hoursWeekend);
  setText("contact-phone", cfg.contact.phoneDisplay);
  setText("contact-instagram", cfg.contact.instagram);
  setText("annual-discount-note", cfg.pricing.annualDiscountNote);

  const phoneEl = $("contact-phone-link");
  if (phoneEl) {
    if (cleanTel) {
      phoneEl.href = `tel:${cleanTel}`;
    } else {
      phoneEl.href = "#trial";
      phoneEl.addEventListener("click", (e) => {
        e.preventDefault();
        showDemoNotice("Demo preview: phone tap-to-call activates once the gym's live number is wired in.");
      });
    }
  }

  const mapEl = $("contact-map-link");
  if (mapEl) {
    mapEl.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cfg.contact.mapQuery)}`;
  }

  const floatBtn = $("wa-float-btn");
  bindDirectAction(
    floatBtn,
    () => `Hi ${cfg.brand.name}! I'd like to ask about memberships and arrange a visit.`,
    demoMsgGeneric
  );

  // Stats
  const statsContainer = $("stats-grid");
  if (statsContainer) {
    statsContainer.innerHTML = cfg.stats
      .map(
        (s) => `
        <div class="stat-item">
          <div class="stat-value">${s.value}</div>
          <div class="stat-label">${s.label}</div>
        </div>`
      )
      .join("");
  }

  // Zones
  const zonesContainer = $("zones-stack");
  if (zonesContainer) {
    zonesContainer.innerHTML = cfg.zones
      .map(
        (z, i) => `
        <article class="zone-row ${i % 2 === 1 ? "reverse" : ""}">
          <div class="zone-media">
            <img src="${z.image}" alt="${z.imageAlt}" loading="lazy" />
          </div>
          <div class="zone-copy">
            <p class="eyebrow">${z.eyebrow}</p>
            <h3>${z.title}</h3>
            <p>${z.description}</p>
            <ul class="zone-list">
              ${z.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");
  }

  // Schedule / Equipment filters
  const categories = ["All", ...Array.from(new Set(cfg.schedule.map((c) => c.category)))];
  let activeCategory = "All";

  function renderFilters() {
    const strip = $("schedule-filters");
    if (!strip) return;
    strip.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`
      )
      .join("");
    strip.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderSchedule();
      });
    });
  }

  function renderSchedule() {
    const rows = cfg.schedule.filter(
      (c) => activeCategory === "All" || c.category === activeCategory
    );
    const wrap = $("schedule-body");
    if (!wrap) return;
    wrap.innerHTML = rows
      .map(
        (c) => `
        <div class="schedule-row">
          <div>${c.day}</div>
          <div><strong>${c.time}</strong></div>
          <div class="schedule-name">${c.name}</div>
          <div>${c.coach}</div>
          <div><span class="schedule-cat">${c.category}</span></div>
          <div class="schedule-spots">${c.spots}</div>
        </div>`
      )
      .join("");
  }

  renderFilters();
  renderSchedule();

  // Pricing with toggle (supports numeric prices and text labels like "Ask Club")
  let billingMode = "monthly";
  const formatPrice = (val) => {
    if (typeof val === "string") return val;
    const n = Number(val);
    if (!Number.isFinite(n)) return String(val);
    return `${cfg.pricing.currency}${n.toLocaleString(numLocale, {
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
      maximumFractionDigits: 2,
    })}`;
  };

  function renderPricing() {
    const grid = $("pricing-grid");
    if (!grid) return;
    grid.innerHTML = cfg.pricing.plans
      .map((plan) => {
        const price = billingMode === "monthly" ? plan.monthly : plan.annualMonthly;
        const period =
          billingMode === "monthly"
            ? plan.periodLabel || "/ month"
            : plan.annualPeriodLabel || "/ mo (annual rate)";
        const isFeatured = Boolean(plan.badge);
        return `
          <div class="plan-card ${isFeatured ? "featured" : ""}">
            <div class="plan-top">
              <div class="plan-badge-row">
                <h3 class="plan-name">${plan.name}</h3>
                ${plan.badge ? `<span class="plan-tag">${plan.badge}</span>` : ""}
              </div>
              <p class="plan-desc">${plan.description}</p>
              <div class="plan-price-row">
                <span class="plan-price">${formatPrice(price)}</span>
                <span class="plan-period">${period}</span>
              </div>
              <ul class="plan-features">
                ${plan.features
                  .map((f) => `<li><span class="plan-check">✓</span><span>${f}</span></li>`)
                  .join("")}
              </ul>
            </div>
            <button type="button" class="btn ${isFeatured ? "btn-primary" : "btn-outline-dark"} btn-block plan-select-btn" data-plan="${plan.name}">
              ${plan.cta}
            </button>
          </div>`;
      })
      .join("");

    grid.querySelectorAll(".plan-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const planSelect = $("trial-plan");
        if (planSelect) planSelect.value = btn.dataset.plan;
        const section = $("trial");
        if (section) section.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  const btnMonthly = $("bill-monthly");
  const btnAnnual = $("bill-annual");
  if (btnMonthly && btnAnnual) {
    btnMonthly.addEventListener("click", () => {
      billingMode = "monthly";
      btnMonthly.classList.add("active");
      btnAnnual.classList.remove("active");
      renderPricing();
    });
    btnAnnual.addEventListener("click", () => {
      billingMode = "annual";
      btnAnnual.classList.add("active");
      btnMonthly.classList.remove("active");
      renderPricing();
    });
  }
  renderPricing();

  // Coaches
  const coachesGrid = $("coaches-grid");
  if (coachesGrid) {
    coachesGrid.innerHTML = cfg.coaches
      .map(
        (c) => `
        <div class="coach-card">
          <div class="coach-avatar">${c.initials}</div>
          <h3>${c.name}</h3>
          <div class="coach-role">${c.role}</div>
          <p>${c.bio}</p>
        </div>`
      )
      .join("");
  }

  // Reviews
  const reviewsGrid = $("reviews-grid");
  if (reviewsGrid) {
    reviewsGrid.innerHTML = cfg.reviews
      .map(
        (r) => `
        <blockquote class="review-card">
          <div>
            <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <p class="review-quote">“${r.quote}”</p>
          </div>
          <footer>
            <div class="review-author">${r.author}</div>
            <div class="review-meta">${r.meta}</div>
          </footer>
        </blockquote>`
      )
      .join("");
  }

  // BMI & Goal Calculator (Imperial for US, Metric otherwise)
  const calcBtn = $("calc-btn");
  function updateCalculator() {
    const rawH = parseFloat($("calc-height")?.value || (isImperial ? 69 : 175));
    const rawW = parseFloat($("calc-weight")?.value || (isImperial ? 172 : 76));
    const goal = $("calc-goal")?.value || "Build Lean Muscle";
    if (!rawH || !rawW || rawH <= 0) return;

    const bmi = isImperial ? (703 * rawW) / (rawH * rawH) : rawW / Math.pow(rawH / 100, 2);
    let label = "Balanced Range";
    let rec = "Combine 3 strength sessions and 2 conditioning days per week.";
    if (bmi < 18.5) {
      label = "Underweight Range";
      rec = "Focus on progressive strength training + a slight daily calorie surplus.";
    } else if (bmi >= 25 && bmi < 30) {
      label = "Recomp / Fat Loss Focus";
      rec = "Pair 3–4 strength sessions per week with turf conditioning and solid protein intake.";
    } else if (bmi >= 30) {
      label = "Guided Fat Loss Focus";
      rec = "Start with joint-friendly strength foundations and coach check-ins twice weekly.";
    }

    setText("calc-bmi-val", bmi.toFixed(1));
    setText("calc-bmi-tag", label);
    setText("calc-rec-text", `Goal: ${goal}. ${rec}`);
    const calcAction = $("calc-wa-link");
    if (calcAction && hasDirect) {
      calcAction.href = directLink(
        `Hi ${cfg.brand.name}! I checked my starting estimate (BMI ${bmi.toFixed(1)}, goal: ${goal}) and want to schedule a free intro & tour.`
      );
    }
  }
  const calcActionInit = $("calc-wa-link");
  if (calcActionInit && !hasDirect) {
    calcActionInit.href = "#trial";
    calcActionInit.removeAttribute("target");
    calcActionInit.removeAttribute("rel");
    calcActionInit.addEventListener("click", (e) => {
      e.preventDefault();
      showDemoNotice(demoMsgGeneric);
    });
  }
  if (calcBtn) {
    calcBtn.addEventListener("click", updateCalculator);
    updateCalculator();
  }

  // Trial Booking Form -> Instant SMS / WhatsApp Handoff (Zero Backend Needed)
  const form = $("trial-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("trial-name").value.trim();
      const phone = $("trial-phone").value.trim();
      const goal = $("trial-goal").value;
      const plan = $("trial-plan").value;
      const slot = $("trial-slot").value;

      const msg =
        `Hi ${cfg.brand.name}! I'd like to schedule a free 1-hour consultation & tour.\n\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Preferred Club: ${goal}\n` +
        `Interested in: ${plan}\n` +
        `Preferred visit: ${slot}`;

      const status = $("form-status");
      if (!hasDirect) {
        if (status) {
          status.textContent =
            "Demo preview — connects to the front desk SMS/email/CRM once launched on your domain.";
        }
        showDemoNotice(
          "Demo preview: form works! On the live site, leads go straight to your front desk."
        );
        return;
      }
      if (status) {
        status.textContent =
          ctaMode === "sms"
            ? "Opening Messages with your guest pass details..."
            : "Opening WhatsApp with your trial pass details...";
      }
      if (ctaMode === "sms") {
        window.location.href = directLink(msg);
      } else {
        window.open(directLink(msg), "_blank", "noopener,noreferrer");
      }
    });
  }

  // Sticky header & mobile menu
  const header = $("site-header");
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $("menu-toggle");
  const drawer = $("mobile-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => drawer.classList.toggle("open"));
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => drawer.classList.remove("open"))
    );
  }
})();
