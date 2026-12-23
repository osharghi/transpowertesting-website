import { Link } from 'react-router';

export default function NotFound() {
  return (
    <main className="content">
      <div className="container center">
        <h1>Page not found</h1>
        <p className="lead">Sorry, the page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className="btn">
          <div>Back to home</div>
        </Link>
      </div>
    </main>
  );
}
