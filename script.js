/* ===== Accountera Services — site script (no server needed) ===== */

// ---- EDIT YOUR BUSINESS DETAILS HERE ----
const SITE = {
  whatsapp: "919999999999",            // country code + number, digits only (e.g. 91 + 10-digit mobile)
  phone: "+91 99999 99999",            // shown on the page
  email: "info@accounteraservices.com",
  address: "Your office address, City, State - PIN",
};
// -----------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const waBase = `https://wa.me/${SITE.whatsapp}`;

  // Fill contact details
  document.querySelectorAll(".js-whatsapp").forEach((a) => {
    a.href = `${waBase}?text=${encodeURIComponent("Hi Accountera Services, I'd like to know more about your services.")}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll(".js-phone").forEach((a) => {
    a.textContent = SITE.phone;
    a.href = `tel:${SITE.phone.replace(/\s/g, "")}`;
  });
  document.querySelectorAll(".js-email").forEach((a) => {
    a.textContent = SITE.email;
    a.href = `mailto:${SITE.email}`;
  });
  document.querySelectorAll(".js-address").forEach((el) => (el.textContent = SITE.address));
  document.getElementById("year").textContent = new Date().getFullYear();

  // Sticky header shadow
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // Scroll reveal
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });

  // Animated counters
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, start = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  });
  document.querySelectorAll("[data-count]").forEach((el) => countIO.observe(el));

  // Contact form → WhatsApp or email (no server required)
  const form = document.getElementById("contactForm");
  const error = form.querySelector(".form-error");
  let via = "whatsapp";
  form.querySelectorAll("button[type=submit]").forEach((b) =>
    b.addEventListener("click", () => (via = b.dataset.via))
  );
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim()) return (error.textContent = "Please enter your name.");
    if (!/^[+\d\s-]{10,15}$/.test(d.phone.trim())) return (error.textContent = "Please enter a valid phone number.");
    error.textContent = "";

    const text = `Hello Accountera Services,\n\nName: ${d.name}\nPhone: ${d.phone}\nService: ${d.service}\nMessage: ${d.message || "-"}`;
    if (via === "email") {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry: " + d.service)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`${waBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
    form.reset();
  });
});
