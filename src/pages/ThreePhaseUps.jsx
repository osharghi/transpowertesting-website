import ContactSection from '../components/ContactSection.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function ThreePhaseUps() {
  return (
    <main className="content">
      <Hero
        title="Reliable and robust 3-phase UPS systems."
        titleClass="col-sm-12"
        tagline="A wide selection of new, used, and refurbished 3-phase UPS systems."
        taglineClass="col-sm-11 col-sm-offset-1 col-md-10 col-md-offset-1"
      />

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 className="light center underline-lg">
              UPS maintenance for systems ranging from 15 to 1000KVA
            </h2>
          </div>
          <div className="col-md-10 col-md-offset-1">
            <p className="lead center">
              Let us help you find the right UPS and manufacturer that meets your needs. We keep
              used and refurbished UPS’s in our shop for customers who are looking to acquire
              systems in a specific price range. We’ll handle the delivery, installation, and
              integration of the UPS into your electrical system.
            </p>
          </div>
        </div>
      </div>

      <div className="super-container border">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <h3 className="blue light">3-Phase UPS systems</h3>
              <p className="text-columns">
                With years of experience in power engineering, we can determine the system that best
                suits your needs. Not sure where to start? We can visit your facility, measure your
                load, and help you find the system that will meet your demands. We are brand neutral
                and always recommend systems that best fit our customers’ specifications. All used
                and refurbished UPS’s we sell are tested thoroughly and come with a TransPower
                warranty in case any problems arise.
              </p>
              <p>&nbsp;</p>
              <div className="row">
                <div className="col-sm-6">
                  <Img name="logo__se_emerson.png" alt="Emerson" width="250" />
                  <p>
                    Emerson is known for designing UPS solutions that meet the challenges of dynamic
                    data centers. Eco friendly Emerson systems help you reduce operating expenses
                    and energy costs by providing UPS solutions with flexible configurations and
                    scalable capacities. The tested and proven designs of Emerson UPS systems ensure
                    that you obtain highly efficient protection without losing uptime.
                  </p>
                </div>
                <div className="col-sm-6">
                  <Img name="logo__se_toshiba.png" alt="Toshiba" width="250" />
                  <p>
                    The Toshiba Power Electronics division produces a versatile series of
                    single-phase and three-phase UPS solutions and accessories known for outstanding
                    performance and reliability. Known for their innovative technology, superior
                    quality, and unmatched reliability, Toshiba provides both 3-Phase single module
                    and parallel module systems. Toshiba uses state of the art design and
                    construction to provide industry leading UPS products.
                  </p>
                </div>
                <div className="col-sm-6">
                  <Img name="logo__se_apc.png" alt="APC by Schneider Electric" width="250" />
                  <p>
                    APC has led the industry with their development of reliable power products and
                    their UPS’s are known for their redundancy and scalability qualities. Customers
                    use APC UPS’s for their computers, servers, data centers and other facility
                    applications. After receiving hundreds of awards worldwide, APC is recognized
                    for its reliable solutions and business performance.
                  </p>
                </div>
                <div className="col-sm-6">
                  <Img name="logo__se_eaton.png" alt="EATON" width="250" />
                  <p>
                    With more than 40 years of outstanding performance, deep knowledge, and nonstop
                    power innovation, Eaton’s UPS line is highly praised by users and industry
                    experts, ranking them as one of the top UPS manufacturers. Eaton UPS’s are
                    designed and manufactured to provide high quality back up power for
                    workstations, networks and servers, and data centers.
                  </p>
                </div>
                <div className="col-sm-6">
                  <Img name="logo__se_mitsubishi.png" alt="Mitsubishi Electric" width="250" />
                  <p>
                    Mitsubishi is renowned for their manufacturing of high quality UPS equipment and
                    is constantly delivering innovative solutions and features. With cutting edge
                    technology, energy efficient systems, and dedication to providing outstanding
                    support services for customers, Mitsubishi is a brand you can rely on.
                  </p>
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
