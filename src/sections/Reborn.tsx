import { site, asset } from "../content";

/* Manifesto band: the icon reborn headline with a wipe-in image.
   品牌主张区：标题逐字入场，配图做揭幕式擦除。 */
export function Reborn() {
  return (
    <section className="reborn" id="reborn" aria-labelledby="reborn-title">
      <div className="container">
        <p className="eyebrow" data-reveal>
          {site.manifesto.eyebrow}
        </p>
        <h2 id="reborn-title" data-split="chars">
          {site.manifesto.title}
        </h2>
        <div className="reborn-grid">
          <div className="reborn-copy">
            <p data-reveal>{site.manifesto.description}</p>
            <p className="footnote" data-reveal>
              {site.ui.claim}
            </p>
          </div>
          <figure className="reborn-media" data-wipe>
            <img
              src={asset(site.manifesto.image)}
              alt={site.manifesto.imageAlt}
              width="1536"
              height="1024"
              loading="lazy"
            />
            <figcaption>{site.manifesto.note}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
