import React, { createContext, useState, useCallback, useEffect } from "react";
import { translations, Language, TranslationKey } from "@/locales/translations";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const DEFAULT_LANGUAGE: Language = "tj"; // Tajik is default

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    return DEFAULT_LANGUAGE;
  });

  // Update localStorage when language changes
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== "undefined") {
      localStorage.setItem("language", lang);
    }
    // Update HTML lang attribute for accessibility
    document.documentElement.lang = lang;
  }, []);

  // Translation function
  const t = useCallback(
    (key: TranslationKey): string => {
      return translations[language]?.[key] ?? key;
    },
    [language],
  );

  // Set initial HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value: I18nContextType = {
    language,
    setLanguage,
    t,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const context = React.useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslation must be used within I18nProvider");
  }
  return context;
}
