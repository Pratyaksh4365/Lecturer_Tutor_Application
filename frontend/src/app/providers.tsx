"use client";

import { TutorContextProvider } from "@/contexts/TutorContext";
import { HeroUIProvider, ToastProvider } from "@heroui/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <ToastProvider />
      <TutorContextProvider>{children}</TutorContextProvider>
    </HeroUIProvider>
  );
}
