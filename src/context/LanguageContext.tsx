import React, { useState, useEffect } from "react";
import { LanguageContext } from "./LanguageContextInstance";
import { Language } from "./types";

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem("portfolio_lang");
    return saved === "th" || saved === "en" ? saved : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("portfolio_lang", newLang);
  };

  const toggleLang = () => setLang(lang === "th" ? "en" : "th");

  const t = (thText: string, enText: string) =>
    lang === "th" ? thText : enText;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

/* eslint-disable react-refresh/only-export-components */
export { useLanguage } from "./useLanguage";
export * from "./types";
