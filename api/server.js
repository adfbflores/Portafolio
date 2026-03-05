/**
 * Minimal Contact API (Express + Nodemailer)
 *
 * Run:
 *   cd api
 *   npm i
 *   # set env vars:
 *   # SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, TO_EMAIL
 *   npm run dev
 *
 * Frontend:
 *   Set CONTACT_API_URL in js/main.js to:
 *   "http://localhost:8787/api/contact"
 */
import express from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json());

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ ok: false, error: "Missing fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const to = process.env.TO_EMAIL || "adfbflores@outlook.com";

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}\n`,
    });

    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: "Email failed" });
  }
});

const port = Number(process.env.PORT || 8787);
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
