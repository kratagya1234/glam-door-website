import { useState } from 'react';
import { postJson } from '../lib/api';

const initial = { name: '', email: '', company: '', message: '' };

export default function ContactForm() {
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
      await postJson('/api/contact', form);
      setForm(initial);
      setStatus({ type: 'ok', text: 'Message sent. Our team will reply soon.' });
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
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={onChange} required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            required
            autoComplete="email"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="company">Salon or company</label>
        <input id="company" name="company" value={form.company} onChange={onChange} autoComplete="organization" />
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={form.message} onChange={onChange} required />
      </div>

      <button type="submit" className="btn btn--primary" disabled={loading}>
        {loading ? 'Sending…' : 'Send message'}
      </button>

      <p className={`form-status ${status.type === 'ok' ? 'form-status--ok' : ''} ${status.type === 'err' ? 'form-status--err' : ''}`}>
        {status.text}
      </p>
    </form>
  );
}
