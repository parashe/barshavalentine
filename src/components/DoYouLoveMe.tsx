"use client";

import { useState, useCallback, useRef, useEffect } from "react";

type Phase = "intro" | "celebration" | "main";

const RUN_AWAY_DISTANCE = 100;
const MOVE_COOLDOWN_MS = 350;

export default function DoYouLoveMe({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [noCount, setNoCount] = useState(0);
  const [noStyle, setNoStyle] = useState<React.CSSProperties>(() => ({}));
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const lastMoveTime = useRef(0);

  const getRandomFixedStyle = useCallback((): React.CSSProperties => ({
    position: "fixed",
    left: `${15 + Math.random() * 70}%`,
    top: `${20 + Math.random() * 60}%`,
    transform: "translate(-50%, -50%)",
    transition: "left 0.35s ease-out, top 0.35s ease-out",
  }), []);

  const moveNoButton = useCallback(() => {
    const now = Date.now();
    if (now - lastMoveTime.current < MOVE_COOLDOWN_MS) return;
    lastMoveTime.current = now;
    setNoStyle((prev) =>
      prev.position === "fixed"
        ? { ...prev, left: `${15 + Math.random() * 70}%`, top: `${20 + Math.random() * 60}%` }
        : getRandomFixedStyle()
    );
  }, [getRandomFixedStyle]);

  const handleYes = useCallback(() => setPhase("celebration"), []);
  const handleNo = useCallback(() => {
    setNoCount((c) => c + 1);
    lastMoveTime.current = Date.now();
    setNoStyle((prev) =>
      prev.position === "fixed"
        ? { ...prev, left: `${15 + Math.random() * 70}%`, top: `${20 + Math.random() * 60}%` }
        : getRandomFixedStyle()
    );
  }, [getRandomFixedStyle]);

  useEffect(() => {
    if (phase !== "intro" || noCount >= 3) return;
    const checkNear = (clientX: number, clientY: number) => {
      const btn = noButtonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(clientX - cx, clientY - cy);
      if (dist < RUN_AWAY_DISTANCE) moveNoButton();
    };
    const onMove = (e: MouseEvent) => checkNear(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) checkNear(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, [phase, noCount, moveNoButton]);

  const handleOpenGift = useCallback(() => setPhase("main"), []);

  if (phase === "main") return <>{children}</>;

  if (phase === "celebration") {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[var(--valentine-deep)] via-[var(--valentine-muted)] to-[var(--valentine-deep)]">
        <div className="celebration-fall absolute inset-0 pointer-events-none" aria-hidden>
          {["♥", "🌸", "♥", "🌺", "♥", "🌷", "♥", "🌹", "♥", "🌸", "🌺", "♥", "🌷", "♥", "🌹", "🌸", "♥", "🌺", "♥", "🌷", "♥", "🌹", "♥", "🌸", "🌺", "♥", "🌷", "♥", "🌹", "♥"].map((char, i) => (
            <span key={i}>{char}</span>
          ))}
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
          <p className="font-display text-5xl md:text-7xl font-semibold text-white text-center mb-4 animate-fade-in-up drop-shadow-2xl">
            I love you too! ♥
          </p>
          <p className="text-rose-100 text-xl md:text-2xl mb-12 animate-fade-in-up animate-delay-1">You make every day special.</p>
          <button
            onClick={handleOpenGift}
            className="px-10 py-4 rounded-2xl bg-white text-[var(--valentine-deep)] font-semibold text-lg shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-2 border-rose-200 animate-fade-in-up animate-delay-2"
          >
            Open your gift →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[var(--valentine-dark)] via-[var(--valentine-deep)] to-[var(--valentine-dark)] px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_30%,rgba(225,29,72,0.2)_0%,transparent_50%)]" aria-hidden />
      <div className="relative z-10 text-center max-w-xl mx-auto">
        <p className="font-display text-amber-200/90 text-sm uppercase tracking-[0.4em] mb-6 animate-fade-in-up">Before you go any further...</p>
        <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6 animate-fade-in-up animate-delay-1">
          Barsha, will you always stay
          <br />
          <span className="text-rose-200 italic">the love of my life?</span>
        </h1>
        <p className="text-white/80 text-lg mb-10 animate-fade-in-up animate-delay-2">There&apos;s something I made for you behind this question.</p>
        <div className="flex flex-col items-center justify-center gap-4 animate-fade-in-up animate-delay-3">
          <button onClick={handleYes} className="px-10 py-4 rounded-2xl bg-white text-[var(--valentine-deep)] font-semibold text-lg shadow-lg hover:scale-105 hover:shadow-xl transition-all border-2 border-rose-200">
            Yes, forever ♥
          </button>
          <button
            ref={noButtonRef}
            onClick={noCount >= 3 ? handleYes : handleNo}
            style={noStyle}
            className="px-10 py-4 rounded-2xl bg-rose-900/80 text-rose-100 border-2 border-rose-600 font-medium hover:bg-rose-800/80 transition-all select-none cursor-pointer"
          >
            {noCount === 0 ? "No" : noCount < 3 ? "Are you sure?" : "Yes is this way →"}
          </button>
        </div>
      </div>
    </div>
  );
}
