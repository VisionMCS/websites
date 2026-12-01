import { Hero } from "../sections/Hero";
import { Marquee } from "../sections/Marquee";
import { Reborn } from "../sections/Reborn";
import { Heritage } from "../sections/Heritage";
import { Archive } from "../sections/Archive";
import { Stats } from "../sections/Stats";
import { Collections } from "../sections/Collections";
import { Story } from "../sections/Story";

export function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Reborn />
      <Heritage />
      <Archive />
      <Marquee alt />
      <Stats />
      <Collections />
      <Story />
    </>
  );
}
