"use client";

import { createContext, ReactNode, useContext, useState } from "react";

interface IHeading {
  title: string;
  description?: string;
}

interface PageHeadingContextType {
  heading: IHeading | null;
  setHeading: (value: IHeading) => void;
}

const PageHeadingContext = createContext<PageHeadingContextType | undefined>(
  undefined,
);

export const PageHeadingProvider = ({ children }: { children: ReactNode }) => {
  const [heading, setHeading] = useState<IHeading | null>(null);

  return (
    <PageHeadingContext.Provider value={{ heading, setHeading }}>
      {children}
    </PageHeadingContext.Provider>
  );
};

export const usePageHeading = () => {
  const context = useContext(PageHeadingContext);
  if (!context)
    throw new Error("usePageHeading must be used within PageHeadingProvider");
  return context;
};
