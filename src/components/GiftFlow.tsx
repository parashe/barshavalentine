"use client";

import { Children, useMemo, useEffect, useRef } from "react";
import { ScreenFlowProvider, useScreenFlow } from "./ScreenFlowContext";

// Indices match page order: 0 Hero, 1 Gift, 2 Promise, 3 BeautifulYou, 4 QuoteRibbon, 5 Her, 6 OurStory, 7 About, 8 Highlight, 9 WhatYouMean, 10 Together, 11 Valentine (end — nothing after)
const BOTTOM_NAV_ITEMS: { index: number; label: string; icon: string }[] = [
  { index: 0, label: "Home", icon: "home" },
  { index: 2, label: "Promise", icon: "favorite" },
  { index: 6, label: "Our Story", icon: "menu_book" },
  { index: 10, label: "Us", icon: "photo_library" },
  { index: 11, label: "End", icon: "favorite_border" },
];

function GiftFlowInner({ children }: { children: React.ReactNode }) {
  const flow = useScreenFlow();
  const screens = useMemo(() => Children.toArray(children), [children]);
  const scrollRef = useRef<HTMLDivElement>(null);
  if (!flow) return null;
  const currentChild = screens[flow.currentScreen];
  const currentScreen = flow.currentScreen;

  // Scroll to top when screen changes (e.g. after tapping a nav item)
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentScreen]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--valentine-bg)]">
      {/* Top header: Love Sparsha — fancy Valentine bar */}
      <header className="fixed top-0 left-0 right-0 z-50 ios-blur border-b-2 border-[var(--valentine-blush)] shadow-[0_4px_20px_rgba(190,18,60,0.08)]">
        <div className="bg-gradient-to-r from-white via-[var(--valentine-cream)]/98 to-white dark:from-[#1A1617] dark:via-[#2a1f22] dark:to-[#1A1617]">
          <div className="max-w-2xl mx-auto px-6 h-16 flex items-center justify-center gap-3">
            <span className="material-icons text-[var(--valentine-rose)] text-2xl drop-shadow-sm" aria-hidden>favorite</span>
            <span className="font-script text-3xl text-[var(--valentine-deep)] tracking-wide">Love Sparsha</span>
            <span className="material-icons text-[var(--valentine-rose)] text-2xl drop-shadow-sm" aria-hidden>favorite</span>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-[var(--valentine-rose)]/40 to-transparent" aria-hidden />
        </div>
      </header>

      <div ref={scrollRef} className="flex-1 min-h-0 overflow-auto pt-16 pb-20">
        {currentChild}
      </div>

      {/* Bottom navbar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#1A1617]/95 ios-blur border-t border-rose-100 dark:border-white/10 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-2xl mx-auto px-2 h-16 flex items-center justify-around">
          {BOTTOM_NAV_ITEMS.map(({ index, label, icon }) => {
            const isActive = currentScreen === index;
            return (
              <button
                key={index}
                type="button"
                onClick={() => flow.goTo(index)}
                className="flex flex-col items-center justify-center gap-0.5 min-w-[56px] py-2 rounded-lg transition-colors hover:bg-rose-50 dark:hover:bg-white/5"
                aria-label={label}
                aria-current={isActive ? "page" : undefined}
              >
                <span
                  className={`material-icons text-xl ${isActive ? "text-[var(--valentine-rose)]" : "text-rose-300 dark:text-rose-600"}`}
                >
                  {icon}
                </span>
                <span
                  className={`text-[10px] font-medium ${isActive ? "text-[var(--valentine-rose)]" : "text-rose-400 dark:text-rose-500"}`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default function GiftFlow({ children }: { children: React.ReactNode }) {
  const screens = useMemo(() => Children.toArray(children), [children]);
  const total = screens.length;
  return (
    <ScreenFlowProvider totalScreens={total}>
      <GiftFlowInner>{children}</GiftFlowInner>
    </ScreenFlowProvider>
  );
}
