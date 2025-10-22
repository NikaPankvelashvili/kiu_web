import React from 'react';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

export default function Team() {
  const t = useI18n();
  const leadership = [
    {
      name: "Dr. Michael Anderson",
      position: "President",
      email: "president@university.edu",
      image: "/assets/1.jpg"
    },
    {
      name: "Prof. Jennifer Davis",
      position: "Vice President for Academic Affairs",
      email: "j.davis@university.edu",
      image: "/assets/2.jpg"
    },
    {
      name: "Dr. Robert Thompson",
      position: "Vice President for Research",
      email: "r.thompson@university.edu",
      image: "/assets/3.jpg"
    },
    {
      name: "Ms. Lisa Martinez",
      position: "Chief Financial Officer",
      email: "l.martinez@university.edu",
      image: "/assets/4.jpg"
    }
  ];

  const departments = [
    { name: "Admissions Office", email: "admissions@university.edu" },
    { name: "Student Services", email: "students@university.edu" },
    { name: "International Office", email: "international@university.edu" },
    { name: "Career Center", email: "careers@university.edu" },
    { name: "Library Services", email: "library@university.edu" },
    { name: "IT Support", email: "itsupport@university.edu" }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-kiuMainDark mb-4">{t('our_team')}</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t('about_team_description')}
        </p>
      </div>

      {/* Leadership Team */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-kiuMainDark mb-8 text-center">
          {t('about_leadership_team')}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((member, index) => (
            <div 
              key={index}
              className="bg-white overflow-hidden shadow-md"
            >
              <div className="relative h-56 bg-gray-200">
                <Image 
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h4 className="text-lg font-semibold text-kiuMainDark mb-1">
                  {member.name}
                </h4>
                <p className="text-sm text-kiuMainLight font-medium mb-3">
                  {member.position}
                </p>
                <a 
                  href={`mailto:${member.email}`}
                  className="text-sm text-gray-600 hover:text-kiuMainLight transition-colors"
                >
                  {member.email}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Departments */}
      <div className="bg-gray-50 rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-kiuMainDark mb-6 text-center">
          {t('about_key_departments')}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {departments.map((dept, index) => (
            <div 
              key={index}
              className="bg-white p-5 hover:shadow-md transition-shadow border border-gray-200"
            >
              <h4 className="font-semibold text-kiuMainDark mb-2">
                {dept.name}
              </h4>
              <a 
                href={`mailto:${dept.email}`}
                className="text-sm text-kiuMainLight hover:underline"
              >
                {dept.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}