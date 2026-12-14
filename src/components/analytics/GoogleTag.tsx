"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";

// No se carga en /admin ni /login: son páginas internas del equipo y no deben
// contarse como tráfico del sitio (ni exponer esas rutas a GA4).
export default function GoogleTag() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) {
    return null;
  }

  return <GoogleTagManager gtmId="GTM-KCDWRMGN" />;
}
