import CallToAction from '../components/CallToAction.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function UpsBatteryServices() {
  return (
    <>
      <main className="content">
        <Hero
          title="Comprehensive UPS battery testing."
          titleClass="col-sm-11"
          tagline="Effective and consistent maintenance and monitoring of your battery system."
          taglineClass="col-sm-11 col-sm-offset-1 col-md-11 col-md-offset-1"
        />

        <div className="container">
          <div className="row">
            <div className="col-sm-4 hidden-xs">
              <h2 className="h1 blue underline right">Batteries</h2>
            </div>
            <div className="col-sm-8">
              <p className="lead blue">
                Our battery maintenance contract works perfectly for clients who only require
                battery care. We provide our battery testing services for the following equipment:
              </p>
            </div>
          </div>
        </div>

        <div className="container">
          <ul className="row list-unstyled center uppercase uppercase-sp">
            <li className="col-sm-3">
              <Img name="batteries_ups.png" alt="Uninterruptible power supply" />
              <p className="h5">UPS</p>
            </li>
            <li className="col-sm-3">
              <Img name="batteries_light.png" alt="Emergency lights" />
              <p className="h5">Emergency lighting systems</p>
            </li>
            <li className="col-sm-3">
              <Img name="batteries_diesel.png" alt="Diesel generator" />
              <p className="h5">Diesel generators</p>
            </li>
            <li className="col-sm-3">
              <Img name="batteries_switch.png" alt="Switchgear" />
              <p className="h5">Switchgear</p>
            </li>
          </ul>
        </div>

        <div className="special">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img
                  name="battery_check.png"
                  className="responsive"
                  alt="Battery with battery health check device"
                />
              </div>
              <div className="col-md-7">
                <div className="restrict-width">
                  <h3 className="h4 uppercase bolder">Keep your batteries in check</h3>
                  <p className="lead">
                    Batteries aren’t cheap and won’t last forever, however, maintaining your
                    batteries properly will allow you to get the most life out of them.
                  </p>
                  <ul>
                    <li>One bad battery can compromise an entire string.</li>
                    <li>
                      Batteries damaged in shipping or manufacturing could have a leak damaging
                      other neighboring batteries.
                    </li>
                    <li>
                      Corrosion of the battery terminals is a common problem that can only be
                      detected with a visual inspection.
                    </li>
                    <li>
                      Early signs of corrosion can be easily treated, however, late stage corrosion
                      damage requires the damaged battery to be replaced.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img
                  name="battery_process.png"
                  className="responsive"
                  alt="Battery with test report"
                />
              </div>
              <div className="col-md-7">
                <div className="restrict-width">
                  <h3 className="h4 uppercase bolder">Our process</h3>
                  <p className="lead">
                    The purpose of our battery inspections is to make sure that any potential cause
                    of failure is inspected and caught before your system’s operation is
                    compromised. Our battery contract consists of the following:
                  </p>
                  <ul>
                    <li>
                      Batteries are inspected and tested consistently, leaving no possibility of
                      surprise malfunctions.
                    </li>
                    <li>
                      Start off each month with a visual inspection of each battery for signs of
                      damage or corrosion.
                    </li>
                    <li>
                      The UPS status is checked and the event log is examined for any alarms each
                      month.
                    </li>
                    <li>
                      A quarterly battery test that checks for the voltage and internal resistance.
                    </li>
                    <li>
                      A report with the results of each tested battery and recommendations each
                      quarter.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-5 hidden-xs hidden-sm">
                <Img
                  name="battery_replace.png"
                  className="responsive"
                  alt="Battery with recycle symbol"
                />
              </div>
              <div className="col-md-7">
                <div className="restrict-width">
                  <h3 className="h4 uppercase bolder">Replacing your batteries</h3>
                  <p className="lead">
                    Depending on the size of your system, the average life span for batteries tends
                    to vary between three to five years. When that time comes, we’ll help you
                    through the process of taking out the old batteries and installing the new ones.
                  </p>
                  <ul>
                    <li>
                      We work closely with several battery suppliers to get you the best priced
                      battery for your system as fast as possible.
                    </li>
                    <li>
                      We’ll take care of the purchasing, shipping, removal, recycling, and
                      installation.
                    </li>
                    <li>
                      New batteries are tested thoroughly to make sure what you receive is in
                      perfect shape and quality.
                    </li>
                    <li>
                      Old batteries are removed and recycled in an environmentally safe manner.
                    </li>
                  </ul>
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
