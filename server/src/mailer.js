import nodemailer from 'nodemailer';

const LABELS = {
  name: 'Name',
  contact: 'Phone',
  email: 'Email',
  city: 'City',
  village: 'Village',
  option: 'Service',
  plotSize: 'Plot size',
  timeline: 'Planning to start',
  message: 'Message',
};

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const oneLine = (text) => text.replace(/[\r\n]+/g, ' ');

export function buildMail(enquiry, env) {
  const rows = Object.entries(LABELS).filter(([key]) => enquiry[key]);
  return {
    from: { name: 'SAN Planners & Building Designs Website', address: env.MAIL_FROM || env.SMTP_USER },
    to: env.MAIL_TO || env.SMTP_USER,
    replyTo: enquiry.email ? { name: oneLine(enquiry.name), address: enquiry.email } : undefined,
    subject: oneLine(`New enquiry: ${enquiry.option} - ${enquiry.name}, ${enquiry.city}`),
    text: rows.map(([key, label]) => `${label}: ${enquiry[key]}`).join('\n'),
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;border:1px solid #dbe7f5;border-radius:12px;overflow:hidden">
<div style="background:#15408f;color:#fff;padding:16px 20px;font-size:18px"><b>New website enquiry</b></div>
<table style="width:100%;border-collapse:collapse">${rows
      .map(
        ([key, label]) =>
          `<tr><td style="padding:10px 20px;color:#5a6b85;vertical-align:top;border-bottom:1px solid #eef3fa">${label}</td><td style="padding:10px 20px;white-space:pre-wrap;border-bottom:1px solid #eef3fa">${escapeHtml(enquiry[key])}</td></tr>`
      )
      .join('')}</table></div>`,
  };
}

export const isMailConfigured = (env) => Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS);

export function createSmtpSender(env) {
  const port = Number(env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465, // other ports upgrade with STARTTLS
    requireTLS: port !== 465 && env.SMTP_ALLOW_INSECURE !== 'true',
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  return (mail) => transport.sendMail(mail);
}
