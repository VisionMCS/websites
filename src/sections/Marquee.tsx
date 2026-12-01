import { site } from "../content";

/* Seamless slogan ticker; the second group is cloned client-side.
   无缝标语滚动；第二组内容在浏览器端克隆补齐。 */
export function Marquee({ alt = false }: { alt?: boolean }) {
  return (
    <div
      className={alt ? "marquee-band alt" : "marquee-band"}
      aria-hidden="true"
    >
      <div className="marquee-track" data-marquee>
        <div className="marquee-group">
          {site.marquee.map((phrase) => (
            <span key={phrase}>
              {phrase}
              <b> /</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
