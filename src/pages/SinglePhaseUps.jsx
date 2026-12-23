import ContactSection from '../components/ContactSection.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function SinglePhaseUps() {
  return (
    <main className="content">
      <Hero
        title="Reliable single-phase UPS systems."
        titleClass="col-sm-10 col-sm-offset-1"
        tagline="Truly Uninterruptible Double-Conversion Single Phase UPS systems."
        taglineClass="col-sm-12 col-md-10 col-md-offset-2"
      />

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 className="light center underline-lg">
              Single phase tower and rack mount UPS systems
            </h2>
          </div>
          <div className="col-md-10 col-md-offset-1">
            <p className="center">
              For over 20 years, we have been helping small and large businesses acquire, set up,
              and maintain uninterruptible power systems for their critical equipment. In that time,
              we have grown close with UPS manufacturers and battery suppliers, allowing us to get
              the most competitive prices for our customers when it comes to equipment, parts, and
              services.
            </p>
          </div>
        </div>
      </div>

      <div className="super-container border">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <h3 className="blue light">Truly Double-Conversion Single Phase UPS Systems</h3>
              <p className="text-columns">
                We sell new and refurbished single phase UPS systems ranging from 420VA to 5kVA for
                medical appliances, servers, IDF’s and MDF’s, Telecom and more. If you’re interested
                in a single phase UPS system, we’re happy to give you some guidance to find the
                solution that best fits your needs. We can install the system and integrate it into
                your application and provide you with a comprehensive and economical maintenance
                plan to make sure your batteries are always healthy. Send us an email or give us a
                call for a quote.
              </p>
              <div className="row">
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_emerson.png" alt="Emerson" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_toshiba.png" alt="Toshiba" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_mitsubishi.png" alt="Mitsubishi Electric" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_apc.png" alt="APC by Schneider Electric" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_eaton.png" alt="EATON" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactSection />
    </main>
  );
}
