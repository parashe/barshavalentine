"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function HighlightPage({ image, quote, onNext: onNextProp }: { image: string; quote: string; onNext?: () => void }) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  return (
    <section className="relative py-12 md:py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl ornate-frame border-2 border-[var(--valentine-blush)] aspect-[21/9] md:aspect-[3/1]">
          <SafeImage
            filename={image}
            alt="Us"
            className="absolute inset-0 w-full h-full object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-center p-8 md:p-12">
            <p className="font-display text-xl md:text-2xl lg:text-3xl text-white text-center font-medium max-w-2xl">
              {quote}
            </p>
          </div>
        </div>
        {onNext && (
          <div className="mt-8 flex justify-center">
            <button type="button" onClick={onNext} className="btn-primary">
              More of us
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
