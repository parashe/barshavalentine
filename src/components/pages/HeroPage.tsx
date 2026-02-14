"use client";

import SafeImage from "../SafeImage";
import { useScreenFlow } from "../ScreenFlowContext";

export default function HeroPage({
  heroImage,
  onNext: onNextProp,
}: {
  heroImage: string;
  onNext?: () => void;
}) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  return (
    <section id="hero" className="relative min-h-[calc(100dvh-4rem)] flex items-end justify-center overflow-hidden bg-rose-950">
      {/* Image: fills full screen height (and width) */}
      <div className="absolute inset-0">
        <SafeImage
          filename={heroImage}
          alt="Barsha"
          className="w-full h-full object-cover object-center"
          sizes="100vw"
          priority
        />
        {/* Soft dark gradient only at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-rose-950/90 via-rose-950/20 to-transparent" />
        {/* Valentine rose tint overlay */}
        <div className="absolute inset-0 hero-romantic-overlay" aria-hidden />
      </div>

      {/* Floating hearts + sparkles — Valentine vibe */}
      <div className="hero-floating-hearts absolute inset-0 z-[1]" aria-hidden>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span className="sparkle">✦</span>
        <span className="sparkle">❀</span>
        <span className="sparkle">♥</span>
        <span className="sparkle">✦</span>
      </div>

      {/* Content — over image */}
      <div className="relative z-10 w-full max-w-xl px-6 pb-20 pt-6 text-center">
        <p className="font-script text-3xl md:text-4xl text-rose-200 hero-fade-in hero-fade-in-delay-1 mb-1">
          For you
        </p>
        <p className="text-rose-300/90 text-sm tracking-[0.4em] hero-fade-in hero-fade-in-delay-1 mb-3">
          ❀ ♥ ❀ ♥ ❀ ♥ ❀
        </p>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white hero-text-shadow hero-fade-in hero-fade-in-delay-2 tracking-tight">
          Barsha
        </h1>
        <p className="text-lg text-rose-50 mt-4 mb-1 hero-fade-in hero-fade-in-delay-3 max-w-sm mx-auto font-medium">
          I made this with love, just for you.
        </p>
        <p className="text-sm text-rose-200 italic hero-fade-in hero-fade-in-delay-3 mb-8">
          Every moment with you is a gift. ♥
        </p>
        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="hero-open-gift-btn hero-fade-in hero-fade-in-delay-5 inline-flex items-center gap-2 text-white font-semibold py-3 px-8 rounded-full text-sm"
          >
            <span className="animate-float">♥</span>
            Open my gift
            <span className="arrow">→</span>
          </button>
        ) : (
          <a
            href="#gallery"
            className="hero-open-gift-btn hero-fade-in hero-fade-in-delay-5 inline-flex items-center gap-2 text-white font-semibold py-3 px-8 rounded-full text-sm"
          >
            <span>♥</span>
            Open my gift
            <span className="arrow">→</span>
          </a>
        )}
      </div>
    </section>
  );
}
