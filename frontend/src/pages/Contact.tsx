import { useState, type FormEvent } from 'react';
import SocialLinks from '../components/SocialLinks';
import { Reveal } from '../components/Reveal';
import { contact } from '../data/site';

const endpoint: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? '';
const empty = { name: '', email: '', phone: '', subject: '', message: '' };
type Field = keyof typeof empty;
const fields: [Field, string, string, string][] = [
  ['name', 'Full name', 'text', 'name'], ['email', 'Email address', 'email', 'email'],
  ['phone', 'Phone number', 'tel', 'tel'], ['subject', 'Subject', 'text', 'off'], ['message', 'Message', 'area', 'off'],
];

function validate(v: typeof empty) {
  const e: Partial<Record<Field, string>> = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email address looks incomplete.';
  if (!/^\+?[\d\s()-]{7,20}$/.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { setStatus('idle'); document.getElementById(first)?.focus(); return; }
    if (!endpoint) { setStatus('unconfigured'); return; }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(values) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent'); setValues(empty);
    } catch { setStatus('failed'); }
  }

  return (
    <main id="main" tabIndex={-1} className="light-page">
      <section className="contact">
        <Reveal>
          <p className="eyebrow">Contact</p><h1>Let’s work <em>together.</em></h1>
          <ul className="enquiries">{['Modelling opportunities', 'Acting opportunities', 'Brand collaborations', 'Fashion projects', 'Events and appearances', 'Media enquiries'].map((x) => <li key={x}>{x}</li>)}</ul>
          <dl>
            <dt>Email</dt><dd>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : 'To be announced'}</dd>
            <dt>Phone</dt><dd>{contact.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : 'To be announced'}</dd>
          </dl>
          <SocialLinks />
        </Reveal>
        <form onSubmit={submit} noValidate>
          {fields.map(([id, label, type, auto]) => {
            const props = {
              id, name: id, value: values[id], required: true, autoComplete: auto, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-error` : undefined,
              onChange: (e: { target: { value: string } }) => { setValues({ ...values, [id]: e.target.value }); setErrors({ ...errors, [id]: undefined }); },
            };
            return (
              <div className={`field ${id}`} key={id}>
                <label htmlFor={id}>{label}</label>
                {type === 'area' ? <textarea rows={5} {...props} /> : <input type={type} {...props} />}
                {errors[id] && <p className="error" id={`${id}-error`}>{errors[id]}</p>}
              </div>
            );
          })}
          <button className="btn dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send enquiry'}</button>
          <div role="status" className="form-status">
            {status === 'sent' && <p className="ok">Thank you. Your message has been sent.</p>}
            {status === 'failed' && <p className="bad">Your message could not be sent. Please try again, or reach out on social media.</p>}
            {status === 'unconfigured' && <p className="bad">Your message was not sent: online enquiries are not connected yet. Please reach Suresh on Instagram or Facebook.</p>}
          </div>
        </form>
      </section>
    </main>
  );
}
