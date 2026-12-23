import { useState } from 'react';
import { CONTACT_ENDPOINT, EMAIL } from '../site.js';

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'John Smith', autoComplete: 'name' },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    placeholder: 'example@domain.com',
    autoComplete: 'email',
  },
  {
    name: 'phone',
    label: 'Phone number',
    type: 'tel',
    placeholder: '012-345-6789',
    autoComplete: 'tel',
  },
  { name: 'message', label: 'Message', placeholder: 'Hello,' },
];

const MESSAGES = {
  invalid: 'Your input is invalid, please review the highlighted fields!',
  error: `Your message could not be delivered. Please try again later or email us at ${EMAIL}.`,
  sent: "Thank you for the message! If we don't get back to you soon enough, give us a call.",
  mail: `Your email app should now open with your message ready to send. If it doesn't, email us at ${EMAIL}.`,
};

function mailtoLink(data) {
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}\n${data.get('phone')}`;
  const subject = `Website inquiry from ${data.get('name')}`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [invalid, setInvalid] = useState([]);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const bad = FIELDS.map((field) => field.name).filter(
      (name) => !form.elements[name].validity.valid || !data.get(name).trim(),
    );
    setInvalid(bad);
    if (bad.length) {
      setStatus('invalid');
      form.elements[bad[0]].focus();
      return;
    }

    if (!CONTACT_ENDPOINT) {
      window.location.href = mailtoLink(data);
      setStatus('mail');
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!response.ok) throw new Error(`Form service responded ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} noValidate>
      {FIELDS.map(({ name, label, ...props }) => {
        const Field = name === 'message' ? 'textarea' : 'input';
        const isInvalid = invalid.includes(name);
        return (
          <div className="form-group" key={name}>
            <label htmlFor={`${name}_field`}>{label}</label>
            <Field
              id={`${name}_field`}
              name={name}
              className={isInvalid ? 'form-control error' : 'form-control'}
              aria-invalid={isInvalid}
              rows={name === 'message' ? 3 : undefined}
              required
              {...props}
            />
          </div>
        );
      })}
      {/* Hidden from people; the form service discards submissions that fill it in. */}
      <input type="text" name="_gotcha" className="honeypot" tabIndex={-1} autoComplete="off" />
      <div className="form-group center">
        <p className="form-status" role="status">
          {MESSAGES[status]}
        </p>
        <button type="submit" className="btn" disabled={status === 'sending'}>
          <div>{status === 'sending' ? 'Sending…' : 'Send message'}</div>
        </button>
      </div>
    </form>
  );
}
