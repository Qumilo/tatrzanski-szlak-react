function Footer({ brand, description, linksTitle, links, copyright }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <h3>{brand}</h3>
          <p>{description}</p>
        </div>
        <div className="footer-links">
          <h4>{linksTitle}</h4>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
