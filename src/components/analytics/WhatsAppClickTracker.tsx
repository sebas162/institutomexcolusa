"use client";

import { useEffect } from "react";
import { trackWhatsAppClick, WHATSAPP_HREF } from "@/lib/analytics/track";

// Un solo listener global: cualquier <a> a WhatsApp envía "clic_whatsapp" a GA4.
// Se escucha en captura para que un preventDefault/stopPropagation del botón no lo oculte.
// Ubicación: data-ga-ubicacion > aria-label > texto visible del enlace.
export default function WhatsAppClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (!WHATSAPP_HREF.test(href)) return;
      const ubicacion =
        link.dataset.gaUbicacion || link.getAttribute("aria-label") || link.textContent || "";
      trackWhatsAppClick(href, ubicacion);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
