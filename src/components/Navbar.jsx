import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { PHONE, PHONE_HREF } from '../site.js';
import Img from './Img.jsx';

const MENU = [
  { label: 'Home', to: '/', className: 'navbar-home' },
  { label: 'About', to: '/power-engineering-firm' },
  {
    label: 'UPS Solutions',
    items: [
      { label: 'UPS Maintenance', to: '/ups-maintenance' },
      { label: 'UPS Battery Maintenance', to: '/ups-battery-services' },
      { label: '24/7 UPS Emergency Response', to: '/ups-emergency-response' },
      { label: 'UPS Installation and Decommissioning', to: '/ups-installation-decommissioning' },
    ],
  },
  {
    label: 'UPS Products',
    items: [
      { label: "3-Phase UPS's", to: '/3-phase-ups-systems' },
      { label: "Single Phase UPS's", to: '/single-phase-ups-systems' },
      { label: 'UPS Batteries', to: '/ups-batteries' },
    ],
  },
  { label: 'Diesel PM', to: '/diesel-generator-maintenance' },
  { label: 'Engineering', to: '/power-engineering-services' },
  { label: 'Resources', to: '/resources-ups-and-battery-maintenance' },
  { label: 'Contact', to: '/contact-us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const current = pathname.replace(/(.)\/$/, '$1');

  const classes = (item) => {
    const active =
      item.to === current ||
      (item.label === 'Resources' && current.startsWith('/resources/')) ||
      item.items?.some((child) => child.to === current);
    return [item.className, active && 'active'].filter(Boolean).join(' ') || undefined;
  };

  return (
    <nav className="navbar">
      <div className="container-fluid">
        <div className="navbar-header">
          <button
            type="button"
            className="navbar-toggle"
            aria-expanded={open}
            aria-controls="navbar"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
          <Link className="navbar-brand" to="/">
            <Img name="logo.png" alt="TransPower Testing Inc. logo" />
          </Link>
        </div>
        <div
          id="navbar"
          className={open ? 'navbar-collapse collapse in' : 'navbar-collapse collapse'}
        >
          <ul className="nav navbar-nav navbar-right">
            {MENU.map((item) => (
              <li key={item.label} className={classes(item)}>
                {item.items ? (
                  <>
                    <a role="button" tabIndex={0} aria-haspopup="true">
                      {item.label}
                    </a>
                    <ul>
                      {item.items.map((child) => (
                        <li key={child.to} className={classes(child)}>
                          <Link to={child.to}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link to={item.to}>{item.label}</Link>
                )}
              </li>
            ))}
            <li role="separator" className="navbar-divider"></li>
            <li>
              <a href={PHONE_HREF} title="Call us now!" aria-label={`Call us at ${PHONE}`}>
                <span>{PHONE}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
