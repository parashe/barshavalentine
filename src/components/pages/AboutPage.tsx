"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function AboutPage({ singleImages, onNext: onNextProp }: { singleImages: string[]; onNext?: () => void }) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  const mainImage = singleImages[0];
  return (
    <section id="about" className="relative py-12 md:py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="section-label text-center mb-4">About You</p>
        <div className="section-divider-heart mb-12" />
        <div className="flex flex-col md:flex-row gap-10 items-center">
          {mainImage && (
            <div className="w-full md:w-2/5 flex-shrink-0 rounded-2xl overflow-hidden shadow-xl ornate-frame border-2 border-[var(--valentine-blush)] aspect-square max-w-xs mx-auto md:mx-0">
              <SafeImage
                filename={mainImage}
                alt="Barsha"
                className="w-full h-full object-cover"
                sizes="(max-width: 768px) 280px, 40vw"
              />
            </div>
          )}
          <div className="flex-1 space-y-4 text-[var(--valentine-deep)]/90 leading-relaxed">
            <p>
              You are the one who makes every day brighter. Your smile, your kindness, and the way you care for others inspire me to be better.
            </p>
            <p>
              You&apos;ve built a life with me—our home, our dreams, our laughs and our quiet moments. I couldn&apos;t ask for a more beautiful partner and best friend.
            </p>
          </div>
        </div>
        {onNext && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={onNext} className="btn-primary">
              What you mean to me
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
