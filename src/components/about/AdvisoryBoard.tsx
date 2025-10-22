import React from 'react';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

export default function AdvisoryBoard() {
  const t = useI18n();
  const boardMembers = [
    {
      name: "Professor Dr. Wolfgang A. Herrmann",
      positions: [
        "Emeritus President of the Technical University of Munich, Germany",
        "Honorary President of the Kutaisi International University"
      ],
      image: "/assets/president.png"
    },
    {
      name: "Professor Dr. Markus Schwaiger",
      positions: [
        "President of the Bavarian Academy of Sciences and Humanities",
        "Founding Director of TranslaTUM"
      ],
      image: "/assets/president.png"
    },
    {
      name: "Professor Dr. Claus-Christian Carbon",
      positions: [
        "Director of the Department of General Psychology and Methodology at the Faculty of Humanities and Education of the University of Bamberg"
      ],
      image: "/assets/president.png"
    },
    {
      name: "Professor Dr. Werner G. Faix",
      positions: [
        "Founder of the School of International Business and Entrepreneurship (SIBE), Steinbeis University Berlin"
      ],
      image: "/assets/president.png"
    },
    {
      name: "Professor Dr. Helmut Friess",
      positions: [
        "Director of the Surgical Clinic and Policlinic at Technical University of Munich's Klinikum rechts der Isar"
      ],
      image: "/assets/president.png"
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-kiuMainDark mb-4">
          {t('advisory_board')}
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t('about_advisory_board_description')}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {boardMembers.map((member, index) => (
          <div 
            key={index}
            className="bg-white overflow-hidden shadow-md"
          >
            <div className="relative h-64 bg-gray-200">
              <Image 
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-kiuMainDark mb-3">
                {member.name}
              </h3>
              {member.positions.map((position, posIndex) => (
                <p key={posIndex} className="text-gray-600 text-sm mb-2">
                  {position}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}