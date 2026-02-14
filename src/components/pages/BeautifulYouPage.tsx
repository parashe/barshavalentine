"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function BeautifulYouPage({
  image,
  onNext: onNextProp,
}: {
  image: string;
  onNext?: () => void;
}) {
  const flow = useScreenFlow();
  const goToOurStory = () => flow?.goTo(6); // 6 = Our Story page

  return (
    <section id="beautiful-you" className="relative min-h-screen flex flex-col pt-6">
      {/* Full-bleed image with soft bottom fade */}
      <div className="relative w-full flex-1 min-h-[50vh] flex flex-col">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            filename={image}
            alt="Barsha"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[var(--valentine-bg)] via-[var(--valentine-bg)]/30 to-transparent"
            aria-hidden
          />
        </div>
        {/* Title over image bottom */}
        <div className="relative mt-auto pt-8 pb-6 px-6 text-center">
          <p className="section-label mb-2">See how beautiful you are</p>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-[var(--valentine-deep)] tracking-tight">
            How Beautiful You Are
          </h2>
        </div>
      </div>

      {/* Flowing text — no card */}
      <div className="flex-1 bg-[var(--valentine-bg)] px-6 pb-10 -mt-1">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-rose-400/90 text-lg mb-8">❀ ♥ ❀ ♥ ❀</p>
          <p className="font-script text-xl md:text-2xl text-[var(--valentine-deep)]/95 leading-relaxed mb-6">
            You are the one who makes every day brighter.
          </p>
          <p className="text-[var(--valentine-deep)]/85 leading-relaxed mb-8">
            Your smile, your kindness, and the way you care for others inspire me to be better.
            You&apos;ve built a life with me—our home, our dreams, our laughs and our quiet moments.
          </p>
          <p className="text-[var(--valentine-deep)]/85 leading-relaxed mb-10">
            I couldn&apos;t ask for a more beautiful partner and best friend.
          </p>
          <p className="font-display text-2xl md:text-3xl text-[var(--valentine-rose)] font-semibold mb-2">
            To me, you are the most beautiful.
          </p>
          <p className="text-rose-400/90 text-xl mb-12">♥</p>

          {flow && (
            <button type="button" onClick={goToOurStory} className="btn-primary">
              Our story continues
              <span className="arrow">→</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
