import { EMAIL, PHONE, PHONE_HREF } from '../site.js';

export default function Privacy() {
  return (
    <main className="content">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-md-offset-1">
            <h1>Privacy Policy</h1>
            <h3>Information you send us</h3>
            <p>
              When you use our contact form, we receive the name, email address, phone number, and
              message you enter. We use this information to respond to you. The form may be
              delivered to us through a third-party form service, which processes your message on
              our behalf.
            </p>
            <h3>Information collected automatically</h3>
            <p>
              This website does not use analytics or advertising trackers. It is hosted on GitHub
              Pages, and GitHub may log technical information such as your IP address for security
              purposes. The map on our contact page is loaded from OpenStreetMap, which receives
              your IP address when the map is displayed.
            </p>
            <h3>Links to other websites</h3>
            <p>
              Our website links to other websites that have their own privacy practices. We are not
              responsible for their content or policies.
            </p>
            <h3>Questions</h3>
            <p>
              To ask about your information or request that we delete it, email us at{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={PHONE_HREF}>{PHONE}</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
