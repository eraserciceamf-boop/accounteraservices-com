/* ===== Accountera Services — site script (no server needed) ===== */

// ---- EDIT YOUR BUSINESS DETAILS HERE ----
const SITE = {
  whatsapp: "919999999999",            // country code + number, digits only (e.g. 91 + 10-digit mobile)
  phone: "+91 99999 99999",            // shown on the page
  email: "info@accounteraservices.com",
  address: "Your office address, City, State - PIN",
  linkedin: "#",                       // full LinkedIn URL
  instagram: "#",                      // full Instagram URL
};
// -----------------------------------------

const ICONS = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/>',
  receipt: '<path d="M5 3v18l2.5-1.5L10 21l2-1.5 2 1.5 2.5-1.5L19 21V3l-2.5 1.5L14 3l-2 1.5L10 3 7.5 4.5z"/><path d="M9 9h6M9 13h6"/>',
  percent: '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M19 5 5 19"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-7"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 21v-4h6v4M8 7h2M14 7h2M8 11h2M14 11h2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
};

const SERVICES = [
  { icon: "book", title: "Accounting & Bookkeeping", short: "Accurate day-to-day books, reconciliations and monthly MIS reports.",
    list: ["Recording sales, purchases, expenses and receipts", "Bank, credit card and ledger reconciliation", "Accounts receivable & payable tracking", "Monthly P&L, balance sheet and MIS", "Year-end closing and finalisation"] },
  { icon: "receipt", title: "GST Compliance", short: "Registration, monthly returns, reconciliation and notice handling.",
    list: ["New GST registration and amendments", "GSTR-1, GSTR-3B and annual returns (GSTR-9/9C)", "Input tax credit reconciliation with GSTR-2B", "E-invoicing and e-way bill support", "Replies to GST notices and assessments"] },
  { icon: "percent", title: "Income Tax & TDS", short: "Tax returns, advance tax, TDS returns and legal tax planning.",
    list: ["ITR filing for individuals, firms, LLPs and companies", "Advance tax computation and reminders", "Monthly TDS/TCS deposit and quarterly returns", "Form 16 / 16A generation", "Tax planning and notice replies"] },
  { icon: "users", title: "Payroll Management", short: "Salaries, payslips and statutory deductions processed on time.",
    list: ["Monthly salary processing and payslips", "PF, ESI and professional tax compliance", "TDS on salary and Form 16", "Reimbursements, bonuses and full & final settlements", "Payroll reports for management"] },
  { icon: "chart", title: "Virtual CFO", short: "Budgets, cash-flow forecasts and strategy from an experienced CFO.",
    list: ["Budgeting and monthly variance review", "Cash-flow forecasting and working capital", "KPI dashboards and board/investor reports", "Pricing, costing and profitability analysis", "Bank loan and funding support"] },
  { icon: "building", title: "Company & ROC", short: "Business setup and annual MCA/ROC compliance.",
    list: ["Proprietorship, partnership, LLP and Pvt Ltd setup", "PAN, TAN, MSME/Udyam and Shop Act registration", "Annual ROC filings (AOC-4, MGT-7, Form 11, Form 8)", "Director KYC, share transfers and changes", "Statutory registers and minutes"] },
  { icon: "search", title: "Audit Support", short: "Clean records and schedules ready for your auditor.",
    list: ["Audit-ready books and supporting schedules", "Tax audit and statutory audit preparation", "Internal controls review", "Fixed asset and inventory records", "Coordination with your auditor"] },
  { icon: "layers", title: "Outsourcing for CA/CPA Firms", short: "A white-label back-office team for accounting practices.",
    list: ["Bookkeeping on QuickBooks, Xero, Zoho and Tally", "Year-end workpapers and financial statements", "Tax return preparation support", "Dedicated staff working in your time zone", "Strict confidentiality and NDAs"] },
];

const STEPS = [
  { title: "Discovery call", text: "A free, no-obligation call to understand your business, current setup and pain points.",
    list: ["Your business model and transaction volume", "Software and processes you use today", "Upcoming deadlines or pending issues"] },
  { title: "Review & proposal", text: "We review your books and past filings, then share a clear scope and a fixed monthly fee.",
    list: ["Health check of existing records", "List of gaps or risks we found", "Fixed-fee proposal with timelines"] },
  { title: "Setup & handover", text: "We set up secure access, take over from your previous accountant and agree a monthly calendar.",
    list: ["Software access and document-sharing setup", "Smooth handover with no missed filings", "Your dedicated accountant introduced"] },
  { title: "Monthly execution", text: "Your accounts are kept up to date and every return is filed before its due date.",
    list: ["Regular bookkeeping and reconciliations", "GST, TDS and payroll compliance", "Reminders before every payment deadline"] },
  { title: "Reports & review", text: "You get clear reports and a monthly review so you always know where the business stands.",
    list: ["Monthly MIS and cash-flow summary", "Review call to discuss numbers", "Advice on tax savings and cost control"] },
];

const svg = (k) => `<svg viewBox="0 0 24 24">${ICONS[k]}</svg>`;

document.addEventListener("DOMContentLoaded", () => {
  const waBase = `https://wa.me/${SITE.whatsapp}`;

  // ---- Contact details everywhere
  document.querySelectorAll(".js-whatsapp").forEach((a) => {
    a.href = `${waBase}?text=${encodeURIComponent("Hi Accountera Services, I'd like to know more about your services.")}`;
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll(".js-phone").forEach((el) => (el.textContent = SITE.phone));
  document.querySelectorAll(".js-phone-link").forEach((a) => (a.href = `tel:${SITE.phone.replace(/\s/g, "")}`));
  document.querySelectorAll(".js-email").forEach((el) => (el.textContent = SITE.email));
  document.querySelectorAll(".js-email-link").forEach((a) => (a.href = `mailto:${SITE.email}`));
  document.querySelectorAll(".js-address").forEach((el) => (el.textContent = SITE.address));
  [["js-linkedin", SITE.linkedin], ["js-instagram", SITE.instagram]].forEach(([c, url]) =>
    document.querySelectorAll("." + c).forEach((a) => { a.href = url; if (url !== "#") { a.target = "_blank"; a.rel = "noopener"; } })
  );
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---- Services grid + modal
  const grid = document.getElementById("servicesGrid");
  grid.innerHTML = SERVICES.map((s, i) => `
    <button class="service reveal" data-i="${i}">
      <span class="s-icon">${svg(s.icon)}</span>
      <h3>${s.title}</h3>
      <p>${s.short}</p>
      <span class="more">Know more →</span>
    </button>`).join("");

  const select = document.getElementById("serviceSelect");
  select.innerHTML = SERVICES.map((s) => `<option>${s.title}</option>`).join("") + "<option>Not sure / Multiple services</option>";

  const modal = document.getElementById("serviceModal");
  const openService = (i) => {
    const s = SERVICES[i];
    document.getElementById("modalIcon").innerHTML = svg(s.icon);
    document.getElementById("modalTitle").textContent = s.title;
    document.getElementById("modalText").textContent = s.short;
    document.getElementById("modalList").innerHTML = s.list.map((l) => `<li>${l}</li>`).join("");
    document.getElementById("modalCta").onclick = () => { select.selectedIndex = i; closeModal(); };
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  };
  const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; };
  grid.addEventListener("click", (e) => { const b = e.target.closest(".service"); if (b) openService(+b.dataset.i); });
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  document.querySelectorAll("[data-service]").forEach((a) =>
    a.addEventListener("click", () => setTimeout(() => openService(+a.dataset.service), 450))
  );

  // ---- Process tabs
  const panel = document.getElementById("stepPanel");
  const tabs = document.querySelectorAll(".steps button");
  let stepTimer;
  const showStep = (i) => {
    tabs.forEach((t, j) => t.setAttribute("aria-selected", j === i));
    const s = STEPS[i];
    panel.style.animation = "none"; void panel.offsetWidth; panel.style.animation = "";
    panel.innerHTML = `<div class="num">0${i + 1}</div><h3>${s.title}</h3><p>${s.text}</p><ul>${s.list.map((l) => `<li>${l}</li>`).join("")}</ul>`;
  };
  tabs.forEach((t) => t.addEventListener("click", () => { clearInterval(stepTimer); showStep(+t.dataset.step); }));
  showStep(0);
  let cur = 0;
  stepTimer = setInterval(() => { cur = (cur + 1) % STEPS.length; showStep(cur); }, 6000);

  // ---- Header shadow
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // ---- Mobile menu & dropdowns
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  const closeMenu = () => { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
  toggle.addEventListener("click", () => {
    const top = header.getBoundingClientRect().bottom;
    links.style.top = top + "px";
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".dropdown-btn").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const d = b.parentElement, was = d.classList.contains("open");
      document.querySelectorAll(".dropdown.open").forEach((x) => x.classList.remove("open"));
      d.classList.toggle("open", !was); b.setAttribute("aria-expanded", !was);
    })
  );
  document.addEventListener("click", () => document.querySelectorAll(".dropdown.open").forEach((x) => x.classList.remove("open")));
  links.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  // ---- Reveal on scroll
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });

  // ---- Counters
  const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / 1500, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el));

  // ---- Contact form → WhatsApp / email
  const form = document.getElementById("contactForm");
  const err = form.querySelector(".form-error");
  let via = "whatsapp";
  form.querySelectorAll("button[type=submit]").forEach((b) => b.addEventListener("click", () => (via = b.dataset.via)));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim()) return (err.textContent = "Please enter your name.");
    if (!/^[+\d\s-]{8,16}$/.test(d.phone.trim())) return (err.textContent = "Please enter a valid phone number.");
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) return (err.textContent = "Please enter a valid email address.");
    err.textContent = "";
    const text = `Hello Accountera Services,\n\nName: ${d.name}\nCompany: ${d.company || "-"}\nPhone: ${d.phone}\nEmail: ${d.email || "-"}\nService: ${d.service}\nMessage: ${d.message || "-"}`;
    if (via === "email") location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + d.service)}&body=${encodeURIComponent(text)}`;
    else window.open(`${waBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    form.reset();
  });
});
