"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type Language = "en" | "es";

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Si el visitante ya eligió idioma; null hasta leer localStorage. */
  hasChosenLanguage: boolean | null;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const STORAGE_KEY = "language";
// Guarda quién fijó el idioma. Solo vale origin "user"; los "auto" de versiones
// anteriores (detección por navegador o IP) se ignoran.
const STORAGE_KEY_META = "language_meta";

/** Idioma elegido por el visitante, o null si nunca eligió o no hay localStorage. */
const readUserChoice = (): Language | null => {
  try {
    const lang = localStorage.getItem(STORAGE_KEY);
    const meta = JSON.parse(localStorage.getItem(STORAGE_KEY_META) ?? "null");
    return meta?.origin === "user" && (lang === "es" || lang === "en")
      ? lang
      : null;
  } catch {
    return null;
  }
};

const saveUserChoice = (lang: Language) => {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
    localStorage.setItem(STORAGE_KEY_META, JSON.stringify({ origin: "user" }));
  } catch (error) {
    console.error("Error saving language to storage:", error);
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  // Siempre empieza en español, sin detectar navegador ni IP: Googlebot rastrea
  // en inglés desde USA y, con detección, indexaría la versión inglesa.
  const [language, setLanguageState] = useState<Language>("es");
  const [hasChosenLanguage, setHasChosenLanguage] = useState<boolean | null>(
    null,
  );

  useEffect(() => {
    const choice = readUserChoice();
    if (choice) setLanguageState(choice);
    setHasChosenLanguage(choice !== null);
  }, []);

  /** Elección explícita (selector de bandera o aviso): se recuerda al volver. */
  const setLanguage = (lang: Language) => {
    saveUserChoice(lang);
    setLanguageState(lang);
    setHasChosenLanguage(true);
  };

  // No ocultar children hasta leer localStorage: el HTML saldría vacío para los buscadores.
  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, hasChosenLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
