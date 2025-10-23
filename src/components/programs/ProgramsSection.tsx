'use client';

import { useState } from 'react';
import Link from 'next/link';
import ProgramsGrid from './ProgramsGrid';
import { allPrograms, ProgramType } from '@/data/programs';
import { useI18n } from '@/locales/client';


export default function ProgramsSection() {
  const [activeTab, setActiveTab] = useState<ProgramType>('bachelors');
  const t = useI18n();

  const filteredPrograms = allPrograms.filter(
    (program) => program.programType === activeTab
  );

  const tabs: { type: ProgramType; labelKey: string }[] = [
    { type: 'bachelors', labelKey: 'bachelors' },
    { type: 'masters', labelKey: 'masters' },
    { type: 'doctoral', labelKey: 'doctorate' },
    { type: 'single-cycle', labelKey: 'singleCycle' },
  ];

  return (
    <section className="w-full bg-white py-16 px-4">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <h2 className="text-[48px] font-bold text-kiuMainDark text-center mb-12 tracking-wide">
          {t('programs')}
        </h2>

        {/* Mobile View - Vertical List */}
        <div className="block md:hidden">
          <div className="flex flex-col gap-4 max-w-md mx-auto">
            {tabs.map((tab) => (
              <Link
                key={tab.type}
                href={`/programs/${tab.type}`}
                className="block text-[18px] font-semibold uppercase tracking-wide text-kiuMainDark bg-white border-2 border-kiuMainDark rounded-lg py-4 px-6 text-center hover:bg-kiuMainDark hover:text-white transition-all duration-300"
              >
                {t(tab.labelKey as keyof typeof t)}
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop View - Tabs and Cards */}
        <div className="hidden md:block">
          {/* Tabs Navigation */}
          <div className="relative mb-16">
            {/* Horizontal Line */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gray-300 -translate-y-1/2" />
            
            {/* Tabs Container */}
            <div className="relative flex justify-center items-center gap-8 md:gap-12 lg:gap-16">
              {tabs.map((tab) => (
                <button
                  key={tab.type}
                  onClick={() => setActiveTab(tab.type)}
                  className="relative bg-white px-4"
                >
                  <span
                    className={`text-[18px] font-semibold uppercase tracking-wide transition-colors ${
                      activeTab === tab.type
                        ? 'text-kiuMainDark'
                        : 'text-gray-500'
                    }`}
                  >
                    {t(tab.labelKey as keyof typeof t)}
                  </span>
                  
                  {/* Active Underline */}
                  {activeTab === tab.type && (
                    <div className="absolute -bottom-[7px] left-0 right-0 h-[4px] bg-kiuMainDark rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Programs Grid */}
          <ProgramsGrid programs={filteredPrograms} />
        </div>
      </div>
    </section>
  );
}