import { site, asset } from "../content";
import { pageUrl } from "../content/links";
import { Arrow } from "../components/Arrow";
export function Story() {
  return (
    <section className="story-teaser container section" id="story">
      <figure className="story-image" data-wipe>
        <img
          src={asset(site.story.image)}
          alt={site.story.imageAlt}
          width="1024"
          height="1536"
          loading="lazy"
          data-parallax="0.05"
        />
      </figure>
      <div className="story-copy">
        <p className="eyebrow" data-reveal>
          {site.story.eyebrow}
        </p>
        <h2 data-split="chars">{site.story.title}</h2>
        <p data-reveal>{site.story.description}</p>
        <a className="text-link" href={pageUrl("story")} data-reveal>
          {site.story.link}
          <Arrow diagonal />
        </a>
      </div>
    </section>
  );
}
