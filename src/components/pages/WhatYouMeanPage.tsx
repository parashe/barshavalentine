"use client";

import { useScreenFlow } from "../ScreenFlowContext";

export default function WhatYouMeanPage({ onNext: onNextProp }: { onNext?: () => void } = {}) {
  const flow = useScreenFlow();
  const onNext = onNextProp ?? flow?.goNext;
  const cards = [
    { title: "My best friend", text: "The one I can tell everything to, laugh with, and lean on." },
    { title: "My home", text: "Wherever you are is where I belong." },
    { title: "My forever", text: "Every day with you is a day I choose again and again." },
  ];
  return (
    <section id="what-you-mean" className="relative py-12 md:py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="section-label text-center mb-4">What You Mean to Me</p>
        <div className="section-divider-heart mb-12" />
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <div
              key={i}
              className="card-love p-8 rounded-2xl bg-[var(--valentine-cream)] border-2 border-[var(--valentine-blush)] shadow-md hover:shadow-xl transition-all"
            >
              <h3 className="font-display text-xl font-semibold text-[var(--valentine-rose)] mb-3">{card.title}</h3>
              <p className="text-[var(--valentine-deep)]/85 leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
        {onNext && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={onNext} className="btn-primary">
              Our moments together
              <span className="arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
