// Envío de eventos a GA4 (cargado vía GTM) con la sintaxis gtag('event', ...).
// Si GA no cargó (bloqueadores, /admin, /login) solo se acumula en dataLayer y no truena.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type EventParams = Record<string, string | number | boolean | undefined>;

// Rutas internas: nunca se miden (sus enlaces llevan datos de leads).
const EXCLUDED_PREFIXES = ["/admin", "/login"];

export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (EXCLUDED_PREFIXES.some((p) => window.location.pathname.startsWith(p))) return;
  try {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== "function") {
      window.gtag = function gtag() {
        // gtag espera el objeto `arguments`, no un array.
        window.dataLayer!.push(arguments);
      };
    }
    window.gtag("event", name, params);
  } catch {
    // La analítica nunca debe romper la página.
  }
}

export const WHATSAPP_HREF = /wa\.me|api\.whatsapp\.com|whatsapp:\/\//i;

function paisFromPath(pathname: string): string {
  if (/^\/academic-programs\/mexico(\/|$)/.test(pathname)) return "mexico";
  if (/^\/academic-programs\/usa(\/|$)/.test(pathname)) return "usa";
  if (/^\/academic-programs\/colombia(\/|$)/.test(pathname)) return "colombia";
  if (/^\/diagnostico\/usa(\/|$)/.test(pathname)) return "usa";
  if (/^\/diagnostico(\/|$)/.test(pathname)) return "mexico";
  return "general";
}

// Quita ?text=… (en /diagnostico lleva nombre y fecha de la cita del usuario).
function stripQuery(href: string): string {
  try {
    const url = new URL(href, window.location.href);
    return `${url.protocol}//${url.host}${url.pathname}`;
  } catch {
    return href.split("?")[0];
  }
}

export function trackWhatsAppClick(href: string, ubicacion: string): void {
  if (typeof window === "undefined") return;
  const pathname = window.location.pathname;
  trackEvent("clic_whatsapp", {
    link_url: stripQuery(href),
    page_path: pathname,
    ubicacion: ubicacion.replace(/\s+/g, " ").trim().slice(0, 100) || "sin_texto",
    pais: paisFromPath(pathname),
  });
}
