"use client";

import { useChangeLocale, useCurrentLocale } from "@/locales/client";
import { useState, useEffect, useRef } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import useOutsideClick from "@/hooks/useOutsideClick";

export default function LanguageSelector() {
  const currentLocale = useCurrentLocale();
  const changeLocale = useChangeLocale();
  const [lang, setLang] = useState<"ENG" | "GEO">("ENG");
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useOutsideClick(dropdownRef, () => setOpen(false), open);

  useEffect(() => {
    setLang(currentLocale === "en" ? "ENG" : "GEO");
  }, [currentLocale]);

  const toggleOpen = () => setOpen((prev) => !prev);

  const selectLang = (selected: "ENG" | "GEO") => {
    setLang(selected);
    setOpen(false);
    changeLocale(selected === "ENG" ? "en" : "ka");
  };

  const otherLang = lang === "ENG" ? "GEO" : "ENG";

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      <div
        onClick={toggleOpen}
        className={`flex items-center text-kiuMainDark font-semibold cursor-pointer select-none px-2 py-1 border border-gray-300 rounded ${
          open ? "rounded-b-none" : ""
        }`}
      >
        <span>{lang}</span>
        <RiArrowDropDownLine size={24} className="ml-0.5" />
      </div>

      {open && (
        <div className="absolute left-0 w-full bg-white border border-gray-300 border-t-0 rounded-b shadow-md z-10">
          <div
            onClick={() => selectLang(otherLang)}
            className="px-3 py-2 cursor-pointer hover:bg-gray-100"
          >
            {otherLang}
          </div>
        </div>
      )}
    </div>
  );
}
