"use client";

import StudentCard from '@/components/cards/StudentCard';
import { useNews } from '../context/NewsContext';
import Banner from '@/components/shared/Banner';
import { NavigationLinks, NavLink } from '@/components/shared/NavigationLinks';
import { useSearchParams } from 'next/navigation';

const navigationLinks: NavLink[] = [
  { labelKey: 'academic calendar and legal directory', href: '/students?section=academic-calendar' },
  { labelKey: 'mobility programs', href: '/students?section=mobility-programs' },
  { 
    labelKey: 'studying fees for students at KIU', 
    dropdown: [
      { labelKey: 'fees for georgian students', href: '/students?section=georgian-students-fees' },
      { labelKey: 'fees for international students', href: '/students?section=international-students-fees' }
    ]
  },
  { labelKey: 'check out our library to get useful books', href: '/students?section=library' },
  { 
    labelKey: 'KIU scholarships and grants for our students', 
    dropdown: [
      { labelKey: 'scholarships for georgian students', href: '/students?section=georgian-students-scholarships' },
      { labelKey: 'scholarships for international students', href: '/students?section=international-students-scholarships' }
    ]
  },
  { labelKey: 'see some KIU graduates success stories', href: '/students?section=kiu-graduates-success-stories' },
];

const sectionDescriptions: Record<string, string> = {
  "academic-calendar": "View KIU’s official academic calendar and legal regulations for students.",
  "mobility-programs": "Explore national and international mobility opportunities at KIU.",
  "georgian-students-fees": "Find detailed tuition information for Georgian students.",
  "international-students-fees": "Learn about tuition fees for international students studying at KIU.",
  "library": "Access KIU’s digital and physical library resources to support your studies.",
  "georgian-students-scholarships": "Discover scholarships and grants available to Georgian students.",
  "international-students-scholarships": "Find funding options for international students at KIU.",
  "kiu-graduates-success-stories": "Read inspiring stories of KIU graduates and their achievements.",
};

export default function StudentsPage() {
  const { studentData } = useNews();
  const searchParams = useSearchParams();
  const section = searchParams.get('section');
  const sectionText = section ? sectionDescriptions[section] : "Welcome to the Students Page — explore resources, programs, and success stories below.";

  return (
    <div>
      <Banner 
        imageSrc="/banner.png" 
        title="STUDENTS" 
        subtitle="see success stories of kiu graduates"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Students", current: true }]}
        locale="en"
      />

      <div className='my-8'></div>
      <NavigationLinks links={navigationLinks} color="default" currentSection="default" defaultLabelKey="admission"/>
      {sectionText && (
        <div className="text-left mt-6 mb-8 ml-4 font-medium">
          {sectionText}
        </div>
      )}

      {/* Show success stories only if selected */}
      {section === 'kiu-graduates-success-stories' && (
        <div className="container mx-auto py-8 space-y-8">
          <div className='flex flex-wrap gap-8 justify-center background-white py-8'>
            {studentData.map((student) => (
              <StudentCard 
                id={student.id}
                key={student.id}
                imageSrc={student.image}
                name={student.name}
                story={student.story}
              />
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <button className="bg-kiuMainDark text-white px-8 py-4 rounded-full hover:bg-kiuMainLight transition-colors duration-300">
              Read More Stories
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
