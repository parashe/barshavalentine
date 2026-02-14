"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export type TimelineItem = {
  date: string;
  title: string;
  desc: string;
  image: string;
  highlight?: boolean;
  isFuture?: boolean;
};

export default function OurStoryPage({
  timeline,
  onNext: onNextProp,
}: {
  timeline: TimelineItem[];
  onNext?: () => void;
}) {
  const flow = useScreenFlow();
  const goToMemories = () => flow?.goTo(10); // 10 = Together (gallery / our memories)
  return (
    <section id="our-story" className="min-h-screen bg-[var(--valentine-bg)] pt-8 pb-16 px-4 sm:px-6">
      <div className="max-w-md mx-auto">
        <p className="section-label text-center mb-2">Our Journey</p>
        <div className="section-divider-heart mb-6 mx-auto" />
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--valentine-deep)] text-center mb-2 italic">
          Every Moment Since...
        </h1>
        <p className="text-[var(--valentine-muted)] text-xs sm:text-sm leading-relaxed text-center max-w-[90%] mx-auto mb-8 sm:mb-10">
          A timeline of the beautiful chapters we&apos;ve written together, and the ones yet to come.
        </p>

        <div className="relative">
          {timeline.map((item, i) => (
            <div key={i} className="relative">
              {/* Soft connector between items (dotted, not a full line) */}
              {i > 0 && (
                <div className="flex justify-center mb-4 sm:mb-5" aria-hidden>
                  <span className="text-[var(--valentine-rose)]/50 text-lg leading-none">♥</span>
                </div>
              )}
              <div className="flex flex-col items-center text-center mb-10 sm:mb-14 last:mb-8">
                {item.isFuture ? (
                  <div className="z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-dotted border-[var(--valentine-blush)] bg-[var(--valentine-cream)] flex items-center justify-center mb-3 sm:mb-4 flex-shrink-0">
                    <span className="material-icons text-[var(--valentine-muted)] text-lg sm:text-xl">auto_awesome</span>
                  </div>
                ) : (
                  <div
                    className={`z-10 rounded-full border-2 border-[var(--valentine-rose)] bg-[var(--valentine-cream)] flex items-center justify-center mb-3 sm:mb-4 overflow-hidden flex-shrink-0 shadow-md ${
                      item.highlight ? "w-14 h-14 sm:w-16 sm:h-16 ring-2 ring-[var(--valentine-rose)]/30" : "w-12 h-12 sm:w-14 sm:h-14"
                    }`}
                  >
                    {item.image ? (
                      <SafeImage
                        filename={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        sizes="64px"
                      />
                    ) : (
                      <span className="material-icons text-[var(--valentine-rose)] text-2xl">favorite</span>
                    )}
                  </div>
                )}
                <div className="px-1">
                  <span className="text-[var(--valentine-muted)] font-semibold text-[10px] sm:text-xs tracking-widest uppercase mb-0.5 block">
                    {item.date}
                  </span>
                  <h3 className="font-display text-base sm:text-lg md:text-xl font-semibold text-[var(--valentine-deep)] mb-1 sm:mb-2">
                    {item.title}
                  </h3>
                  {item.desc && (
                    <p className="text-[var(--valentine-deep)]/75 text-xs sm:text-sm italic leading-relaxed">{item.desc}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA block — same style as rest of site */}
        <div className="mt-8 sm:mt-10 pt-6 text-center border-t border-[var(--valentine-blush)]">
          <p className="text-[var(--valentine-deep)]/90 text-sm sm:text-base mb-4 leading-relaxed">
            As we continue to walk this path together, I promise to hold your hand through every high and low.
          </p>
          {flow ? (
            <button type="button" onClick={goToMemories} className="btn-primary">
              See Our Memories
              <span className="arrow">→</span>
            </button>
          ) : (
            <a href="#gallery" className="btn-primary">
              See Our Memories
              <span className="arrow">→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
