import { Link } from 'react-router';
import ContactSection from '../components/ContactSection.jsx';
import Img from '../components/Img.jsx';
import Tabs, { Tab } from '../components/Tabs.jsx';

export default function Home() {
  return (
    <main className="content">
      <div className="container">
        <h1>
          We’re a power engineering firm with a focus in designing and servicing critical power
          systems for businesses and organizations in need of uninterruptible power.
        </h1>
      </div>

      <div className="container-fluid header-img"></div>

      <footer className="container center">
        <Link to="/power-engineering-firm" className="btn">
          <div>Learn more about our services</div>
        </Link>
      </footer>

      <div className="super-container blue-bg">
        <div className="container">
          <Tabs>
            <Tab id="ups" label="UPS Systems">
              <h3 className="h4 blue">Uninterruptible Power Supplies</h3>
              <p>
                For over 20 years, we have assisted customers with all their UPS needs, regardless
                of the brand or size of their equipment. Over time, we have developed a close
                relationship with all manufacturers while constantly training our technicians to
                assist our customers with any need. Whether you have a data center, some critical
                medical equipment, or a communication facility, we can help you find the system you
                need and maintain it over the years.
              </p>
              <div className="row">
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_apc.png" alt="APC by Schneider Electric" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_eaton.png" alt="EATON" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_emerson.png" alt="Emerson" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_mge.png" alt="MGE UPS Systems" />
                </div>
              </div>
              <div className="row">
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_powerware.png" alt="Powerware UPS" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_toshiba.png" alt="Toshiba" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_liebert.png" alt="Liebert" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_mitsubishi.png" alt="Mitsubishi Electric" />
                </div>
              </div>
            </Tab>
            <Tab id="batteries" label="Batteries">
              <h3 className="h4 blue">UPS and Emergency Lighting System Batteries</h3>
              <p>
                Without healthy batteries, your UPS system could fail when you need it the most,
                leaving your critical equipment vulnerable to outages. The only way to warrant the
                health of your batteries is to test them consistently. We have been testing,
                purchasing, replacing, and recycling UPS batteries for our customers for decades and
                have mastered the ins-and-outs. We also provide and maintain batteries for
                generators, turbines, switchgear, and emergency lighting systems.
              </p>
              <p>
                With our strong and long lasting relationship with multiple battery suppliers, we
                can get you the most competitively priced batteries for your system. We provide our
                customers with only the best and newest batteries on the market and have shipped to
                locations all over the country. Every batch of batteries we provide is inspected and
                tested before being installed into a system. Regardless of your location, we will
                find a way to get you what you need.
              </p>
              <div className="row">
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_enersys.png" alt="Enersys" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_yuasa.png" alt="Yuasa" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_cd.png" alt="C&D Technologies" />
                </div>
                <div className="col-xs-6 col-sm-3">
                  <Img name="logo_fiamm.png" alt="FIAMM" />
                </div>
              </div>
            </Tab>
            <Tab id="generators" label="Generators &amp; ATS's">
              <h3 className="h4 blue">Generators and ATS’s</h3>
              <p>
                One flaw can prevent your generator from starting up when you experience an outage.
                That is why customers have us maintain their generators and automatic transfer
                switches (ATS’s) to make sure their system is fully functional and ready to go. With
                so many moving parts, a generator has a wide range of components that need to be
                tested and maintained such as batteries, starters, oil and other fluids, filters and
                much more. The NFPA and ATS manufacturers advise that ATS’s be tested on a monthly
                basis by toggling between the normal operating position to the emergency generator
                position. We also maintain ATS’s for switchgear applications.
              </p>
              <p>
                Our background in electrical engineering and decades of experience has us equipped
                to maintain your entire emergency electrical system. Customers with extremely
                critical facilities have continued to trust us with the maintenance of their
                generators and ATS’s. Besides our maintenance services, we have also designed,
                integrated, and commissioned generators in complex co-generation facilities.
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
            </Tab>
            <Tab id="elp" label="ELP Systems">
              <h3 className="h4 blue">Emergency Lighting Systems</h3>
              <p>
                Similar to our UPS services, we provide maintenance for emergency lighting systems.
                Like a UPS, if the batteries for your emergency lighting system are in poor
                condition, your system will not operate in an outage, resulting in a potentially
                dangerous situation for individuals in your facility. We provide comprehensive
                battery maintenance plans for our customers with emergency lighting systems that
                include testing, inspections, and replacement. When complex critical issues arise,
                we’ll work with the manufacturer to get your system back online. Corporations,
                hospitals, and the government have trusted us with maintaining their emergency
                lighting and critical backup systems for years.
              </p>
              <p>
                Laws require facilities to perform a 30-second test every month and a 90-minute
                annual test by cutting power to the facility to simulate an emergency outage.
                Facilities with emergency lighting systems that fail audits by OSHA could be slapped
                with hefty fines.
              </p>
              <div className="row">
                <div className="col-xs-4">
                  <Img name="logo_myers.png" alt="Myers Power Products" />
                </div>
                <div className="col-xs-4">
                  <Img name="logo_isolite.png" alt="Isolite" />
                </div>
                <div className="col-xs-4">
                  <Img name="logo_duallite.png" alt="Duallite" />
                </div>
              </div>
            </Tab>
          </Tabs>
        </div>
      </div>
      <div id="lighting" className="container">
        <div className="row">
          <div className="col-xs-6 right blue uppercase bolder small">
            Service you can depend on.
          </div>
          <div className="col-xs-6 blue uppercase bolder small">People you can rely on.</div>
        </div>
      </div>

      <div id="hero">
        <div className="container">
          <div className="row top-circuit"></div>
          <div className="row">
            <div className="col-xs-10 col-xs-offset-1 col-sm-6 col-sm-offset-3 col-md-4 col-md-offset-4 box">
              Our UPS maintenance plans are comprehensive, flexible, and adjustable to meet your
              specific needs. We maintain all UPS’s regardless of manufacturer or system rating.
            </div>
          </div>

          <div className="circuit">
            <div className="row">
              <div className="col-xs-10 col-xs-offset-1 col-sm-5 col-sm-offset-7">
                <p className="uppercase underblock">Total UPS maintenance</p>
                <p className="h4">Your needs are our priority.</p>
              </div>
            </div>
            <div className="row small">
              <div className="col-xs-10 col-xs-offset-1 col-sm-6 col-sm-offset-0 col-md-5">
                <h5>UPS System Maintenance</h5>
                <p>Our maintenance plan covers system components and batteries.</p>
                <h5>Emergency Servicing</h5>
                <p>
                  Our maintenance plan guarantees a 4-hour response time to any emergency call in
                  Southern California.
                </p>
                <h5>Battery Replacement</h5>
                <p>
                  We’ll purchase, replace, and install new UPS batteries and recycle your old UPS
                  batteries.
                </p>
              </div>
              <div className="col-xs-10 col-xs-offset-1 col-sm-6 col-sm-offset-0 col-md-5 col-md-offset-2">
                <h5>System Design and Installation</h5>
                <p>Our electrical engineers can help you find and install the system you need.</p>
                <h5>Commissioning</h5>
                <p>Using load banks, our team of engineers can help test your UPS system.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ContactSection />
    </main>
  );
}
