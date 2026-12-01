import { site, asset } from "../content";
import { Faq } from "../sections/Faq";
export function StoryPage() {
  return (
    <>
      <header className="container story-heading">
        <p className="eyebrow" data-reveal>
          {site.story.eyebrow}
        </p>
        <h1 data-split="chars">{site.story.title}</h1>
        <p data-reveal>{site.story.description}</p>
      </header>
      <div className="container story-editorial">
        <figure className="story-image" data-wipe>
          <img
            src={asset(site.story.image)}
            alt={site.story.imageAlt}
            width="1024"
            height="1536"
          />
        </figure>
        <div>
          {site.story.paragraphs.map((text) => (
            <p key={text} data-reveal>
              {text}
            </p>
          ))}
        </div>
      </div>
      <section className="container section values-grid" id="approach">
        {site.story.values.map((value, index) => (
          <article key={value.title} data-reveal>
            <span className="eyebrow">0{index + 1}</span>
            <h2>{value.title}</h2>
            <p>{value.description}</p>
          </article>
        ))}
      </section>
      <Faq />
    </>
  );
}
