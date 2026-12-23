import CallToAction from '../components/CallToAction.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function Engineering() {
  return (
    <>
      <main className="content">
        <Hero
          title="Accepting all power engineering challenges."
          titleClass="col-sm-12 col-sm-offset-0"
          tagline="The right skills and solutions under one roof."
          taglineClass="col-sm-10 col-sm-offset-1 col-md-8 col-md-offset-2"
        />

        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <p className="lead blue center underline">
                We like to think of ourselves as an engineering powerhouse with a multitude of
                capabilities that cover all the bases when it comes to design and testing.
              </p>
            </div>
          </div>
        </div>

        <div className="super-container border blue-bg">
          <div className="container">
            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img
                  name="power_design.png"
                  className="responsive"
                  alt="Desktop computer running engineering software"
                />
              </div>
              <div className="col-md-7">
                <h3>Design</h3>
                <p>
                  We’ve been involved in design projects that range from data center facilities to
                  co-generation systems. For our data center customers, we’ve designed UPS battery
                  systems and power distribution units. For our customers with co-generation
                  systems, we’ve designed a variety of switchgear to provide capabilities such as
                  power selection and isolation. We’ve also designed relay panels to give customers
                  control and protection.
                </p>
                <div className="row">
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>Switchgear</li>
                      <li>Substation</li>
                      <li>Relay panels</li>
                    </ul>
                  </div>
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>Data center critical facility</li>
                      <li>Power Generation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="super-container border blue-bg dark">
          <div className="container">
            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img name="power_testing.png" className="responsive" alt="Laptop with multimeter" />
              </div>
              <div className="col-md-7">
                <h3>Testing</h3>
                <p>
                  Our testing and preventive maintenance services are effective measures in ensuring
                  the reliability of your critical systems. We scrutinize all electrical equipment
                  while conducting our preventive maintenance to make sure your system is healthy
                  and properly maintained. Tools, like our high current injector, allow us to
                  thoroughly test the settings and capabilities of your equipment.
                </p>
                <div className="row">
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>Circuit Breakers</li>
                      <li>Protective Relays</li>
                      <li>Generator & ATS</li>
                      <li>Facility and systems critical</li>
                    </ul>
                  </div>
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>Uninterruptible power supply</li>
                      <li>Emergency Lighting System</li>
                      <li>Batteries</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="super-container border blue-bg darker">
          <div className="container">
            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img name="power_services.png" className="responsive" alt="Tablet and clipboard" />
              </div>
              <div className="col-md-7">
                <h3>Services</h3>
                <p>
                  We provide a variety of services interrelated to our design and testing work such
                  as IR scanning, coordination studies, and load bank testing. When it comes to
                  parts, we always help our customers find what they’re looking for such as
                  batteries, circuit breakers, relays, and more. Our close relationship with other
                  vendors and suppliers gives us a vast network to find what you need.
                </p>
                <div className="row">
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>Breaker retrofitting</li>
                      <li>AutoCAD drawings</li>
                      <li>Arc flash survey</li>
                      <li>Coordination study</li>
                    </ul>
                  </div>
                  <div className="col-xs-6">
                    <ul className="checks">
                      <li>IR survey</li>
                      <li>Load bank</li>
                      <li>Parts</li>
                      <li>Battery replacement</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <CallToAction text="Let us help you find the right solution" button="Get in touch" />
    </>
  );
}
