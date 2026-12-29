import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import UpsMaintenance from './pages/UpsMaintenance.jsx';
import UpsBatteryServices from './pages/UpsBatteryServices.jsx';
import UpsEmergencyResponse from './pages/UpsEmergencyResponse.jsx';
import UpsInstallation from './pages/UpsInstallation.jsx';
import ThreePhaseUps from './pages/ThreePhaseUps.jsx';
import SinglePhaseUps from './pages/SinglePhaseUps.jsx';
import UpsBatteries from './pages/UpsBatteries.jsx';
import DieselGenerators from './pages/DieselGenerators.jsx';
import Engineering from './pages/Engineering.jsx';
import Resources from './pages/Resources.jsx';
import MaintenanceOfUps from './pages/MaintenanceOfUps.jsx';
import MaintenanceOfBatteries from './pages/MaintenanceOfBatteries.jsx';
import Contact from './pages/Contact.jsx';
import Article from './pages/Article.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';
import { articlePath, articles } from './articles.js';

// `bodyClass` selects the page's header photo and layout in styles/main.css.
export const routes = [
  {
    path: '/',
    Component: Home,
    bodyClass: 'home',
    title: 'TransPower Testing Inc. | Uninterruptible power engineering',
    description:
      'A Californian engineering firm specialized in designing and servicing critical power systems for businesses and organizations in need of uninterruptible power.',
  },
  {
    path: '/power-engineering-firm',
    Component: About,
    bodyClass: 'about',
    title: 'Power engineering and UPS firm: Services and history, Orange County',
    description:
      'TransPower Testing Inc. is an engineering firm specialized in designing and servicing critical power systems since 1992 and is headquartered in Orange County, California.',
  },
  {
    path: '/ups-maintenance',
    Component: UpsMaintenance,
    bodyClass: 'ups',
    title: 'UPS, battery and uninterruptible power supply services California',
    description:
      'TransPower Testing Inc. provides 24/7 emergency response services, preventive battery maintenance, design and installation on power systems.',
  },
  {
    path: '/ups-battery-services',
    Component: UpsBatteryServices,
    bodyClass: 'battery',
    title: 'UPS Battery testing and maintenance services, California',
    description:
      'TransPower Testing Inc. provides battery testing services for uninterruptable power supplies, emergency lighting systems, diesel generators and switchgear.',
  },
  {
    path: '/ups-emergency-response',
    Component: UpsEmergencyResponse,
    bodyClass: 'emergency',
    title: 'UPS emergency response services 24/7, California',
    description:
      'We have been providing 24/7 emergency response services for over 20 years and we aren’t slowing down.',
  },
  {
    path: '/ups-installation-decommissioning',
    Component: UpsInstallation,
    bodyClass: 'installation',
    title: 'UPS installation and decommissioning',
    description:
      'Our experience isn’t just limited to testing and troubleshooting. We have installed and commissioned equipment for a variety of customers and we could do the same for you.',
  },
  {
    path: '/3-phase-ups-systems',
    Component: ThreePhaseUps,
    bodyClass: 'phase3',
    title: '3-phase UPS systems, California, Nevada',
    description:
      'With years of experience in power engineering, we can determine the system that best suits your needs.',
  },
  {
    path: '/single-phase-ups-systems',
    Component: SinglePhaseUps,
    bodyClass: 'phase1',
    title: 'Single-phase UPS systems, California',
    description:
      'We sell new and refurbished single phase UPS systems ranging from 420VA to 5kVA for medical appliances, servers, IDF’s and MDF’s, Telecom and more.',
  },
  {
    path: '/ups-batteries',
    Component: UpsBatteries,
    bodyClass: 'batteries',
    title: 'UPS batteries of high quality',
    description:
      'Because downtime is not an option for our customers, we’re used to replacing batteries at a moment’s notice.',
  },
  {
    path: '/diesel-generator-maintenance',
    Component: DieselGenerators,
    bodyClass: 'diesel',
    title: 'Diesel generator maintenance, California',
    description:
      'A diesel generator will keep your system online during extreme power interruptions caused by weather, power shortages, or any kind of accident resulting in a loss of utility power.',
  },
  {
    path: '/power-engineering-services',
    Component: Engineering,
    bodyClass: 'power',
    title: 'UPS Power engineering solutions California',
    description:
      'TransPower Testing Inc. provides power engineering services ranging from designing switchgear to testing Uninterruptible Power Supplies.',
  },
  {
    path: '/resources-ups-and-battery-maintenance',
    Component: Resources,
    bodyClass: 'resources',
    title: 'Learn about Uninterruptible Power: UPS Outlines and whitepapers',
    description:
      'We compiled our thoughts on UPS and battery maintenance to give you a better idea of what it takes to maintain your system and the aspects we prioritize.',
  },
  {
    path: '/maintenance-of-ups',
    Component: MaintenanceOfUps,
    bodyClass: 'resources',
    title: 'UPS maintenance California | TransPower Testing Inc.',
    description:
      'Every UPS consists of components that need to be replaced over time. This is a list of parts you should keep in mind and their associated lifespans.',
  },
  {
    path: '/maintenance-of-batteries',
    Component: MaintenanceOfBatteries,
    bodyClass: 'resources',
    title: 'Battery maintenance California | TransPower Testing Inc.',
    description:
      'An overview of UPS batteries and the factors that affect their life span: environment, temperature, cycling, storage, and maintenance.',
  },
  {
    path: '/contact-us',
    Component: Contact,
    bodyClass: 'contact',
    title: 'Contact TransPower Testing California, Los Angeles, Orange County, Irvine, San Diego',
    description:
      "TransPower Testing Inc. will do its best to help you out if you're looking for a service we didn't mention.",
  },
  ...articles.map((article) => ({
    path: articlePath(article),
    Component: () => <Article article={article} />,
    bodyClass: 'article',
    title: `${article.title} | TransPower Testing Inc.`,
    description: article.description,
    article,
  })),
  {
    path: '/privacy-policy',
    Component: Privacy,
    bodyClass: 'privacy',
    title: 'Privacy Policy | TransPower Testing Inc.',
    description: 'How the TransPower Testing Inc. website handles your information.',
  },
];

export const notFound = {
  Component: NotFound,
  bodyClass: 'not-found',
  title: 'Page not found | TransPower Testing Inc.',
  description: 'The page you are looking for could not be found.',
};

// Addresses used by the previous website. The build writes a redirect page for each of them so
// bookmarks and search results keep working.
export const redirects = {
  // Articles live in this folder, so give it a landing page too.
  '/resources/index.html': '/resources-ups-and-battery-maintenance',
  '/power-engineering-firm.php': '/power-engineering-firm',
  '/ups-maintenance.php': '/ups-maintenance',
  '/ups-battery-services.php': '/ups-battery-services',
  '/ups-emergency-response.php': '/ups-emergency-response',
  '/ups-installation-decommissioning.php': '/ups-installation-decommissioning',
  '/3-phase-ups-systems.php': '/3-phase-ups-systems',
  '/single-phase-ups-systems.php': '/single-phase-ups-systems',
  '/ups-batteries.php': '/ups-batteries',
  '/diesel-generator-maintenance.php': '/diesel-generator-maintenance',
  '/power-engineering-services.php': '/power-engineering-services',
  '/resources-ups-and-battery-maintenance.php': '/resources-ups-and-battery-maintenance',
  '/maintenance-of-ups.php': '/maintenance-of-ups',
  '/maintenance-of-bateries.php': '/maintenance-of-batteries',
  '/contact-us.php': '/contact-us',
  '/about.html': '/power-engineering-firm',
  '/ups.html': '/ups-maintenance',
  '/batteries.html': '/ups-battery-services',
  '/power.html': '/power-engineering-services',
  '/contact.html': '/contact-us',
  '/methods-ups-and-battery-maintenance.html': '/resources-ups-and-battery-maintenance',
  '/maintenance-of-bateries.html': '/maintenance-of-batteries',
};
