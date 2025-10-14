"use client";

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { allVacancies } from '@/data/vacancies';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function VacancyDetailPage() {
  const params = useParams();
  const locale = params.locale as string;
  const slug = params.slug as string; 

  const vacancy = allVacancies.find((v) => v.slug === slug);

  const otherVacancies = allVacancies.filter((v) => v.slug !== slug);

  const [facebookShareLink, setFacebookShareLink] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && vacancy) {
      setFacebookShareLink(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`
      );
    }
  }, [vacancy]);

  if (!vacancy) {
    return (
      <div className="flex items-center justify-center min-h-[50vh] text-gray-700 text-xl bg-red-100 p-8 rounded-md shadow-md">
        <strong className="text-red-700">ERROR:</strong> Vacancy not found for slug: <span className="font-mono bg-red-200 px-2 py-1 rounded">{slug}</span>. Please check the URL and data.
      </div>
    );
  }

  return (
    <div>
      <div 
        className="relative bg-cover bg-center text-white py-20 md:py-32"
        style={{ 
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${vacancy.bannerImageUrl}')`,
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            {vacancy.title}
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
              {vacancy.title}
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

              {vacancy.detailImageUrl && (
                <div className="w-full h-80 relative overflow-hidden rounded-lg shadow-md mb-6">
                  <Image 
                    src={vacancy.detailImageUrl} 
                    alt={vacancy.title} 
                    fill 
                    style={{ objectFit: 'cover' }} 
                    className="hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              <h2 className="text-4xl font-bold text-emerald-700 mb-4">
                {vacancy.title}
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                {vacancy.date}
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                {vacancy.fullDescription}
              </p>
              {vacancy.linkHref && (
                <p className="text-gray-700 leading-relaxed">
                  For more details and application instructions, please visit the{" "}
                  <a href={vacancy.linkHref} target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-800 hover:underline">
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
                    href={`/${locale}/vacancies/${otherVacancy.slug}`} 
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
}