import { NavigationLinks, NavLink } from '@/components/shared/NavigationLinks'
import React from 'react'
import { sectionContent } from '../../../../content/admission';
import Banner from '@/components/shared/Banner';
import { getI18n } from '@/locales/server';

const navigationLinks: NavLink[] = [
  { labelKey: 'admission_through_the_unified_national_examinations', href: '/admission?section=through-unified-national-exams' },
  { 
    labelKey: 'admission_without_the_unified_national_examinations',
    dropdown: [
      { labelKey: 'for_georgian_citizens', href: '/admission?section=for-georgian-citzens' },
      { labelKey: 'for_foreign_citzens', href: '/admission?section=for-foreign-citzens' },
    ]
  },
  { labelKey: 'admission_to_masters_programs', href: '/admission?section=admission-to-masters-programs' },
  { 
    labelKey: 'admission_without_the_unified_graduate_examinations',
    dropdown: [
      { labelKey: 'for_georgian_citizens', href: '/admission?section=without-unified-graduate-exams-for-georgian-students' },
      { labelKey: 'for_foreign_citzens', href: '/admission?section=without-unified-graduate-exams-for-foreign-students' },
    ]
  },
  { labelKey: 'KIU_scholarships_for_foreign_citizens', href: '/admission?section=kiu-scholarships-for-foreign-citizens' },
  { labelKey: 'KIU_scolarship', href: '/admission?section=kiu-scolarship' }
];

export default async function Page({
  searchParams,
}: {
  searchParams: { section?: string }
}) {
  const params = await searchParams;
  const section = params.section ?? "default";
  const content = sectionContent[section] ?? "Default admission page content.";
  const t = await getI18n();

  return (
    <div>
      <Banner 
        imageSrc="/banner.png" 
        title={t("admission")} 
        subtitle="your journey to academic excellence starts here"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Admission", current: true }
        ]}
        locale="en"
      />
      <div className='my-8'></div>
      <NavigationLinks links={navigationLinks} color="default" currentSection={section} defaultLabelKey="admission"/>
      <p className='mb-50 mt-10 md:mx-20 mx-10'>
        {content}
      </p>
    </div>
  )
}
