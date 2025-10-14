"use client";

import { allVacancies, Vacancy } from '@/data/vacancies';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const MAIN_VACANCIES_BANNER_IMAGE_URL = "/images/vacancies-main-banner.jpg"; 

export default function VacanciesPage() {
  const params = useParams();
  const locale = params.locale as string;
  const searchParams = useSearchParams();

  const currentVacancyId = searchParams.get('id'); 
  const selectedVacancy = currentVacancyId 
    ? allVacancies.find(v => v.id === currentVacancyId) 
    : undefined;

  const [facebookShareLink, setFacebookShareLink] = useState('');
  useEffect(() => {
    if (typeof window !== 'undefined' && selectedVacancy) {
      setFacebookShareLink(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`
      );
    }
  }, [selectedVacancy]);

  if (selectedVacancy) {
    const otherVacancies = allVacancies.filter(v => v.id !== selectedVacancy.id);

    return (
      <div>
        <div 
          className="relative bg-cover bg-center text-white py-20 md:py-32"
          style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${selectedVacancy.bannerImageUrl}')`,
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              {selectedVacancy.title}
            </h1>
            <div className="text-lg md:text-xl breadcrumbs">
              <Link href={`/${locale}`} className="hover:underline text-white/90">
                Home
              </Link>{" "}
              &rarr;{" "}
              <Link href={`/${locale}/vacancies`} className="hover:underline text-white/90">
                Vacancies List
              </Link>{" "}
              &rarr;{" "}
              <span className="text-white">
                {selectedVacancy.title}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="bg-amber-500 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md uppercase tracking-wide">
                    VACANCY
                  </span>
                  <a 
                    href={facebookShareLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700 transition-colors"
                  >
                    Share
                  </a>
                </div>

                {selectedVacancy.detailImageUrl && (
                  <div className="w-full h-80 relative overflow-hidden rounded-lg shadow-md mb-6">
                    <Image 
                      src={selectedVacancy.detailImageUrl} 
                      alt={selectedVacancy.title} 
                      fill 
                      style={{ objectFit: 'cover' }} 
                      className="hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                <h2 className="text-4xl font-bold text-emerald-700 mb-4">
                  {selectedVacancy.title}
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  {selectedVacancy.date}
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {selectedVacancy.fullDescription}
                </p>
                {selectedVacancy.linkHref && (
                  <p className="text-gray-700 leading-relaxed">
                    For more details and application instructions, please visit the{" "}
                    <a href={selectedVacancy.linkHref} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-800 hover:underline">
                      external page here
                    </a>.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <h3 className="text-2xl font-semibold border-b pb-4 mb-6 text-emerald-700">
                Other Vacancies
              </h3>
              <ul className="list-none p-0 space-y-4">
                {otherVacancies.map((otherVacancy) => (
                  <li key={otherVacancy.id}>
                    <Link 
                      href={`/${locale}/vacancies?id=${otherVacancy.id}`}
                      className="text-amber-600 hover:text-amber-800 text-lg block"
                    >
                      {otherVacancy.title}
                    </Link>
                    <p className="text-gray-500 text-sm mt-1">{otherVacancy.date}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div>
        <div 
          className="relative bg-cover bg-center text-white py-20 md:py-32"
          style={{ 
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${MAIN_VACANCIES_BANNER_IMAGE_URL}')`,
              backgroundPosition: 'center center',
              backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Vacancies List Page
            </h1>
            <div className="text-lg md:text-xl breadcrumbs">
              <Link href={`/${locale}`} className="hover:underline text-white/90">
                Home
              </Link>{" "}
              &rarr;{" "}
              <span className="text-white">
                Vacancies
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 bg-white shadow-lg rounded-lg -mt-10 relative z-10">

          <div className="mb-10">
            <h2 className="text-3xl font-semibold border-b pb-4 mb-6 text-emerald-700">
              Expression of Interest
            </h2>
            <p className="mb-4 text-gray-700">
              If you are interested to work with us you can see our vacancies or contact us at:{" "}
              <a href="#" className="text-amber-600 hover:text-amber-800 hover:underline">
                admin@kiu.edu.ge
              </a>
            </p>
            <p className="text-gray-700">
              We are seeking expressions of interest (EoI) from the future academic personnel and teaching assistants to be involved in the teaching and research activities at Kutaisi International University (KIU). For detailed information and to fill out an expression of interest form, please read the guidelines{" "}
              <a href="#" className="text-amber-600 hover:text-amber-800 hover:underline">
                here
              </a>
              .
            </p>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-semibold border-b pb-4 mb-6 text-emerald-700">
              Current Vacancy
            </h2>
            <p className="text-gray-700">
              No current vacancies listed at this time. Please check back later.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-semibold border-b pb-4 mb-6 text-emerald-700">
              Closed Vacancies at KIU
            </h2>
            <ul className="list-none p-0 space-y-3">
              {allVacancies.map((vacancy) => (
                <li key={vacancy.id}>
                  <Link 
                    href={`/${locale}/vacancies?id=${vacancy.id}`} 
                    className="text-amber-600 hover:text-amber-800 text-lg block"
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
}