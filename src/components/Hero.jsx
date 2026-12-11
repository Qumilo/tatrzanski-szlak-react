import { assetUrl } from '../utils/assetUrl.js';

function Hero({ tag, title, description, bgImage, actions }) {
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(16, 30, 23, 0.68), rgba(16, 30, 23, 0.78)), url('${assetUrl(bgImage)}')`,
  };

  return (
    <section id="start" className="hero" style={heroStyle}>
      <div className="container hero-content">
        <span className="hero-tag">{tag}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        <div className="hero-actions">
          {actions.map((action) => (
            <a
              key={action.href}
              href={action.href}
              className={`btn btn-${action.variant}`}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
