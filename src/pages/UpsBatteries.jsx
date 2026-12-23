import ContactSection from '../components/ContactSection.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function UpsBatteries() {
  return (
    <main className="content">
      <Hero
        title="Superior performance UPS batteries."
        titleClass="col-sm-11"
        tagline="UPS batteries of all shapes, sizes, and manufacturers."
        taglineClass="col-sm-11 col-sm-offset-1 col-md-10 col-md-offset-2"
      />

      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2 className="light center underline-lg">
              Quality batteries to backup your critical operations
            </h2>
          </div>
          <div className="col-md-10 col-md-offset-1">
            <p className="center">
              With our extensive experience in UPS maintenance, we’re intimately familiar with a
              wide range of battery models and manufacturers. We know the life span of each battery
              model along with the subtle pros and cons you can only learn through 20 years of hands
              on battery testing experience.
            </p>
          </div>
        </div>
      </div>

      <div className="super-container border">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <h3 className="blue light">UPS batteries charged and ready to go</h3>
              <p className="text-columns">
                Because downtime is not an option for our customers, we’re used to replacing
                batteries at a moment’s notice. Our customers know that we have the battery
                replacement process streamlined and mastered, leaving them with one less thing to
                worry about. When a vulnerable battery is identified in one of our customer's UPS
                systems, it becomes our priority to get it replaced immediately. That’s why we have
                new spare batteries on charge in our shop at all times, enabling us to bypass going
                through a supplier.
              </p>
              <div className="row">
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_cd.png" alt="C&D Technologies" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_yuasa.png" alt="Yuasa" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_enersys.png" alt="Enersys" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_fiamm.png" alt="FIAMM" />
                </div>
                <div className="col-xs-6 col-sm-4">
                  <Img name="logo_deka.png" alt="Deka Batteries" />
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
