"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function HerPage({ images, onNext: onNextProp }: { images: string[]; onNext?: () => void }) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  if (images.length === 0) return null;
  return (
    <section id="her" className="relative py-12 md:py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label text-center mb-4">Her</p>
        <div className="section-divider-heart mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((filename) => (
            <div
              key={filename}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ornate-frame border border-[var(--valentine-blush)] aspect-[3/4]"
            >
              <SafeImage
                filename={filename}
                alt="Barsha"
                className="w-full h-full object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
        {onNext && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={onNext} className="btn-primary">
              Our story continues
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
