import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomUUID } from 'crypto';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, '../../data');

async function ensureDir() {
  await fs.mkdir(dataDir, { recursive: true });
}

async function readCollection(name) {
  await ensureDir();
  const file = path.join(dataDir, `${name}.json`);
  try {
    const raw = await fs.readFile(file, 'utf8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeCollection(name, rows) {
  await ensureDir();
  const file = path.join(dataDir, `${name}.json`);
  await fs.writeFile(file, JSON.stringify(rows, null, 2), 'utf8');
}

export async function saveLead(payload) {
  const rows = await readCollection('leads');
  const doc = { _id: randomUUID(), ...payload, createdAt: new Date().toISOString() };
  rows.push(doc);
  await writeCollection('leads', rows);
  return doc;
}

export async function saveContact(payload) {
  const rows = await readCollection('contacts');
  const doc = { _id: randomUUID(), ...payload, createdAt: new Date().toISOString() };
  rows.push(doc);
  await writeCollection('contacts', rows);
  return doc;
}
