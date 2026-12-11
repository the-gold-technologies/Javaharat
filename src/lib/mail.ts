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
  const to = process.env.CONTACT_TO_EMAIL?.trim() || process.env.ADMIN_EMAIL?.trim() || site.email;
  return { host, port, secure, user, pass, from, to };
}

export const isMailConfigured = () => mailConfig() !== null;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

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

  const row = (label: string, val: string, href?: string) =>
    val
      ? `<tr>
          <td style="padding:13px 0;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.14em;color:#857a73;border-bottom:1px solid #efe9df;width:140px;vertical-align:top;">${label}</td>
          <td style="padding:13px 0;font-size:14px;color:#1b1512;border-bottom:1px solid #efe9df;vertical-align:top;">${
            href
              ? `<a href="${href}" style="color:#271329;text-decoration:none;border-bottom:1px solid #cbb184;">${esc(val)}</a>`
              : esc(val)
          }</td>
        </tr>`
      : "";

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const receivedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const html = `
  <!doctype html>
  <html>
    <body style="margin:0;padding:0;background-color:#f4efe6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1b1512;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4efe6;padding:32px 16px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#ffffff;border:1px solid #e6dccb;border-radius:16px;overflow:hidden;box-shadow:0 12px 32px rgba(39,19,41,0.06);">
              <!-- Luxury plum header -->
              <tr>
                <td style="background-color:#271329;padding:30px 36px 26px;text-align:left;border-bottom:3px solid #c9a86a;">
                  <p style="margin:0 0 6px;font-size:10px;font-weight:600;letter-spacing:0.28em;text-transform:uppercase;color:#dfca9f;">
                    ${esc(site.name)} · ${esc(site.byline)}
                  </p>
                  <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:26px;font-weight:400;line-height:1.25;color:#faf7f2;">
                    New Studio Enquiry
                  </h1>
                  <p style="margin:8px 0 0;font-size:12px;color:#d6cad8;">
                    Received ${esc(receivedAt)} IST
                  </p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:30px 36px 28px;">
                  <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#524843;">
                    A visitor has submitted an enquiry through the website contact form. Here are the complete details:
                  </p>

                  <!-- Structured detail table -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #efe9df;">
                    ${row("Client Name", data.name)}
                    ${row("Phone", data.phone, data.phone ? `tel:${data.phone.replace(/\s+/g, "")}` : undefined)}
                    ${row("Email", data.email, data.email ? `mailto:${data.email}` : undefined)}
                    ${row("Interested In", data.topic)}
                    ${row("Product Code", data.productCode)}
                  </table>

                  <!-- Message card -->
                  <div style="margin-top:24px;background-color:#faf7f2;border:1px solid #ebe2d3;border-left:3px solid #c9a86a;border-radius:10px;padding:18px 20px;">
                    <p style="margin:0 0 8px;font-size:10px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:#8c6d3f;">
                      Client Message
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.7;color:#1b1512;white-space:pre-wrap;">${esc(
                      data.message || "(No message provided)",
                    )}</p>
                  </div>

                  <!-- Action buttons -->
                  <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px;">
                    <tr>
                      ${
                        data.email
                          ? `<td style="padding-right:10px;">
                              <a href="mailto:${esc(data.email)}?subject=${encodeURIComponent(`Re: Your enquiry at ${site.name}`)}" style="display:inline-block;background-color:#271329;color:#faf7f2;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-radius:999px;">
                                Reply by Email
                              </a>
                            </td>`
                          : ""
                      }
                      <td>
                        <a href="${esc(siteUrl)}/admin/contacts" style="display:inline-block;background-color:#faf7f2;color:#271329;border:1px solid #d9cbb3;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;text-decoration:none;padding:11px 20px;border-radius:999px;">
                          Open in CMS
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#faf7f2;border-top:1px solid #efe9df;padding:18px 36px;text-align:left;">
                  <p style="margin:0;font-size:11px;line-height:1.5;color:#7a6f68;">
                    <strong style="color:#271329;font-weight:600;">${esc(site.name)} ${esc(site.byline)}</strong><br />
                    ${esc(site.address)}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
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
