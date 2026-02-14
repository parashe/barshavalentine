"use client";

import { createContext, useContext, useCallback, useState, ReactNode } from "react";

type ScreenFlowContextValue = {
  currentScreen: number;
  goNext: () => void;
  goTo: (index: number) => void;
  totalScreens: number;
};

const ScreenFlowContext = createContext<ScreenFlowContextValue | null>(null);

export function useScreenFlow() {
  const ctx = useContext(ScreenFlowContext);
  if (!ctx) return null;
  return ctx;
}

export function ScreenFlowProvider({
  children,
  totalScreens,
}: {
  children: ReactNode;
  totalScreens: number;
}) {
  const [currentScreen, setCurrentScreen] = useState(0);

  const goNext = useCallback(() => {
    setCurrentScreen((i) => (i < totalScreens - 1 ? i + 1 : i));
  }, [totalScreens]);

  const goTo = useCallback((index: number) => {
    setCurrentScreen(Math.max(0, Math.min(index, totalScreens - 1)));
  }, [totalScreens]);

  return (
    <ScreenFlowContext.Provider
      value={{ currentScreen, goNext, goTo, totalScreens }}
    >
      {children}
    </ScreenFlowContext.Provider>
  );
}
