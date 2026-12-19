import nodemailer from 'nodemailer';

let transporter = null;

function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.NOTIFY_EMAIL) return null;

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
  }
  return transporter;
}

// Best-effort: never throws. Callers should not await failure into a request error.
export async function notifyNewLead(lead) {
  const t = getTransporter();
  if (!t) return;

  const lines = [
    `Type: ${lead.type}`,
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    lead.phone && `Phone: ${lead.phone}`,
    lead.service && `Service: ${lead.service}`,
    lead.company && `Company: ${lead.company}`,
    lead.region && `Region: ${lead.region}`,
    lead.homeSize && `Home size: ${lead.homeSize}`,
    lead.preferredDate && `Preferred date: ${new Date(lead.preferredDate).toDateString()}`,
    lead.message && `Message: ${lead.message}`,
  ].filter(Boolean);

  try {
    await t.sendMail({
      from: process.env.SMTP_USER || process.env.NOTIFY_EMAIL,
      to: process.env.NOTIFY_EMAIL,
      subject: `New ${lead.type} lead from ${lead.name} — Klean Compound website`,
      text: lines.join('\n'),
    });
  } catch (err) {
    console.error('notifyNewLead: email send failed:', err.message);
  }
}
