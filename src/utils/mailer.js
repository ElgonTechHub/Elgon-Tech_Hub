const nodemailer = require('nodemailer');

function getTransport() {
  const host = process.env.SMTP_HOST || '';
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';
  if (!host || !user || !pass) return null; // not configured
  const secure = String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
  return nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
}

async function sendEmail({ to, subject, html, text, from }) {
  const transport = getTransport();
  if (!transport) return { ok: false, skipped: true, reason: 'SMTP not configured' };
  const sender = from || process.env.MAIL_FROM || process.env.SMTP_USER;
  const mail = { from: sender, to, subject: subject || '', text: text || '', html: html || '' };
  await transport.sendMail(mail);
  return { ok: true };
}

module.exports = { sendEmail };





