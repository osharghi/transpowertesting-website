import ContactForm from '../components/ContactForm.jsx';
import Hero from '../components/Hero.jsx';
import ServiceMap from '../components/ServiceMap.jsx';

export default function Contact() {
  return (
    <main className="content">
      <Hero
        title="Think we might help?"
        titleClass="col-sm-8 col-sm-offset-2"
        tagline="We'd love to hear from you."
        taglineClass="col-sm-6 col-sm-offset-3"
      >
        <ServiceMap />
      </Hero>

      <div className="container">
        <div className="row">
          <div className="col-md-8 col-md-offset-2">
            <p className="lead">
              If you're looking for a service we didn't mention, send us a message and we'll do our
              best to help you out.
            </p>
          </div>
        </div>

        <div className="row">
          <div className="col-md-8 col-md-offset-2">
            <ContactForm />
          </div>
        </div>
      </div>

      <div className="super-container border">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-md-offset-2">
              <h3>Careers</h3>
              <p>
                We’re looking for hardworking and collaborative engineers to join our team. Whether
                you’re new to the industry or a veteran, specialist or generalist, we want to hear
                from you. <a href="mailto:hello@transpowertesting.com">Send us an email</a> with
                your resume and let us know where you’d be interested in working.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <address className="col-md-8 col-md-offset-2">
            <h3>TransPower Testing Inc.</h3>
            <p>
              52 Maxwell
              <br />
              Irvine, CA 92618
            </p>
            <p>
              <a href="mailto:hello@transpowertesting.com">hello@transpowertesting.com</a>
              <br />
              <a href="tel:+18008314959">800-831-4959</a>
            </p>
          </address>
        </div>
      </div>
    </main>
  );
}
