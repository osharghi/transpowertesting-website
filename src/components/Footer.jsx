import { useEffect, useState } from 'react';
import { Link } from 'react-router';

export default function Footer() {
  // Starts with the year the site was built, so it matches the prerendered HTML, then updates.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="container-fluid copyright">
      <p>
        Copyright © {year} TransPower Testing Inc. All Rights Reserved.{' '}
        <Link to="/privacy-policy">Privacy Policy</Link>
      </p>
    </footer>
  );
}
