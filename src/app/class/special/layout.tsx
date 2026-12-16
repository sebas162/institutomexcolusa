import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  // Página de cupón: no debe aparecer en buscadores.
  robots: { index: false, follow: false },
};

export default function SpecialClassLayout({ children }: { children: ReactNode }) {
  return children;
}
