import React from 'react';
import { useI18n } from '@/locales/client';

export default function MissionGoals() {
  const t = useI18n();
  
  type Goal = {
    titleKey: 'about_academic_excellence' | 'about_research_innovation' | 'about_student_success' | 'about_global_engagement';
    description: string;
  };

  const goals: Goal[] = [
    {
      titleKey: "about_academic_excellence",
      description: "Deliver world-class education through innovative teaching methods and cutting-edge curriculum",
    },
    {
      titleKey: "about_research_innovation",
      description: "Foster groundbreaking research that addresses global challenges and advances knowledge",
    },
    {
      titleKey: "about_student_success",
      description: "Empower students with skills, knowledge, and opportunities for lifelong success",
    },
    {
      titleKey: "about_global_engagement",
      description: "Build international partnerships and prepare students for a globalized world",
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[var(--kiuMainDark)] mb-4">{t('about_our_mission')}</h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('about_mission_description')}
        </p>
      </div>

      <div className="mt-16">
        <h3 className="text-3xl font-bold text-kiuMainDark mb-8 text-center">
          {t('about_strategic_goals')}
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {goals.map((goal, index) => (
            <div 
              key={index}
              className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-kiuMainLight hover:shadow-lg transition-all duration-300"
            >
              <h4 className="text-xl font-semibold text-kiuMainDark mb-2">
                {t(goal.titleKey)}
              </h4>
              <p className="text-gray-600 leading-relaxed">
                {goal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}