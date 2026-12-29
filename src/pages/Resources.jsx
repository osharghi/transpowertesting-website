import { Link } from 'react-router';
import CallToAction from '../components/CallToAction.jsx';
import Hero from '../components/Hero.jsx';
import { articlePath, articles, formatDate } from '../articles.js';

// Outside links. Checked December 2026.
const furtherReading = [
  {
    topic: 'UPS basics',
    links: [
      {
        title: 'The Different Types of UPS Systems',
        source: 'Schneider Electric',
        url: 'https://www.se.com/us/en/download/document/SPD_SADE-5TNM3Y_EN/',
      },
      {
        title: 'Purchasing Energy-Efficient Uninterruptible Power Supplies',
        source: 'U.S. Department of Energy',
        url: 'https://www.energy.gov/cmei/femp/purchasing-energy-efficient-uninterruptible-power-supplies',
      },
    ],
  },
  {
    topic: 'UPS maintenance',
    links: [
      {
        title: 'A Checklist for Testing and Maintaining UPS Systems',
        source: 'FacilitiesNet',
        url: 'https://www.facilitiesnet.com/powercommunication/article/A-Checklist-for-Testing-Maintaining-Uninterruptible-Power-Supplies--11987',
      },
      {
        title: 'Maintenance for UPS and Generators',
        source: 'FacilitiesNet',
        url: 'https://www.facilitiesnet.com/powercommunication/article/Maintenance-for-UPS-and-Generators--18671',
      },
      {
        title: 'How to Maintain and Test UPS Systems',
        source: 'EC&M',
        url: 'https://www.ecmweb.com/content/article/20888675/how-to-maintain-and-test-ups-systems',
      },
      {
        title: 'Preventive Maintenance Strategy for Data Centers, PDF',
        source: 'Schneider Electric',
        url: 'https://download.se.com/files?p_Doc_Ref=SPD_DBOY-73VLPT_EN&p_File_Name=DBOY-73VLPT_R1_EN.pdf&p_enDocType=White+Paper',
      },
    ],
  },
  {
    topic: 'UPS batteries',
    links: [
      {
        title: 'What Is the Expected Life of My APC UPS Battery?',
        source: 'Schneider Electric',
        url: 'https://www.se.com/us/en/faqs/FA158934/',
      },
      {
        title: 'UPS Battery Maintenance 101',
        source: 'EC&M',
        url: 'https://www.ecmweb.com/maintenance-repair-operations/article/20899901/ups-battery-maintenance-101',
      },
      {
        title: 'UPS Maintenance Strategies: Battery Tasks by Month and Year',
        source: 'FacilitiesNet',
        url: 'https://www.facilitiesnet.com/powercommunication/article/UPS-Maintenance-Strategies--13559',
      },
    ],
  },
  {
    topic: 'Backup generators',
    links: [
      {
        title: 'Generator Testing and Maintenance for Health Care Facilities',
        source: 'Health Facilities Management',
        url: 'https://www.hfmmagazine.com/articles/4461-complying-with-inspection-testing-and-maintenance-for-electrical-systems',
      },
      {
        title: 'Emergency Generator Permits and Limits',
        source: 'South Coast AQMD',
        url: 'https://www.aqmd.gov/home/permits/emergency-generators',
      },
    ],
  },
];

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
                These guides from manufacturers, trade magazines and government agencies cover UPS
                systems, batteries and generators:
              </p>
              {furtherReading.map((group) => (
                <section key={group.topic}>
                  <h3>{group.topic}</h3>
                  <ul>
                    {group.links.map((link) => (
                      <li key={link.url}>
                        <a href={link.url}>{link.title}</a> ({link.source})
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </main>
      <CallToAction text="Let us help you find the right solution" button="Get in touch" />
    </>
  );
}
