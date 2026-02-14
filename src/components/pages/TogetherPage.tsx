"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function TogetherPage({ images, onNext: onNextProp }: { images: string[]; onNext?: () => void }) {
  const flow = useScreenFlow();
  const goToEnd = () => flow?.goTo(11); // 11 = Valentine (end screen)
  if (images.length === 0) return null;
  return (
    <section id="gallery" className="relative py-12 md:py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label text-center mb-4">Together</p>
        <div className="section-divider-heart mb-12" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((filename) => (
            <div
              key={filename}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all ornate-frame border border-[var(--valentine-blush)] aspect-[4/5] relative"
            >
              <SafeImage
                filename={filename}
                alt="Together"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                <span className="text-white font-display text-sm md:text-base">Our moments</span>
              </div>
            </div>
          ))}
        </div>
        {flow && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={goToEnd} className="btn-primary">
              My promise for you
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
