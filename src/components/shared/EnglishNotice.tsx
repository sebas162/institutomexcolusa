"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";

const DISMISSED_KEY = "english_notice_dismissed";

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

/** Ofrece el inglés a quien tiene el navegador en inglés y todavía no eligió idioma. */
export default function EnglishNotice() {
  const { language, setLanguage, hasChosenLanguage } = useLanguage();
  // false en el servidor: el aviso nunca sale en el HTML inicial.
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    setEligible(
      navigator.language.toLowerCase().startsWith("en") && !wasDismissed(),
    );
  }, []);

  if (!eligible || language !== "es" || hasChosenLanguage !== false) {
    return null;
  }

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      // Sin localStorage: se oculta solo en esta visita.
    }
    setEligible(false);
  };

  // Fija justo debajo del menú (h-20): flota sobre la página y no empuja el contenido.
  return (
    <div
      data-nosnippet
      lang="en"
      role="region"
      aria-label="Language suggestion"
      className="fixed inset-x-0 top-20 z-40 flex items-center justify-center gap-2 border-b bg-secondary px-4 py-1 text-sm text-secondary-foreground shadow-sm duration-300 animate-in fade-in slide-in-from-top-2 sm:gap-3"
    >
      <span>View this site in English?</span>
      <Button size="sm" onClick={() => setLanguage("en")}>
        Yes
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={dismiss}
        aria-label="Dismiss"
      >
        <X />
      </Button>
    </div>
  );
}
