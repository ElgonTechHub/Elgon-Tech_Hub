// Simple backend server for receiving contact, registration, and newsletter submissions
const path = require('path');
const fs = require('fs');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const { appendRecord } = require('./utils/storage');
const { sendEmail } = require('./utils/mailer');
const NEWS_FILE = 'news.json';

const app = express();
const PORT = process.env.PORT || 5050;
const ORIGIN = process.env.CORS_ORIGIN || '*';

// Middlewares
app.use(helmet());
app.use(cors({ origin: ORIGIN }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Health
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, status: 'healthy' });
});

// Validation helpers
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '')); }
function requiredString(v, min = 1) { return typeof v === 'string' && v.trim().length >= min; }

// Contact endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body || {};
    if (!requiredString(name, 2)) return res.status(400).json({ ok: false, error: 'Name is required.' });
    if (!isValidEmail(email)) return res.status(400).json({ ok: false, error: 'Valid email is required.' });
    if (!requiredString(phone, 7)) return res.status(400).json({ ok: false, error: 'Valid phone is required.' });
    const record = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      message: (message || '').toString().slice(0, 5000),
      createdAt: new Date().toISOString(),
      ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null
    };
    await appendRecord('contacts.json', record);
    return res.json({ ok: true, message: 'Contact received.' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error.' });
  }
});

// Registration (enrollment) endpoint
app.post('/api/registration', async (req, res) => {
  try {
    const { name, email, phone, program } = req.body || {};
    if (!requiredString(name, 2)) return res.status(400).json({ ok: false, error: 'Name is required.' });
    if (!isValidEmail(email)) return res.status(400).json({ ok: false, error: 'Valid email is required.' });
    if (!requiredString(phone, 7)) return res.status(400).json({ ok: false, error: 'Valid phone is required.' });
    const record = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: String(phone).trim(),
      program: program ? String(program).trim() : null,
      createdAt: new Date().toISOString(),
      ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null
    };
    await appendRecord('registrations.json', record);
    return res.json({ ok: true, message: 'Registration received.' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error.' });
  }
});

// Newsletter subscription endpoint
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!isValidEmail(email)) return res.status(400).json({ ok: false, error: 'Valid email is required.' });
    const record = {
      email: String(email).trim().toLowerCase(),
      createdAt: new Date().toISOString(),
      ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress || null
    };
    await appendRecord('newsletter.json', record, { dedupeBy: 'email' });
    return res.json({ ok: true, message: 'Subscribed.' });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error.' });
  }
});

// News create/update -> notify subscribers
app.post('/api/news', async (req, res) => {
  try {
    const { title, summary, url, content } = req.body || {};
    if (!requiredString(title, 3)) return res.status(400).json({ ok: false, error: 'Title is required.' });
    const record = {
      id: Math.random().toString(36).slice(2),
      title: String(title).trim(),
      summary: summary ? String(summary).trim() : '',
      url: url ? String(url).trim() : '',
      content: content ? String(content) : '',
      createdAt: new Date().toISOString()
    };
    await appendRecord(NEWS_FILE, record);

    // Fan-out emails to newsletter subscribers
    const subsPath = require('path').join(__dirname, '..', 'data', 'newsletter.json');
    let subs = [];
    try { subs = JSON.parse(require('fs').readFileSync(subsPath, 'utf8')); } catch {}
    if (Array.isArray(subs) && subs.length) {
      const baseUrl = process.env.PUBLIC_BASE_URL || '';
      const link = record.url || (baseUrl ? baseUrl.replace(/\/$/,'') + '#news' : '');
      const html = `
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#111">
          <h2 style="margin:0 0 8px 0;">${escapeHtml(record.title)}</h2>
          ${record.summary ? `<p>${escapeHtml(record.summary)}</p>` : ''}
          ${link ? `<p><a href="${link}" target="_blank">Read more</a></p>` : ''}
          <hr style="margin:16px 0;border:none;border-top:1px solid #eee;">
          <p>You are receiving this because you subscribed to updates.</p>
        </div>`;
      const text = `${record.title}\n\n${record.summary || ''}\n\n${link || ''}\n`;
      const subject = `New Update: ${record.title}`;
      // send in batches to avoid huge To lists; fallback to per-recipient to
      const chunkSize = Number(process.env.MAIL_BATCH_SIZE || 25);
      for (let i = 0; i < subs.length; i += chunkSize) {
        const batch = subs.slice(i, i + chunkSize).map(x => x.email).filter(Boolean);
        if (!batch.length) continue;
        try { await sendEmail({ to: batch, subject, html, text }); } catch {}
      }
    }

    return res.json({ ok: true, message: 'News saved and notifications sent (if configured).', news: record });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error.' });
  }
});

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
}

// Ensure data dir exists at startup
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${PORT}`);
});


