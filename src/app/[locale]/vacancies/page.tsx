"use client";

import { allVacancies } from '@/data/vacancies';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Banner from '@/components/shared/Banner';

const MAIN_VACANCIES_BANNER_IMAGE_URL = "/images/vacancies-main-banner.jpg"; 

export default function VacanciesPage() {
  const params = useParams();
  const locale = params.locale as string;

    return (
      <div>
        {/* Hero Section */}
        <Banner 
          imageSrc="/banner.png" 
          title="VACANCIES" 
          subtitle="join our team and make a difference"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Vacancies", current: true }
          ]}
          locale={locale}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">

          <div className="mb-10">
            <h2 className="text-3xl font-semibold border-b-2 border-kiuMainDark pb-4 mb-6 text-kiuMainDark">
              Expression of Interest
            </h2>
            <p className="mb-4 text-gray-700">
              If you are interested to work with us you can see our vacancies or contact us at:{" "}
              <a href="#" className="text-kiuMainLight hover:text-kiuMainDark hover:underline font-medium transition-colors duration-300">
                admin@kiu.edu.ge
              </a>
            </p>
            <p className="text-gray-700">
              We are seeking expressions of interest (EoI) from the future academic personnel and teaching assistants to be involved in the teaching and research activities at Kutaisi International University (KIU). For detailed information and to fill out an expression of interest form, please read the guidelines{" "}
              <a href="#" className="text-kiuMainLight hover:text-kiuMainDark hover:underline font-medium transition-colors duration-300">
                here
              </a>
              .
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-semibold border-b-2 border-kiuMainDark pb-4 mb-6 text-kiuMainDark">
              Current Vacancy
            </h2>
            <p className="text-gray-700">
              No current vacancies listed at this time. Please check back later.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-semibold border-b-2 border-kiuMainDark pb-4 mb-6 text-kiuMainDark">
              Closed Vacancies at KIU
            </h2>
            <ul className="list-none p-0 space-y-3">
              {allVacancies.map((vacancy) => (
                <li key={vacancy.id}>
                  <Link 
                    href={`/${locale}/vacancies/${vacancy.id}`} 
                    className="text-kiuMainLight hover:text-kiuMainDark text-lg block hover:underline transition-colors duration-300 font-medium"
                  >
                    {vacancy.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
}