/**
 * Portfolio — Alejandro Flores Barros
 * Clean JS: contact form API integration + fallback to mailto.
 *
 * If you run the included API locally, set CONTACT_API_URL to "http://localhost:8787/api/contact".
 * If you deploy the API, set it to your deployed URL.
 */
const Portfolio = (() => {
  const CONTACT_API_URL = ""; // optional: e.g., "http://localhost:8787/api/contact"
  const qs = (sel, root = document) => root.querySelector(sel);

  function showToast(text) {
    const el = qs("#toast");
    if (!el) return;
    el.textContent = text;
    el.classList.add("is-open");
    setTimeout(() => el.classList.remove("is-open"), 2400);
  }

  async function sendViaApi(payload) {
    const res = await fetch(CONTACT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("API request failed");
  }

  function sendViaMailto(payload) {
    const to = "adfbflores@outlook.com";
    const body = encodeURIComponent(
      `Nombre: ${payload.name}\nEmail: ${payload.email}\n\nAsunto: ${payload.subject}\n\nMensaje:\n${payload.message}\n`
    );
    const subject = encodeURIComponent(payload.subject);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  function wireContactForm() {
    const form = qs("#contactForm");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const payload = {
        name: qs("#name")?.value.trim(),
        email: qs("#email")?.value.trim(),
        subject: qs("#subject")?.value.trim(),
        message: qs("#message")?.value.trim(),
      };

      if (!payload.name || !payload.email || !payload.subject || !payload.message) return;

      if (CONTACT_API_URL) {
        try {
          await sendViaApi(payload);
          showToast("Mensaje enviado. ¡Gracias!");
          form.reset();
          return;
        } catch {
          // fallback below
        }
      }

      sendViaMailto(payload);
    });
  }

  function init() {
    wireContactForm();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", Portfolio.init);
