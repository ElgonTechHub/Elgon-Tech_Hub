const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

async function appendRecord(filename, record, options = {}) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  const list = readJson(filePath);
  if (options.dedupeBy) {
    const key = options.dedupeBy;
    const val = (record[key] || '').toString().toLowerCase();
    const exists = list.some((it) => (it[key] || '').toString().toLowerCase() === val);
    if (exists) return list;
  }
  list.push(record);
  writeJson(filePath, list);
  return list;
}

module.exports = { appendRecord };


