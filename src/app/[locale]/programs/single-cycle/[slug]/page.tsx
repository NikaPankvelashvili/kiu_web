import { NavigationLinks, NavLink } from '@/components/shared/NavigationLinks';
import React from 'react';
import Banner from '@/components/shared/Banner';
import { getI18n } from '@/locales/server';
import { getProgramBySlug } from '@/data/programs';
import { notFound } from 'next/navigation';

const getProgramColor = (slug: string) => {
  switch (slug) {
    case 'computer-science':
      return 'cs';
    case 'management':
      return 'mgmt';
    case 'mathematics':
      return 'math';
    case 'design':
      return 'design';
    case 'law':
      return 'law';
    case 'psychology':
      return 'psy';
    case 'mathematics-applications':
      return 'mathApplications';
    case 'medicine':
      return 'mathApplications';
    default:
      return 'default';
  }
};

interface SingleCycleDetailPageProps {
  params: {
    slug: string;
  };
  searchParams: { section?: string };
}

export default async function SingleCycleDetailPage({
  params,
  searchParams,
}: SingleCycleDetailPageProps) {
  const { slug } = await params;
  const section = searchParams.section ?? 'about-the-school';
  const t = await getI18n();

  // Get program data
  const program = getProgramBySlug(slug, 'single-cycle');
  if (!program) {
    notFound();
  }

  // Navigation links for program detail page
  const navigationLinks: NavLink[] = [
    {
      labelKey: 'about_the_school',
      href: `/programs/single-cycle/${slug}?section=about-the-school`,
    },
    {
      labelKey: 'about_the_program',
      href: `/programs/single-cycle/${slug}?section=about-the-program`,
    },
    {
      labelKey: 'program_description',
      dropdown: [
        {
          labelKey: 'program_description',
          href: `/programs/single-cycle/${slug}?section=program-description`,
        },
        {
          labelKey: 'additional_programs',
          href: `/programs/single-cycle/${slug}?section=additional-programs`,
        },
      ],
    },
    {
      labelKey: 'academic_staff',
      dropdown: [
        {
          labelKey: 'program_manager',
          href: `/programs/single-cycle/${slug}?section=program-manager`,
        },
        {
          labelKey: 'academic_staff',
          href: `/programs/single-cycle/${slug}?section=academic-staff`,
        },
      ],
    },
    {
      labelKey: 'tuition_fee',
      dropdown: [
        { labelKey: 'tuition_fee', href: `/programs/single-cycle/${slug}?section=tuition-fee` },
        { labelKey: 'funding', href: `/programs/single-cycle/${slug}?section=funding` },
      ],
    },
  ];

  // Content for different sections
  const getSectionContent = (section: string) => {
    switch (section) {
      case 'about-the-school':
        return `
          <h2>About the School</h2>
          <p>Our school is committed to providing world-class education and fostering innovation in the field of ${program.titleKey}. We have a rich history of academic excellence and a strong commitment to student success.</p>
          <p>Our faculty consists of renowned experts and practitioners who bring real-world experience to the classroom, ensuring our students receive the most current and relevant education.</p>
        `;
      case 'about-the-program':
        return `
          <h2>About the Program</h2>
          <p>The ${program.titleKey} program is designed to provide students with comprehensive knowledge and practical skills in their chosen field. Our curriculum is regularly updated to reflect the latest industry trends and technological advancements.</p>
          <p>Students will have access to state-of-the-art facilities, cutting-edge technology, and opportunities for hands-on learning through internships and research projects.</p>
        `;
      case 'program-description':
        return `
          <h2>Program Description</h2>
          <p>Our ${program.titleKey} program offers a comprehensive curriculum that combines theoretical knowledge with practical application. Students will develop critical thinking skills, problem-solving abilities, and professional competencies.</p>
          <h3>Key Features:</h3>
          <ul>
            <li>Comprehensive curriculum covering all essential topics</li>
            <li>Hands-on learning opportunities</li>
            <li>Industry partnerships and internships</li>
            <li>Research opportunities</li>
            <li>Professional development support</li>
          </ul>
        `;
      case 'additional-programs':
        return `
          <h2>Additional Programs</h2>
          <p>In addition to the main ${program.titleKey} program, we offer several complementary programs and specializations that can enhance your educational experience:</p>
          <ul>
            <li>Certificate programs in specialized areas</li>
            <li>Professional development workshops</li>
            <li>Study abroad opportunities</li>
            <li>Research collaboration programs</li>
          </ul>
        `;
      case 'program-manager':
        return `
          <h2>Program Manager</h2>
          <p>Our program is led by experienced professionals who are dedicated to ensuring the highest quality of education and student success.</p>
          <p>The program manager works closely with faculty, students, and industry partners to continuously improve the curriculum and provide the best possible learning experience.</p>
        `;
      case 'academic-staff':
        return `
          <h2>Academic Staff</h2>
          <p>Our academic staff consists of highly qualified professionals with extensive experience in their respective fields. They are committed to providing excellent education and mentoring to our students.</p>
          <p>Faculty members regularly participate in research, publish academic papers, and maintain strong connections with industry professionals to ensure our curriculum remains current and relevant.</p>
        `;
      case 'tuition-fee':
        return `
          <h2>Tuition Fee</h2>
          <p>We are committed to making quality education accessible to all students. Our tuition fees are competitive and reflect the high value of the education we provide.</p>
          <p>For detailed information about tuition fees, payment plans, and financial aid options, please contact our admissions office.</p>
        `;
      case 'funding':
        return `
          <h2>Funding Opportunities</h2>
          <p>We offer various funding opportunities to help students finance their education, including scholarships, grants, and work-study programs.</p>
          <p>Our financial aid office can provide detailed information about available funding options and help you navigate the application process.</p>
        `;
      default:
        return `
          <h2>Welcome to ${program.titleKey}</h2>
          <p>This is the main page for the ${program.titleKey} program. Use the navigation links above to explore different aspects of our program.</p>
        `;
    }
  };

  return (
    <div>
      <Banner
        imageSrc={program.imagePath}
        title={t(program.titleKey as keyof typeof import('@/locales/en').default)}
        subtitle={`${t('singleCycle')} Program`}
        breadcrumbs={[
          { label: t('home'), href: '/' },
          { label: t('singleCycle'), href: 'programs/single-cycle' },
          {
            label: t(program.titleKey as keyof typeof import('@/locales/en').default),
            current: true,
          },
        ]}
      />
      <div className="my-8"></div>
      <NavigationLinks
        links={navigationLinks}
        color={getProgramColor(program.slug)}
        currentSection={section}
        defaultLabelKey="about_the_school"
      />
      <div className="mb-50 mt-10 md:mx-20 mx-10">
        <div dangerouslySetInnerHTML={{ __html: getSectionContent(section) }} />
      </div>
    </div>
  );
}
