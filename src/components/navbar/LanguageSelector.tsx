"use client";

import { useChangeLocale, useCurrentLocale } from "@/locales/client";
import { useState, useEffect } from "react";

export default function LanguageSelector() {
  const currentLocale = useCurrentLocale();
  const changeLocale = useChangeLocale();
  const [lang, setLang] = useState<"ENG" | "GEO">("ENG");

  useEffect(() => {
    setLang(currentLocale === "en" ? "ENG" : "GEO");
  }, [currentLocale]);

  const toggleLanguage = () => {
    const newLang = lang === "ENG" ? "GEO" : "ENG";
    setLang(newLang);
    changeLocale(newLang === "ENG" ? "en" : "ka");
  };

  return (
    <button
      onClick={toggleLanguage}
      className="text-kiuMainDark border-1 rounded-md font-semibold px-2 py-1 hover:text-kiuMainLight transition-colors duration-200"
    >
      {lang}
    </button>
  );
}
