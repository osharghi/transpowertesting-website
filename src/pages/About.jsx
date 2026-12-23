import { Link } from 'react-router';
import CallToAction from '../components/CallToAction.jsx';
import Hero from '../components/Hero.jsx';
import Img from '../components/Img.jsx';

export default function About() {
  return (
    <>
      <main className="content">
        <Hero
          title="A different type of engineering firm."
          titleClass="col-sm-10 col-sm-offset-1"
          tagline="We aren't just engineers; We’re a team devoted to quality."
          taglineClass="col-sm-10 col-sm-offset-1 col-md-8 col-md-offset-2"
        />

        <div className="container">
          <h2 className="center underline">Our history</h2>
          <p className="text-columns">
            TransPower Testing Inc. (TPT) began out of a family garage in Orange County in 1992. The
            goal from the day of its inception was to provide quality engineering services, around
            the clock. After two decades, that goal remains the same. TPT was formed on a foundation
            of industrial power engineering experience acquired from companies like GE over a span
            of 20 years. Initially, our focus had been power generation and controls, but over time,
            the needs of our customers led us into critical power systems of some of the most
            advanced technological companies and organizations in the country under the same
            founding management.
            <br />
            <br />
            We’re headquartered in Orange County, California and our UPS services can be found in
            both Northern and Southern California, Nevada, and Hawaii.
          </p>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-sm-4">
              <div className="boxed">
                <Img name="services_ups.png" alt="Uninterruptible Power Supply" />
                <h3>UPS</h3>
                <p>Look at an overview of our UPS background and services.</p>
                <p>
                  <Link to="/ups-maintenance">learn more &rsaquo;</Link>
                </p>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="boxed">
                <Img name="services_battery.png" alt="Battery with leads" />
                <h3>Batteries</h3>
                <p>Got batteries? Get the details of our battery services.</p>
                <p>
                  <Link to="/ups-battery-services">learn more &rsaquo;</Link>
                </p>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="boxed">
                <Img name="services_engineer.png" alt="Laptop running engineering software" />
                <h3>Engineering</h3>
                <p>Take a look at our variety of power engineering services.</p>
                <p>
                  <Link to="/power-engineering-services">learn more &rsaquo;</Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="super-container border grey-bg">
          <div className="container">
            <h2 className="center underline">Our beliefs</h2>
            <p className="text-columns">
              We pride ourselves on being an agile company that moves quickly to take care of our
              clients’ needs. Whether we’re on the field or in the office, our top priority is
              always the same - making sure our clients are happy and confident with the services we
              provide. Today, we still provide services for the same customers that gave us a chance
              when we first started up our business over 20 years ago, which we believe is
              representative of the quality of our people and work. Our team consists of caring
              problem solvers who can’t walk away from an issue until the root of the problem is
              resolved. This is the fundamental trait that our company is and will continue to be
              built upon. We work hard to make sure our employees are trained to handle any UPS
              issues they may encounter on the field, however, finding individuals with the same
              work ethic and attention to detail we’ve adopted at TransPower Testing is what we
              believe to be most vital to our growth and success.
            </p>
          </div>
        </div>

        <div className="container center">
          <h2 className="center underline">Company information</h2>
          <h3 className="h4">Headquarters</h3>
          <p>
            <small>52 Maxwell, Irvine, CA 92618</small>
          </p>
          <p>&nbsp;</p>
          <h3 className="h4">TransPower Testing Service Locations</h3>
          <p>&nbsp;</p>
          <div className="row">
            <div className="col-sm-4 col-md-2 col-md-offset-2">
              <Img name="location_hawaii.png" alt="State of Hawaii" />
              <h5>Hawaii</h5>
              <p>
                <small>Honolulu</small>
              </p>
            </div>
            <div className="col-sm-4">
              <Img name="location_california.png" alt="State of California" />
              <h5>California</h5>
              <p>
                <small>
                  Orange County, San Diego
                  <br />
                  Los Angeles, San Francisco
                </small>
              </p>
            </div>
            <div className="col-sm-4 col-md-2">
              <Img name="location_nevada.png" alt="State of Nevada" />
              <h5>Nevada</h5>
              <p>
                <small>Las Vegas</small>
              </p>
            </div>
          </div>
        </div>
      </main>
      <CallToAction text="Let us help you find the right solution" button="Get in touch" />
    </>
  );
}
