import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import StippleHalo from "../stipple-halo";

import brandNewEyes from "@/public/albums/brandneweyes.png";
import beatopia from "@/public/albums/beatopia.png";
import feteDeLaVanille from "@/public/albums/fetedelavanille.png";
import breakEven from "@/public/albums/breakeven.png";
import softError from "@/public/albums/softerror.png";
import bestOfSade from "@/public/albums/thebestofsade.png";
import forUs from "@/public/albums/forus.png";
import heart from "@/public/albums/heart.png";
import beatsAndBreaks from "@/public/albums/beatsandbreaks.png";

import youCanSeeEverything from "@/public/movies/youcanseeeverything.png";
import eighteenByTwo from "@/public/movies/18x2.png";
import twilight from "@/public/movies/twilight.png";
import backrooms from "@/public/movies/backrooms.png";
import iSawTheTvGlow from "@/public/movies/isawthetvglow.png";
import obsession from "@/public/movies/obsession.png";
import babyDriver from "@/public/movies/babydriver.png";
import meanGirls from "@/public/movies/meangirls.png";
import skweezyJibbs from "@/public/movies/skweezy.png";

export const metadata: Metadata = {
  title: "Favorite media",
};

type Item = {
  title: string;
  by?: string;
  image: StaticImageData;
  href: string;
};

// Order matches the page, left to right.
const albums: Item[] = [
  { title: "Brand New Eyes", by: "Paramore", image: brandNewEyes, href: "https://open.spotify.com/album/27UqZoE1kV6sIV6uQcI28A" },
  { title: "Beatopia", by: "beabadoobee", image: beatopia, href: "https://open.spotify.com/album/2rhNQbqRNxiNQkDXTffe1V" },
  { title: "Fête de la Vanille", by: "Lucy Bedroque", image: feteDeLaVanille, href: "https://open.spotify.com/album/0ysHLqvlrlBqhDQ4uidw40" },
  { title: "BREAK EVEN", by: "ILLIT", image: breakEven, href: "https://open.spotify.com/album/4xYpXVSKqRTsL3ucRd8EMM" },
  { title: "Soft Error", by: "Yves", image: softError, href: "https://open.spotify.com/album/1FKp8rzndJTPygzxV8rq98" },
  { title: "The Best of Sade", by: "Sade", image: bestOfSade, href: "https://open.spotify.com/album/3uSWaQxJAdm5MWKQkQJNoK" },
  { title: "for us", by: "nate sib", image: forUs, href: "https://open.spotify.com/album/0dLV7pFGKpSsJBMQr0FAjf" },
  { title: "♡ (Heart)", by: "Jane Remover", image: heart, href: "https://open.spotify.com/album/2XeflvA0dNvjpX0vxukgiv" },
  { title: "Beats and Breaks from the Flower Patch", by: "Kitty Craft", image: beatsAndBreaks, href: "https://open.spotify.com/album/5CPcCM0t4qynEtcKvtGWKj" },
];

const films: Item[] = [
  { title: "You Can See Everything", image: youCanSeeEverything, href: "https://www.imdb.com/title/tt45368240/" },
  { title: "18×2 Beyond Youthful Days", image: eighteenByTwo, href: "https://www.imdb.com/title/tt31039829/" },
  { title: "Twilight", image: twilight, href: "https://www.imdb.com/title/tt1099212/" },
  { title: "Backrooms", image: backrooms, href: "https://www.imdb.com/title/tt26657236/" },
  { title: "I Saw the TV Glow", image: iSawTheTvGlow, href: "https://www.imdb.com/title/tt15574270/" },
  { title: "Obsession", image: obsession, href: "https://www.imdb.com/title/tt37287335/" },
  { title: "Baby Driver", image: babyDriver, href: "https://www.imdb.com/title/tt3890160/" },
  { title: "Mean Girls", image: meanGirls, href: "https://www.imdb.com/title/tt0377092/" },
  { title: "Skweezy Jibbs Makes a Movie", image: skweezyJibbs, href: "https://www.imdb.com/title/tt37656190/" },
];

// Rendered width of one grid cell at each breakpoint (see .media-grid).
const SIZES = "(max-width: 560px) 33vw, (max-width: 1000px) 25vw, 14vw";

function MediaGrid({
  items,
  kind,
  service,
}: {
  items: Item[];
  kind: "album" | "film";
  service: string;
}) {
  return (
    <ul className={`media-grid media-grid--${kind}`}>
      {items.map((item) => {
        const label = item.by ? `${item.title} by ${item.by}` : item.title;
        return (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} on ${service}`}
              title={label}
            >
              <Image src={item.image} alt="" sizes={SIZES} placeholder="blur" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Misc() {
  return (
    <main className="page page--wide">
      <StippleHalo />
      <header>
        <Link href="/" className="back-link" aria-label="Back to home" title="Home">
          ←
        </Link>
        <h1>Some of my favorite media :)</h1>
      </header>

      <section aria-labelledby="albums">
        <h2 id="albums">Albums</h2>
        <MediaGrid items={albums} kind="album" service="Spotify" />
      </section>

      <section aria-labelledby="films">
        <h2 id="films">Films</h2>
        <MediaGrid items={films} kind="film" service="IMDb" />
      </section>
    </main>
  );
}
