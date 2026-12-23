/** Page banner. The background photo comes from the page's body class in main.css. */
export default function Hero({ title, titleClass, tagline, taglineClass, children }) {
  return (
    <div className="header-img">
      {children}
      <div className="container">
        <h1 className="row">
          <span className={titleClass}>
            <span>{title}</span>
          </span>
          <span className={taglineClass}>
            <span className="tagline">{tagline}</span>
          </span>
        </h1>
      </div>
    </div>
  );
}
