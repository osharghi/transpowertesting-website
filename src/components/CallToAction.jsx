import { Link } from 'react-router';

export default function CallToAction({ text, button }) {
  return (
    <footer className="container-fluid call-to-action">
      <div className="row">
        <div className="leftside col-md-1 col-lg-2 hidden-xs hidden-sm"></div>
        <div className="main col-md-10 col-lg-8">
          {text}{' '}
          <Link to="/contact-us" className="btn btn-inverse">
            <div>{button}</div>
          </Link>
        </div>
        <div className="rightside col-md-1 col-lg-2 hidden-xs hidden-sm"></div>
      </div>
    </footer>
  );
}
