"use client";

import React, { createContext, useContext, useState } from "react";

interface QuoteModalValue {
  isOpen: boolean;
  presetProduct?: string;
  open: (presetProduct?: string) => void;
  close: () => void;
}

const QuoteModalContext = createContext<QuoteModalValue | undefined>(undefined);

export function QuoteModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetProduct, setPresetProduct] = useState<string | undefined>(undefined);

  const open = (product?: string) => {
    setPresetProduct(product);
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);

  return (
    <QuoteModalContext.Provider value={{ isOpen, presetProduct, open, close }}>
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}
