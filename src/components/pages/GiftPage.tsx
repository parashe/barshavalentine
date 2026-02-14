"use client";

import { useScreenFlow } from "../ScreenFlowContext";

export default function GiftPage({ onNext: onNextProp }: { onNext?: () => void }) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  return (
    <section className="gift-page min-h-screen flex flex-col items-center justify-center px-6 py-8 relative overflow-hidden">
      {/* Soft gradient background */}
      <div className="absolute inset-0 gift-page-bg" aria-hidden />
      {/* Decorative hearts */}
      <div className="absolute inset-0 gift-page-hearts pointer-events-none" aria-hidden>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
      </div>

      <div className="relative z-10 text-center max-w-md mx-auto">
        <p className="font-script text-4xl md:text-5xl text-rose-200 gift-fade-in mb-2">
          For Barsha
        </p>
        <p className="text-rose-300/80 text-sm tracking-[0.3em] uppercase gift-fade-in gift-delay-1 mb-8">
          ♥ Your Gift ♥
        </p>

        {/* Gift box */}
        <div className="gift-box gift-fade-in gift-delay-2 mb-10">
          <div className="gift-box-inner">
            <div className="gift-ribbon-v" />
            <div className="gift-ribbon-h" />
            <div className="gift-bow" />
            <span className="gift-icon" aria-hidden>🎁</span>
          </div>
        </div>

        <p className="text-rose-100/95 text-lg md:text-xl gift-fade-in gift-delay-3 mb-2 font-medium">
          Something made with love,
        </p>
        <p className="text-rose-200/90 text-base gift-fade-in gift-delay-3 mb-10 italic">
          just for you.
        </p>

        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="gift-open-btn gift-fade-in gift-delay-4 inline-flex items-center gap-2 text-white font-semibold py-3.5 px-8 rounded-full"
          >
            <span>Open</span>
            <span className="gift-open-arrow">→</span>
          </button>
        ) : (
          <a
            href="#promises"
            className="gift-open-btn gift-fade-in gift-delay-4 inline-flex items-center gap-2 text-white font-semibold py-3.5 px-8 rounded-full"
          >
            <span>Open</span>
            <span className="gift-open-arrow">→</span>
          </a>
        )}
      </div>
    </section>
  );
}
