import { Router } from 'express';
import mongoose from 'mongoose';
import Contact from '../models/Contact.js';
import { saveContact } from '../store/fileStore.js';

const router = Router();

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

router.post('/', async (req, res) => {
  try {
    const { name, email, company = '', message } = req.body || {};

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ ok: false, error: 'Name, email, and message are required.' });
    }

    if (!emailOk(email)) {
      return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      company: String(company || '').trim(),
      message: message.trim(),
    };

    if (mongoose.connection.readyState === 1) {
      const contact = await Contact.create(payload);
      return res.status(201).json({ ok: true, id: contact._id, storage: 'mongo' });
    }

    const contact = await saveContact(payload);
    return res.status(201).json({ ok: true, id: contact._id, storage: 'file' });
  } catch (err) {
    console.error('Contact create failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not send your message. Try again.' });
  }
});

export default router;
