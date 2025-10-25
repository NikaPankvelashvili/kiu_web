'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

interface ProgramCardProps {
  titleKey: string;
  programType: 'bachelors' | 'masters' | 'doctoral' | 'single-cycle';
  slug: string;
  imagePath: string;
  colorClass: string;
}

export default function ProgramCard({
  titleKey,
  programType,
  slug,
  imagePath,
  colorClass,
}: ProgramCardProps) {
  const t = useI18n();

  return (
    <Link href={`/programs/${programType}/${slug}`} className="group block w-full">
      <div className="rounded-[20px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
        <div className="relative w-full h-[123px] bg-[#1a1a2e] overflow-hidden">
          <Image
            src={imagePath}
            alt={t(titleKey as keyof typeof import('@/locales/en').default)}
            fill
            className="object-cover"
          />
        </div>

        <div className={`${colorClass} w-full h-[137px] flex items-center justify-center px-6`}>
          <h3 className="text-white text-center font-semibold text-[18px] leading-tight">
            {t(titleKey as keyof typeof import('@/locales/en').default)}
          </h3>
        </div>
      </div>
    </Link>
  );
}
