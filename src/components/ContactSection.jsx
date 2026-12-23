import { EMAIL, PHONE, PHONE_HREF } from '../site.js';
import ContactForm from './ContactForm.jsx';

export default function ContactSection() {
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-8 col-md-offset-2">
          <h2 className="blue center underline">Contact Us</h2>
          <p className="lead">
            We’d love to hear from you. Drop us a line below, send us an email at{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, or give us a call at{' '}
            <a href={PHONE_HREF}>{PHONE}</a>.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
