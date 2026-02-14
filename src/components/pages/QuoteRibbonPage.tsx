"use client";

import { useScreenFlow } from "../ScreenFlowContext";

export default function QuoteRibbonPage({ onNext: onNextProp }: { onNext?: () => void } = {}) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  return (
    <section className="py-6 md:py-8 px-6" aria-hidden="false">
      <div className="quote-ribbon max-w-4xl mx-auto py-6 px-8 rounded-2xl text-center relative">
        <p className="font-display text-xl md:text-2xl text-white/95 font-medium italic">
          &ldquo;In you I&apos;ve found the love of my life, and my forever Valentine.&rdquo;
        </p>
        {onNext && (
          <div className="mt-6 flex justify-center">
            <button type="button" onClick={onNext} className="btn-primary">
              Turn the page
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
