import DoYouLoveMe from "../components/DoYouLoveMe";
import GiftFlow from "../components/GiftFlow";
import {
  PromisePage,
  HeroPage,
  GiftPage,
  BeautifulYouPage,
  QuoteRibbonPage,
  HerPage,
  OurStoryPage,
  AboutPage,
  HighlightPage,
  WhatYouMeanPage,
  TogetherPage,
  ValentinePage,
} from "../components/pages";
import type { TimelineItem } from "../components/pages";
import fs from "fs";
import path from "path";

function getImages() {
  const dir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(dir)) {
    return {
      HERO_IMAGE: "home.jpg",
      BARSHA_IMAGE: "barsha.jpg",
      SINGLE_IMAGES: [] as string[],
      TOGETHER_IMAGES: [] as string[],
      HIGHLIGHT_IMAGE: "parash-barsha.jpg",
    };
  }
  const all = fs.readdirSync(dir);
  const imageExt = /\.(jpe?g|png|webp|gif)$/i;
  const files = all.filter((f) => imageExt.test(f));

  const hero = files.find((f) => /homescreen/i.test(f)) ?? files.find((f) => /^home/i.test(f)) ?? files[0] ?? "home.jpg";
  const barsha = files.find((f) => /barsha/i.test(f)) ?? files.find((f) => /single/i.test(f)) ?? files[0] ?? "barsha.jpg";
  const single = files.filter((f) => /single/i.test(f)).sort((a, b) => {
    const na = parseInt(a.replace(/\D/g, ""), 10) || 0;
    const nb = parseInt(b.replace(/\D/g, ""), 10) || 0;
    return na - nb || a.localeCompare(b);
  });
  const together = files.filter((f) => /together/i.test(f)).sort((a, b) => {
    const na = parseInt(a.replace(/\D/g, ""), 10) || 0;
    const nb = parseInt(b.replace(/\D/g, ""), 10) || 0;
    return na - nb || a.localeCompare(b);
  });
  const highlight = files.find((f) => /highlight/i.test(f)) ?? together[0] ?? single[0] ?? files[0] ?? "parash-barsha.jpg";

  return { HERO_IMAGE: hero, BARSHA_IMAGE: barsha, SINGLE_IMAGES: single, TOGETHER_IMAGES: together, HIGHLIGHT_IMAGE: highlight };
}

const HIGHLIGHT_QUOTE = "In you I've found the love of my life, and my forever Valentine.";

function getStoryTimeline(togetherImages: string[], singleImages: string[]): TimelineItem[] {
  const t = togetherImages;
  const s = singleImages;
  return [
    { date: "February 2021", title: "The First Hello", desc: "The day my world changed forever, even if I didn't know it yet.", image: s[0] ?? t[0] ?? "" },
    { date: "May 2022", title: "Saying \"Yes\"", desc: "Under the stars, you promised to be mine, and I became the luckiest man alive.", image: t[0] ?? s[0] ?? "", highlight: true },
    { date: "December 2022", title: "Our Big Day", desc: "Two souls becoming one. A celebration of love that will last a lifetime.", image: t[1] ?? t[0] ?? "" },
    { date: "December 2022", title: "Our New Chapter", desc: "We began our journey in the UK. Every step, side by side.", image: t[2] ?? t[0] ?? "" },
    { date: "August 2023", title: "Building Our Home", desc: "The walls are just bricks, but your presence makes it a sanctuary.", image: t[3] ?? t[0] ?? "" },
    { date: "And Beyond", title: "To be continued...", desc: "", image: "", isFuture: true },
  ];
}

export default async function Home() {
  const { HERO_IMAGE, BARSHA_IMAGE, SINGLE_IMAGES, TOGETHER_IMAGES, HIGHLIGHT_IMAGE } = getImages();
  const timeline = getStoryTimeline(TOGETHER_IMAGES, SINGLE_IMAGES);

  return (
    <DoYouLoveMe>
      <div className="min-h-screen bg-[var(--valentine-bg)] valentine-pattern">
        <GiftFlow>
          <HeroPage heroImage={HERO_IMAGE} />
          <GiftPage />
          <PromisePage />
          <BeautifulYouPage image={BARSHA_IMAGE} />
          <QuoteRibbonPage />
          <HerPage images={SINGLE_IMAGES} />
          <OurStoryPage timeline={timeline} />
          <AboutPage singleImages={SINGLE_IMAGES} />
          <HighlightPage image={HIGHLIGHT_IMAGE} quote={HIGHLIGHT_QUOTE} />
          <WhatYouMeanPage />
          <TogetherPage images={TOGETHER_IMAGES} />
          <ValentinePage />
        </GiftFlow>
      </div>
    </DoYouLoveMe>
  );
}
