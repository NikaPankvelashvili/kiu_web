"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Search from "./Search";
import LanguageSelector from "./LanguageSelector";
import { RiArrowDropDownLine } from "react-icons/ri";
import { useI18n } from "@/locales/client";
import Logo from "./Logo";
import useOutsideClick from "@/hooks/useOutsideClick";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const t = useI18n()


  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const mobileRef = useRef<HTMLDivElement>(null);
  const programsRef = useRef<HTMLDivElement>(null);

  useOutsideClick(programsRef, () => setIsProgramsOpen(false), isProgramsOpen);

  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  useOutsideClick(mobileRef, (event) => {
    if (mobileButtonRef.current?.contains(event.target as Node)) return;
    setIsOpen(false);
  }, isOpen);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 80);
    };
    
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`w-full transition-all duration-300 ${isScrolled ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'} z-[9999]`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="hidden md:flex justify-between items-center py-4">
            <div className="flex items-center lg:gap-8 flex-wrap">
              <Link href="/">
                <Logo /> 
              </Link>

              <div className="hidden md:flex gap-6 text-sm md:text-base lg:text-lg text-kiuMainLight font-semibold">
                <div className="relative group">
                  <button className="cursor-pointer hover:text-kiuMainDark transition-colors whitespace-nowrap">
                    {t('programs')}
                    <RiArrowDropDownLine className="inline w-6 h-6" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 bg-white shadow-lg min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <Link href="/programs/bachelors" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('bachelors')}</Link>
                    <Link href="/programs/masters" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('masters')}</Link>
                    <Link href="/programs/doctoral" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('doctorate')}</Link>
                    <Link href="/programs/single-cycle" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('singleCycle')}</Link>
                  </div>
                </div>
                <Link href="/admission">{t('admission')}</Link>
                <Link href="/students">{t('students')}</Link>
                <Link href="/campus">{t('campus')}</Link>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <div className="flex items-center gap-6 mb-1">
                <Search />
                <LanguageSelector />
              </div>

              <div className="hidden md:flex gap-6 py-2 text-kiuMainDark font-medium whitespace-nowrap">
                <Link href="/about">{t('about')}</Link>
                <Link href="/projects">{t('projects')}</Link>
                <Link href="/news">{t('news')}</Link>
                <Link href="/vacancies">{t('vacancies')}</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <Logo/>
          </Link>
          <div className="flex items-center gap-6">
            <Search />
            <LanguageSelector />
            <button ref={mobileButtonRef} className="text-blue" onClick={() => setIsOpen(!isOpen)}>
              <img src="/assets/menu.svg" alt="Menu" className="w-10" />
            </button>
          </div>
        </div>

        <div ref={mobileRef}
          className={`md:hidden absolute top-full left-0 w-full bg-white shadow-md overflow-hidden transition-[max-height] duration-300 ease-in-out z-50 ${
            isOpen ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 py-4 px-6 text-kiuMainDark font-medium">
            <div ref={programsRef}>
              <button 
                className="flex items-center justify-between w-full text-left"
                onClick={() => setIsProgramsOpen(!isProgramsOpen)}
              >
                {t('programs')}
               <RiArrowDropDownLine size={32}
                  className={`w- transition-transform duration-200 ${isProgramsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <div className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
                isProgramsOpen ? 'max-h-48' : 'max-h-0'
              }`}>
                <div className="pl-4 pt-2 flex flex-col gap-2 text-sm">
                  <Link href="/programs/bachelors" className="py-1">{t('bachelors')}</Link>
                  <Link href="/programs/masters" className="py-1">{t('masters')}</Link>
                  <Link href="/programs/doctoral" className="py-1">{t('doctorate')}</Link>
                  <Link href="/programs/single-cycle" className="py-1">{t('singleCycle')}</Link>
                </div>
              </div>
            </div>
            <Link href="/admission">{t('admission')}</Link>
            <Link href="/students">{t('students')}</Link>
            <Link href="/campus">{t('campus')}</Link>
            <div className="border-t pt-3 flex flex-col gap-3 text-sm">
              <Link href="/about">{t('about')}</Link>
              <Link href="/projects">{t('projects')}</Link>
              <Link href="/news">{t('news')}</Link>
              <Link href="/vacancies">{t('vacancies')}</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className={`hidden md:block fixed top-0 left-0 right-0 z-50 bg-white shadow-md transition-all duration-300 ${
        isScrolled 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 -translate-y-full'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <div className="flex gap-6 font-semibold text-kiuMainLight text-base">
              <div className="relative group">
                <button className="cursor-pointer hover:text-kiuMainDark transition-colors whitespace-nowrap">
                  {t('programs')}
                  <RiArrowDropDownLine className="inline w-6 h-6" />
                </button>
                <div className="absolute top-full left-0 mt-2 bg-white shadow-lg min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <Link href="/programs/bachelors" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('bachelors')}</Link>
                  <Link href="/programs/masters" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('masters')}</Link>
                  <Link href="/programs/doctoral" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('doctorate')}</Link>
                  <Link href="/programs/single-cycle" className="block px-4 py-2 text-sm text-kiuMainLight hover:bg-gray-100 transition-colors">{t('singleCycle')}</Link>
                </div>
              </div>
              <Link href="/admission">{t('admission')}</Link>
              <Link href="/students">{t('students')}</Link>
              <Link href="/campus">{t('campus')}</Link>
            </div>

            <div className="flex items-center gap-6 text-kiuMainDark font-medium whitespace-nowrap">
              <Link href="/about">{t('about')}</Link>
              <Link href="/projects">{t('projects')}</Link>
              <Link href="/news">{t('news')}</Link>
              <Link href="/vacancies">{t('vacancies')}</Link>
              <LanguageSelector />
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content jump */}
      {/* <div className={`transition-all duration-300 ${isScrolled ? 'h-10' : 'h-0'}`}></div> */}
    </>
  );
}