import { Router } from 'express';
import mongoose from 'mongoose';
import Lead from '../models/Lead.js';
import { saveLead } from '../store/fileStore.js';

const router = Router();

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

router.post('/', async (req, res) => {
  try {
    const { salonName, city, staffSize, whatsapp, email, message = '', source = 'pilot' } = req.body || {};

    if (!salonName?.trim() || !city?.trim() || !staffSize?.trim() || !whatsapp?.trim() || !email?.trim()) {
      return res.status(400).json({ ok: false, error: 'All required fields must be filled.' });
    }

    if (!emailOk(email)) {
      return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
    }

    const allowedSources = ['pilot', 'demo', 'pricing'];
    const payload = {
      salonName: salonName.trim(),
      city: city.trim(),
      staffSize: String(staffSize).trim(),
      whatsapp: whatsapp.trim(),
      email: email.trim(),
      message: String(message || '').trim(),
      source: allowedSources.includes(source) ? source : 'pilot',
    };

    if (mongoose.connection.readyState === 1) {
      const lead = await Lead.create(payload);
      return res.status(201).json({ ok: true, id: lead._id, storage: 'mongo' });
    }

    const lead = await saveLead(payload);
    return res.status(201).json({ ok: true, id: lead._id, storage: 'file' });
  } catch (err) {
    console.error('Lead create failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save your request. Try again.' });
  }
});

export default router;
