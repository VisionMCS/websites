import { site, asset } from "../content";
import { pageUrl } from "../content/links";
import { Arrow } from "../components/Arrow";
import { CountUp } from "../components/CountUp";
import { Reveal } from "../components/Reveal";
import { SplitLines } from "../components/SplitLines";
import { useParallax } from "../components/useParallax";

export function Hero() {
  // Cinematic depth on the hero visual; inert under reduced-motion.
  // 首屏视觉的电影感视差；reduced-motion 下不生效。
  const visualRef = useParallax<HTMLDivElement>(16);
  return (
    <section className="container hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" />
          {site.hero.eyebrow}
        </p>
        <SplitLines
          id="hero-title"
          lines={[site.hero.title[0], <span key="hl">{site.hero.title[1]}</span>]}
        />
        <p className="hero-description">{site.hero.description}</p>
        <div className="hero-actions">
          <a className="button primary" href={pageUrl("contact")}>
            {site.hero.primary}
            <Arrow diagonal />
          </a>
          <a className="text-link" href={pageUrl("services")}>
            {site.hero.secondary}
            <Arrow />
          </a>
        </div>
        <p className="hero-signature">{site.brand.descriptor}</p>
      </div>
      <div>
        <div ref={visualRef} className="hero-parallax">
          <Reveal className="hero-visual">
            <img
              src={asset(site.hero.image)}
              alt={site.hero.imageAlt}
              width="1400"
              height="940"
              fetchPriority="high"
            />
            <span className="image-index" aria-hidden="true">
              V / MFG — 01
            </span>
            <figcaption>
              <span>{site.hero.note}</span>
              <strong>{site.hero.caption}</strong>
            </figcaption>
          </Reveal>
        </div>
        <Reveal className="hero-stats" delay={80}>
          <p className="hero-stats-label">{site.hero.statsLabel}</p>
          <dl>
            {site.hero.stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </dt>
                <dd>
                  <strong>{stat.label}</strong>
                  <span>{stat.note}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="hero-stats-note">{site.hero.statsNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
