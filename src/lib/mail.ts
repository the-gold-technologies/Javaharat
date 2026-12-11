import "server-only";
import nodemailer from "nodemailer";
import { site } from "@/data/site";

export type ContactMailPayload = {
  name: string;
  phone: string;
  email: string;
  topic: string;
  productCode: string;
  message: string;
};

function mailConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || user;
  const fromName = process.env.SMTP_FROM_NAME?.trim() || site.name;
  const from = process.env.SMTP_FROM?.trim() || `${fromName} <${fromEmail}>`;
  const to =
    process.env.CONTACT_TO_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    site.email;
  return { host, port, secure, user, pass, from, to };
}

export const isMailConfigured = () => mailConfig() !== null;

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Sends a website contact enquiry to the configured recipient email via SMTP.
 * Returns `{ sent: false }` cleanly when SMTP env vars are not configured yet.
 */
export async function sendContactEmail(
  data: ContactMailPayload,
): Promise<{ sent: boolean; error?: string }> {
  const cfg = mailConfig();
  if (!cfg) {
    console.warn("[contact] SMTP not configured; enquiry saved to CMS only.");
    return { sent: false };
  }

  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
  });

  const subject = `New Enquiry — ${data.topic || "General"}${data.productCode ? ` (${data.productCode})` : ""} · ${data.name}`;

  const text = [
    `New enquiry from ${site.name} website`,
    "",
    `Name: ${data.name}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.email ? `Email: ${data.email}` : null,
    data.topic ? `Interested in: ${data.topic}` : null,
    data.productCode ? `Product code: ${data.productCode}` : null,
    "",
    "Message:",
    data.message || "(No message provided)",
  ]
    .filter((l) => l !== null)
    .join("\n");

  const row = (label: string, val: string) =>
    val
      ? `<tr><td style="padding:8px 12px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#6e6560;border-bottom:1px solid #eee;width:140px;">${label}</td><td style="padding:8px 12px;font-size:14px;color:#16110e;border-bottom:1px solid #eee;">${esc(val)}</td></tr>`
      : "";

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;background:#faf7f2;padding:24px;border-radius:12px;border:1px solid #e7dfd3;">
      <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#8c6d3f;">${esc(site.name)} · Website Enquiry</p>
      <h2 style="margin:0 0 18px;font-size:22px;font-weight:500;color:#271329;">New message from ${esc(data.name)}</h2>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;border-radius:8px;overflow:hidden;">
        ${row("Name", data.name)}
        ${row("Phone", data.phone)}
        ${row("Email", data.email)}
        ${row("Interested in", data.topic)}
        ${row("Product code", data.productCode)}
      </table>
      <div style="margin-top:16px;background:#ffffff;padding:14px 16px;border-radius:8px;border:1px solid #eee;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#6e6560;">Message</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#16110e;white-space:pre-wrap;">${esc(data.message || "(No message provided)")}</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: cfg.from,
      to: cfg.to,
      replyTo: data.email || undefined,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("[contact] Failed to send email:", err);
    return { sent: false, error: err instanceof Error ? err.message : "Email send failed" };
  }
}
