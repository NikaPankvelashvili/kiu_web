import React from 'react';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

export default function Partners() {
  const t = useI18n();
  const partners = {
    academic: [
      { name: "Harvard University", country: "USA", image: "/assets/1.jpg" },
      { name: "University of Cambridge", country: "UK", image: "/assets/2.jpg" },
      { name: "Sorbonne University", country: "France", image: "/assets/3.jpg" },
      { name: "National University of Singapore", country: "Singapore", image: "/assets/4.jpg" }
    ],
    corporate: [
      { name: "Microsoft", sector: "Technology", image: "/assets/5.jpg" },
      { name: "Siemens", sector: "Engineering", image: "/assets/6.jpg" },
      { name: "Deloitte", sector: "Consulting", image: "/assets/7.jpg" },
      { name: "BMW Group", sector: "Automotive", image: "/assets/8.jpg" }
    ],
    research: [
      { name: "Max Planck Institute", country: "Germany", image: "/assets/9.jpg" },
      { name: "CERN", country: "Switzerland", image: "/assets/10.jpg" },
      { name: "European Space Agency", country: "EU", image: "/assets/1.jpg" },
      { name: "WHO", country: "International", image: "/assets/2.jpg" }
    ]
  };

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[var(--kiuMainDark)] mb-4">{t('partners')}</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t('about_partners_description')}
        </p>
      </div>

      {/* Academic Partners */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-[var(--kiuMainDark)] mb-8">
          {t('about_academic_partners')}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.academic.map((partner, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden bg-gray-100">
                <Image 
                  src={partner.image}
                  alt={partner.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="font-semibold text-[var(--kiuMainDark)] mb-1">
                {partner.name}
              </h4>
              <p className="text-sm text-gray-600">{partner.country}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate Partners */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-[var(--kiuMainDark)] mb-8">
          {t('about_corporate_partners')}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.corporate.map((partner, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden bg-gray-100">
                <Image 
                  src={partner.image}
                  alt={partner.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="font-semibold text-[var(--kiuMainDark)] mb-1">
                {partner.name}
              </h4>
              <p className="text-sm text-gray-600">{partner.sector}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Research Partners */}
      <div>
        <h3 className="text-2xl font-bold text-[var(--kiuMainDark)] mb-8">
          {t('about_research_partners')}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {partners.research.map((partner, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden bg-gray-100">
                <Image 
                  src={partner.image}
                  alt={partner.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h4 className="font-semibold text-[var(--kiuMainDark)] mb-1">
                {partner.name}
              </h4>
              <p className="text-sm text-gray-600">{partner.country}</p>
            </div>
          ))}
        </div>
      </div>

      
    </div>
    );
}