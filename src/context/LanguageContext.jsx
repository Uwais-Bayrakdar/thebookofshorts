import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(function () {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      const normalizedQuery = queryLang ? queryLang.toLowerCase() : "";
      if (["en", "ar", "tr"].indexOf(normalizedQuery) !== -1) {
        return normalizedQuery;
      }

      const hashLang = window.location.hash
        ? window.location.hash.replace("#", "").toLowerCase()
        : "";
      if (["en", "ar", "tr"].indexOf(hashLang) !== -1) {
        return hashLang;
      }
    } catch (e) {
      // Ignore URL parsing issues and fall back
    }

    return localStorage.getItem("preferred_lang") || "en";
  });

  const t = translations[lang] || translations.en;

  useEffect(() => {
    localStorage.setItem("preferred_lang", lang);
    document.documentElement.lang = lang;
    if (t && t.dir) {
      document.documentElement.dir = t.dir;
    }
  }, [lang, t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}