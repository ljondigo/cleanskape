import Lead from '../models/Lead.js';
import { notifyNewLead } from '../utils/mailer.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function createLead(req, res, next) {
  try {
    const { type, name, email } = req.body;

    if (!['booking', 'inquiry', 'contact'].includes(type)) {
      return res.status(400).json({ error: 'Invalid or missing form type.' });
    }
    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: 'Name is required.' });
    }
    if (!email || !EMAIL_RE.test(String(email).trim())) {
      return res.status(400).json({ error: 'A valid email is required.' });
    }

    const lead = await Lead.create(req.body);

    notifyNewLead(lead).catch(() => {});

    res.status(201).json({ id: lead._id });
  } catch (err) {
    next(err);
  }
}
