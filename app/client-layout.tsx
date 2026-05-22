"use client";

import { ReactNode } from "react";
import { SmoothScrollProvider } from "./providers";

export function ClientLayout({ children }: { children: ReactNode }) {
  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}