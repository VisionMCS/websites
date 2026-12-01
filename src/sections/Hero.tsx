import { site, asset } from "../content";
import { pageUrl } from "../content/links";
import { Arrow } from "../components/Arrow";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <img
          src={asset(site.hero.image)}
          alt={site.hero.imageAlt}
          width="1536"
          height="1024"
          fetchPriority="high"
        />
        <div className="hero-scrim" />
      </div>
      <div className="hero-badges" aria-hidden="true">
        {site.hero.badges.map((badge) => (
          <span key={badge}>{badge}</span>
        ))}
      </div>
      <div className="container hero-copy">
        <p className="eyebrow hero-eyebrow" data-reveal>
          {site.hero.eyebrow}
        </p>
        <h1 id="hero-title">
          {site.hero.title.map((line) => (
            <span className="hero-line" key={line}>
              <span data-split="chars">{line}</span>
            </span>
          ))}
        </h1>
        <div className="hero-foot">
          <p data-reveal>{site.hero.description}</p>
          <div className="hero-cta" data-reveal>
            <a
              className="button primary"
              href="#contact"
              data-magnetic
              data-cta-pulse
            >
              {site.hero.primary}
              <Arrow diagonal />
            </a>
            <a className="text-link" href={pageUrl("collections")}>
              {site.hero.secondary}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
      <div className="container hero-meta">
        <span>{site.hero.note}</span>
        <span>{site.hero.caption}</span>
        <span className="hero-scroll">
          {site.ui.scroll} <i aria-hidden="true">↓</i>
        </span>
      </div>
    </section>
  );
}
