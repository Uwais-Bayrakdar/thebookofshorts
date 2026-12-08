import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

const SUPPORTED_LANGS = ["en", "ar", "tr"];

function getInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang")?.toLowerCase();
  if (queryLang && SUPPORTED_LANGS.includes(queryLang)) {
    return queryLang;
  }

  const hashLang = window.location.hash.replace("#", "").toLowerCase();
  if (hashLang && SUPPORTED_LANGS.includes(hashLang)) {
    return hashLang;
  }

  return localStorage.getItem("preferred_lang") || "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  const t = translations[lang] || translations.en;

  useEffect(() => {
    localStorage.setItem("preferred_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}