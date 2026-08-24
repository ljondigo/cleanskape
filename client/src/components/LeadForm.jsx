import { useState } from 'react';
import { submitLead } from '../lib/api.js';

const FIELD_LABEL = 'block font-label-md text-on-surface-variant mb-xs';
const FIELD_INPUT =
  'w-full bg-surface-container-low border border-outline-variant rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition-all';

export default function LeadForm({
  formType,
  title,
  description,
  services = [],
  serviceLabel = 'Select Service',
  regions = [],
  submitLabel = 'Send',
  className = '',
}) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', service: services[0] || '', region: regions[0] || '', homeSize: '', preferredDate: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      await submitLead({ type: formType, ...form });
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(err.message);
    }
  }

  if (status === 'success') {
    return (
      <div className={`bg-surface-container-lowest p-lg rounded-xl ambient-shadow text-center ${className}`}>
        <span className="material-symbols-outlined text-primary text-5xl mb-md" style={{ fontVariationSettings: "'FILL' 1" }}>
          check_circle
        </span>
        <h3 className="font-headline-md text-headline-md text-primary mb-sm">Thank you, {form.name.split(' ')[0] || 'there'}!</h3>
        <p className="font-body-md text-on-surface-variant">
          We've received your {formType === 'booking' ? 'booking request' : formType === 'inquiry' ? 'inquiry' : 'message'} and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-surface-container-lowest p-lg rounded-xl shadow-2xl border border-outline-variant/30 ${className}`}>
      {title && <h3 className="font-headline-md text-headline-md text-primary mb-sm">{title}</h3>}
      {description && <p className="font-body-md text-on-surface-variant mb-lg">{description}</p>}

      <form className="space-y-md" onSubmit={handleSubmit}>
        {formType === 'inquiry' && (
          <div>
            <label className={FIELD_LABEL}>Company Name</label>
            <input
              className={FIELD_INPUT}
              type="text"
              placeholder="e.g. Acme Tech Solutions"
              value={form.company}
              onChange={(e) => update('company', e.target.value)}
            />
          </div>
        )}

        <div>
          <label className={FIELD_LABEL}>{formType === 'inquiry' ? 'Contact Person' : 'Full Name'}</label>
          <input
            className={FIELD_INPUT}
            type="text"
            placeholder="John Doe"
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
          <div>
            <label className={FIELD_LABEL}>{formType === 'inquiry' ? 'Work Email' : 'Email'}</label>
            <input
              className={FIELD_INPUT}
              type="email"
              placeholder="name@example.com"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
            />
          </div>
          <div>
            <label className={FIELD_LABEL}>Phone</label>
            <input
              className={FIELD_INPUT}
              type="tel"
              placeholder="+254 700 000 000"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </div>
        </div>

        {services.length > 0 && (
          <div>
            <label className={FIELD_LABEL}>{serviceLabel}</label>
            <select className={FIELD_INPUT} value={form.service} onChange={(e) => update('service', e.target.value)}>
              {services.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}

        {formType === 'booking' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div>
              <label className={FIELD_LABEL}>Preferred Date</label>
              <input
                className={FIELD_INPUT}
                type="date"
                value={form.preferredDate}
                onChange={(e) => update('preferredDate', e.target.value)}
              />
            </div>
            <div>
              <label className={FIELD_LABEL}>Home Size</label>
              <select className={FIELD_INPUT} value={form.homeSize} onChange={(e) => update('homeSize', e.target.value)}>
                <option value="">Select size</option>
                <option>Studio / 1 Bed</option>
                <option>2-3 Bedrooms</option>
                <option>4+ Bedrooms</option>
              </select>
            </div>
          </div>
        )}

        {formType === 'inquiry' && regions.length > 0 && (
          <div>
            <label className={FIELD_LABEL}>Primary Region</label>
            <select className={FIELD_INPUT} value={form.region} onChange={(e) => update('region', e.target.value)}>
              {regions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        )}

        {(formType === 'inquiry' || formType === 'contact') && (
          <div>
            <label className={FIELD_LABEL}>{formType === 'inquiry' ? 'Project Brief' : 'Message'}</label>
            <textarea
              className={FIELD_INPUT}
              rows={4}
              placeholder={formType === 'inquiry' ? 'Briefly describe your facility size and requirements...' : 'How can we help?'}
              value={form.message}
              onChange={(e) => update('message', e.target.value)}
            />
          </div>
        )}

        {status === 'error' && (
          <p className="text-error font-label-md">{error}</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-primary text-on-primary py-md rounded-xl font-headline-md shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-sm disabled:opacity-60"
        >
          {status === 'loading' ? (
            'Sending...'
          ) : (
            <>
              <span className="material-symbols-outlined">
                {formType === 'booking' ? 'calendar_today' : 'send'}
              </span>
              {submitLabel}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
