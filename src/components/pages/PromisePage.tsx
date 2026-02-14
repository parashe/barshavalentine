"use client";

import { useScreenFlow } from "../ScreenFlowContext";

export default function PromisePage({ onNext: onNextProp }: { onNext?: () => void }) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  return (
    <section id="promises" className="relative min-h-screen flex items-center justify-center px-6 pt-8 pb-12">
      <div className="w-full max-w-2xl mx-auto text-center">
        <div className="section-divider-heart mb-6 mx-auto" />
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-[var(--valentine-deep)] mb-6">
          My Promise to You
        </h2>
        <p className="text-rose-400/90 text-lg mb-8">❀ ♥ ❀ ♥ ❀</p>
        <div className="font-script text-lg md:text-xl text-[var(--valentine-deep)]/90 leading-relaxed space-y-6 max-w-xl mx-auto">
          <p>
            I promise to choose you every day, to be your safe place and your biggest fan.
            I promise to grow with you, to laugh with you, and to hold you when life gets heavy.
          </p>
          <p>
            I promise to build a life with you—one filled with kindness, respect, and endless love.
          </p>
        </div>
        <p className="text-rose-400/90 text-lg mt-10 mb-4">❀ ♥ ❀ ♥ ❀</p>
        <p className="font-display text-2xl text-[var(--valentine-rose)] font-semibold">
          Always Yours, I Love You
        </p>
        <p className="text-[var(--valentine-muted)] mt-2 text-sm md:text-base">
          Happy Valentine&apos;s Day, my queen.
        </p>
        <div className="flex justify-center mt-10">
          {onNext ? (
            <button type="button" onClick={onNext} className="btn-primary">
              See how beautiful you are
              <span className="arrow">→</span>
            </button>
          ) : (
            <a href="#beautiful-you" className="btn-primary">
              See how beautiful you are
              <span className="arrow">→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
