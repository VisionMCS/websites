import { site } from "../content";

/* Count-up stat band. 数字滚动数据带。 */
const format = (value: string) => {
  const target = parseInt(value, 10);
  return Number.isNaN(target)
    ? value
    : target >= 10000
      ? target.toLocaleString("en-US")
      : String(target);
};

export function Stats() {
  return (
    <section className="stats" id="pioneers" aria-labelledby="stats-title">
      <div className="container">
        <p className="eyebrow" data-reveal>
          {site.stats.eyebrow}
        </p>
        <h2 id="stats-title" data-split="chars">
          {site.stats.title}
        </h2>
        <div className="stats-grid">
          {site.stats.items.map((item) => (
            <div key={item.label} data-reveal>
              <p className="stat-number">
                {item.prefix && (
                  <span className="stat-prefix">{item.prefix}</span>
                )}
                <span data-count={item.value}>{format(item.value)}</span>
                {item.suffix && (
                  <span className="stat-suffix">{item.suffix}</span>
                )}
              </p>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
        <p className="claim">{site.ui.claim}</p>
      </div>
    </section>
  );
}
