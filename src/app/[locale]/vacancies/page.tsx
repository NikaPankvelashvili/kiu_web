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
            </div>

            <div className="lg:col-span-1">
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
    );
  }
}