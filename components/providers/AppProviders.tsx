"use client";

import { StoreProvider } from "@/lib/store";
import { LenisProvider } from "./LenisProvider";
import { ToastProvider } from "@/components/ui/Toast";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <LenisProvider>
        <ToastProvider>{children}</ToastProvider>
      </LenisProvider>
    </StoreProvider>
  );
}
