import { Link } from 'react-router';
import CallToAction from '../components/CallToAction.jsx';
import { formatDate } from '../articles.js';

export default function Article({ article }) {
  return (
    <>
      <main className="content">
        <article className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1 col-lg-8 col-lg-offset-2">
              <p>
                <Link to="/resources-ups-and-battery-maintenance">← All resources</Link>
              </p>
              <h1>{article.title}</h1>
              <p className="article-date">
                TransPower Testing Inc. ·{' '}
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </p>
              {article.fieldNote && (
                <aside className="field-note">
                  <strong>From our engineers</strong>
                  <p>{article.fieldNote}</p>
                </aside>
              )}
              <div className="article-body" dangerouslySetInnerHTML={{ __html: article.html }} />
            </div>
          </div>
        </article>
      </main>
      <CallToAction text="We can provide a solution that meets your needs" button="Contact us" />
    </>
  );
}
