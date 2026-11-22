import { useState } from 'react';
import { postJson } from '../lib/api';

const initial = {
  salonName: '',
  city: '',
  staffSize: '',
  whatsapp: '',
  email: '',
  message: '',
};

export default function LeadForm({ source = 'pilot', submitLabel = 'Request pilot access' }) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      await postJson('/api/leads', { ...form, source });
      setForm(initial);
      setStatus({
        type: 'ok',
        text: 'Thank you — we received your request and will be in touch shortly.',
      });
    } catch (err) {
      setStatus({ type: 'err', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-row form-row--2">
        <div className="field">
          <label htmlFor="salonName">Salon name</label>
          <input
            id="salonName"
            name="salonName"
            value={form.salonName}
            onChange={onChange}
            required
            placeholder="Maison Glow"
            autoComplete="organization"
          />
        </div>
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            value={form.city}
            onChange={onChange}
            required
            placeholder="Dubai"
            autoComplete="address-level2"
          />
        </div>
      </div>

      <div className="form-row form-row--2">
        <div className="field">
          <label htmlFor="staffSize">Team size</label>
          <select id="staffSize" name="staffSize" value={form.staffSize} onChange={onChange} required>
            <option value="" disabled>
              Select
            </option>
            <option value="1-3">1–3 staff</option>
            <option value="4-8">4–8 staff</option>
            <option value="9-20">9–20 staff</option>
            <option value="21+">21+ / multi-branch</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="whatsapp">WhatsApp</label>
          <input
            id="whatsapp"
            name="whatsapp"
            value={form.whatsapp}
            onChange={onChange}
            required
            placeholder="+971 5X XXX XXXX"
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          required
          placeholder="you@salon.ae"
          autoComplete="email"
        />
      </div>

      <div className="field">
        <label htmlFor="message">Anything we should know</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={onChange}
          placeholder="Branches, current booking tool, pilot timing…"
        />
      </div>

      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? 'Sending…' : submitLabel}
      </button>

      <p className={`form-status ${status.type === 'ok' ? 'form-status--ok' : ''} ${status.type === 'err' ? 'form-status--err' : ''}`}>
        {status.text}
      </p>
    </form>
  );
}
