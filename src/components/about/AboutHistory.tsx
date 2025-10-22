import React from 'react';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

export default function AboutHistory() {
  const t = useI18n();
  
  return (
    <div className="gap-12 items-center">
      <div>
        <h2 className="text-4xl font-bold text-[var(--kiuMainDark)] mb-6">{t('our_history')}</h2>
        <div className="space-y-4 text-gray-700 leading-relaxed">
          <p>
            Kutaisi International University Campus is located in the city of Kutaisi. 
            Kutaisi International University (KIU) has opened its doors to the first 
            cohort of students in 2020. The goal of the university is to gradually 
            become an international hub of education, science and technology in the 
            region. As a result, Georgia will take the lead on international educational 
            and scientific arena.
          </p>
          <p>
            KIU is currently offering undergraduate degree English language programs. KIU 
            plans to add vocational, graduate, and post-graduate degree programs in the 
            future. The aim of the university is to prepare highly qualified workforce and 
            human capital that will promote economic growth and development of Georgia and 
            the entire region.
          </p>
          <p>
            The Cartu Foundation is investing over 1 billion Euro into the development of the 
            Kutaisi International University (KIU) project. Kutaisi International University 
            is legal entity for public law ( i.e a state university). 
          </p>
          <p>
            KIU collaborates with Technical University of Munich (TUM), the leading European 
            university. The operational model of the university is developed in partnership 
            with TUM and TUM International GmbH. The Honorary President of Kutaisi International 
            University is Prof. Dr. Wolfgang A. Herrmann, former President of TUM.
          </p>
        </div>
      </div>
    </div>
  );
}