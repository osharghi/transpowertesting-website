import { Link } from 'react-router';
import CallToAction from '../components/CallToAction.jsx';
import Hero from '../components/Hero.jsx';
import { articlePath, articles, formatDate } from '../articles.js';

export default function Resources() {
  return (
    <>
      <main className="content">
        <Hero
          title="Learn more about your UPS system."
          titleClass="col-sm-10 col-sm-offset-1"
          tagline="Outlines and white papers at your fingertips."
          taglineClass="col-sm-10 col-sm-offset-1 col-md-8 col-md-offset-2"
        />

        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              {articles.length > 0 && (
                <section className="article-list">
                  <h2 className="center underline">Latest articles</h2>
                  {articles.map((article) => (
                    <article key={article.slug}>
                      <h3>
                        <Link to={articlePath(article)}>{article.title}</Link>
                      </h3>
                      <p className="article-date">
                        <time dateTime={article.date}>{formatDate(article.date)}</time>
                      </p>
                      <p>
                        {article.description}{' '}
                        <Link to={articlePath(article)} className="read-more">
                          Read more…<span className="sr-only"> about {article.title}</span>
                        </Link>
                      </p>
                    </article>
                  ))}
                </section>
              )}
              <h2 className="center underline">Want to learn more?</h2>
              <p>
                We compiled our thoughts on UPS and battery maintenance to give you a better idea of
                what it takes to maintain your system and the aspects we prioritize.
              </p>
              <ul>
                <li>
                  <Link to="/maintenance-of-ups">UPS Maintenance</Link>
                </li>
                <li>
                  <Link to="/maintenance-of-batteries">Battery Maintenance</Link>
                </li>
              </ul>
              <p>
                Further information regarding UPS and battery maintenance can be found in the links
                below:
              </p>
              <ul>
                <li>
                  <a href="http://www.eaton.com/ecm/groups/public/@pub/@eaton/@corp/documents/content/pct_1548681.pdf">
                    EATON UPS Basics
                  </a>
                </li>
                <li>
                  <a href="http://www.apcmedia.com/salestools/VAVR-9MNSWC/VAVR-9MNSWC_R0_EN.pdf?sdirect=true">
                    Schneider Electric Single Phase UPS Management
                  </a>
                </li>
                <li>
                  <a href="http://www.datacenterjournal.com/tips-ups-maintenance/">
                    7 Tips For UPS Maintenance
                  </a>
                </li>
                <li>
                  <a href="http://electrical-engineering-portal.com/maintenance-for-ups-systems">
                    Maintenance For UPS Systems
                  </a>
                </li>
                <li>
                  <a href="http://www.qpsolutions.net/2015/06/5-ways-ups-preventative-maintenance-extends-your-equipments-life/">
                    5 Ways UPS Preventive Maintenance Extends Your Equipment’s Life
                  </a>
                </li>
                <li>
                  <a href="http://static.schneider-electric.us/docs/Electrical%20Distribution/Services/1910DB1303.pdf">
                    Schneider Electric: Scopes Of Work For Electrical Maintenance
                  </a>
                </li>
                <li>
                  <a href="http://ecmweb.com/ops-amp-maintenance/ups-battery-maintenance-101">
                    UPS Battery Maintenance 101
                  </a>
                </li>
                <li>
                  <a href="http://ecmweb.com/content/how-maintain-and-test-ups-systems">
                    How To Maintain And Test UPS Systems
                  </a>
                </li>
                <li>
                  <a href="http://energy.gov/sites/prod/files/2016/05/f31/Battery%20Chargers%20TP%20Final%20Rule.pdf">
                    Department Of Energy: Test Procedure For Battery Chargers
                  </a>
                </li>
                <li>
                  <a href="http://energy.gov/sites/prod/files/2016/04/f31/Uninterruptible%20Power%20Supply%20Test%20Procedure%20NOPR_0.pdf">
                    Department Of Energy: Test Procedure For Uninterruptible Power Supplies
                  </a>
                </li>
                <li>
                  <a href="http://www.apc.com/us/en/faqs/FA158934/">
                    APC: What Is The Expected Life Of My APC UPS Battery
                  </a>
                </li>
                <li>
                  <a href="http://tldp.org/HOWTO/UPS-HOWTO/maintaining.html">
                    UPS: How To Maintain
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <CallToAction text="Let us help you find the right solution" button="Get in touch" />
    </>
  );
}
