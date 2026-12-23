import ContactSection from '../components/ContactSection.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function DieselGenerators() {
  return (
    <main className="content">
      <Hero
        title="Complete generator maintenance."
        titleClass="col-sm-10"
        tagline="Emergency and standby diesel generator maintenance."
        taglineClass="col-sm-11 col-sm-offset-1 col-md-8 col-md-offset-3"
      />

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 className="light center underline-lg">
              Full generator system preventive maintenance
            </h2>
          </div>
          <div className="col-md-10 col-md-offset-1">
            <p className="center">
              While a UPS will provide you with temporary power during a quick outage, a generator
              will keep your system online during extreme power interruptions caused by weather,
              power shortages, or any kind of accident resulting in a loss of utility power. Make
              sure your generator is ready to go for the next outage by maintaining it regularly.
            </p>
          </div>
        </div>
      </div>

      <div className="super-container border">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <h3 className="blue light">Keep Your Generators Healthy and Prepared</h3>
              <p className="text-columns">
                The lack of proper maintenance is the number one cause for generators not starting
                up. We provide complete and consistently scheduled generator maintenance services
                for military bases, hospitals, databases, corporations, and more. Brands that we
                typically work with include Caterpillar, Cummins, and Kohler. With so many moving
                components, a generator needs to be tested and maintained regularly, especially if
                your system is not enclosed.
              </p>
              <div className="row">
                <div className="col-xs-4">
                  <Img name="logo_caterpillar.png" alt="Caterpillar" />
                </div>
                <div className="col-xs-4">
                  <Img name="logo_cummins.png" alt="Cummins" />
                </div>
                <div className="col-xs-4">
                  <Img name="logo_kohler.png" alt="Kohler" />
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
