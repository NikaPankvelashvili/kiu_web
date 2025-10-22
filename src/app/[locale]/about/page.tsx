'use client';
import React, { useState, useEffect } from 'react';
import Banner from '@/components/shared/Banner';
import AboutHistory from '@/components/about/AboutHistory';
import HonoraryPresident from '@/components/about/HonoraryPresident';
import MissionGoals from '@/components/about/MissionGoals';
import AdvisoryBoard from '@/components/about/AdvisoryBoard';
import Team from '@/components/about/Team';
import Partners from '@/components/about/Partners';
import ContactInfo from '@/components/about/ContactInfo';
import LegalDocuments from '@/components/about/LegalDocuments';
import { useI18n } from '@/locales/client';
import { FaArrowUp } from 'react-icons/fa6';

type NavigationSection = {
  id: string;
  labelKey: 'our_history' | 'honorary_president' | 'mission_and_goals' | 'advisory_board' | 
           'our_team' | 'legal_documents' | 'partners' | 'contact_us';
};

const navigationSections: NavigationSection[] = [
  { id: 'history', labelKey: 'our_history' },
  { id: 'president', labelKey: 'honorary_president'},
  { id: 'mission', labelKey: 'mission_and_goals' },
  { id: 'advisory-board', labelKey: 'advisory_board' },
  { id: 'team', labelKey: 'our_team'},
  { id: 'legal', labelKey: 'legal_documents' },
  { id: 'partners', labelKey: 'partners' },
  { id: 'contact', labelKey: 'contact_us' },
];

export default function AboutPage() {
  const t = useI18n();
  const [activeSection, setActiveSection] = useState('history');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (let i = navigationSections.length - 1; i >= 0; i--) {
        const section = document.getElementById(navigationSections[i].id);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(navigationSections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Banner 
        title={t('about_us')}
        subtitle={t('about_subtitle')}
        imageSrc="/assets/9.jpg"
      />
      
      {/* Mobile Navigation Toggle */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="font-semibold text-kiuMainDark">
            {t(navigationSections.find(s => s.id === activeSection)?.labelKey || 'about_us')}
          </span>
          <svg 
            className={`w-5 h-5 transition-transform ${isMobileMenuOpen ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-lg">
            <div className="max-h-96 overflow-y-auto">
              {navigationSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-4 py-3 flex items-center space-x-3 transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-50 text-kiuMainLight border-l-4 border-kiuMainLight'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className="font-medium">{t(section.labelKey)}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden lg:block lg:col-span-3">
            <nav className="sticky top-24 space-y-1">
              <h3 className="text-lg font-bold text-kiuMainDark mb-4 px-3">
                {t('quick_navigation')}
              </h3>
              {navigationSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center space-x-3 transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-kiuMainDark text-white shadow-md transform scale-105'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-sm font-medium">{t(section.labelKey)}</span>
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-20">
            <section id="history" className="scroll-mt-24">
              <AboutHistory />
            </section>

            <section id="president" className="scroll-mt-24">
              <HonoraryPresident />
            </section>

            <section id="mission" className="scroll-mt-24">
              <MissionGoals />
            </section>

            <section id="advisory-board" className="scroll-mt-24">
              <AdvisoryBoard />
            </section>

            <section id="team" className="scroll-mt-24">
              <Team />
            </section>

            <section id="legal" className="scroll-mt-24">
              <LegalDocuments />
            </section>

            <section id="partners" className="scroll-mt-24">
              <Partners />
            </section>

            <section id="contact" className="scroll-mt-24">
              <ContactInfo />
            </section>
          </main>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-20 right-5.5 w-12 h-12 bg-kiuMainLight text-white rounded-full shadow-lg hover:bg-kiuMainDark transition-all duration-300 flex items-center justify-center z-50 hover:scale-110"
        aria-label="Scroll to top"
      >
        <FaArrowUp size={24} />
      </button>
    </div>
  );
}