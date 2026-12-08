import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setSelectedLang] = useState(() => {
    const requestedLang = new URLSearchParams(window.location.search).get("lang");
    if (Object.hasOwn(translations, requestedLang)) {
      return requestedLang;
    }

    const preferredLang = localStorage.getItem("preferred_lang");
    return Object.hasOwn(translations, preferredLang) ? preferredLang : "en";
  });

  const t = translations[lang];

  function setLang(nextLang) {
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", nextLang);
      window.history.replaceState(window.history.state, "", url);
    }
    setSelectedLang(nextLang);
  }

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