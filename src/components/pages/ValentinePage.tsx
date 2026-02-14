"use client";

export default function ValentinePage() {
  return (
    <section id="valentine" className="relative min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-[var(--valentine-bg)]">
      <div className="max-w-xl mx-auto text-center">
        <p className="text-rose-400/80 text-sm sm:text-base mb-6 tracking-[0.3em] uppercase">
          The end of this little journey
        </p>
        <p className="font-script text-2xl sm:text-3xl md:text-4xl text-[var(--valentine-deep)]/95 leading-relaxed mb-8">
          I don&apos;t need a date on the calendar to tell you how much you mean to me.
        </p>
        <p className="text-[var(--valentine-deep)]/85 text-lg leading-relaxed mb-10">
          You are my home, my joy, and my forever. Every day with you is a gift.
        </p>
        <p className="text-rose-400/90 text-2xl mb-6">♥</p>
        <p className="font-display text-3xl sm:text-4xl text-[var(--valentine-rose)] font-semibold mb-3">
          Forever Yours
        </p>
        <p className="text-[var(--valentine-muted)] text-base sm:text-lg">
          Happy Valentine&apos;s Day. I love you.
        </p>
      </div>
    </section>
  );
}
