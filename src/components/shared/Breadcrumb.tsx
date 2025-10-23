"use client";
import React from "react";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  locale?: string;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items, locale }) => {
  return (
    <nav className="text-lg md:text-xl breadcrumbs" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && (
              <span className="mx-2 text-white/90"><FaArrowRight></FaArrowRight></span>
            )}
            {item.href ? (
              <Link 
                href={`/${locale || ''}${item.href}`} 
                className="hover:underline text-white/90 transition-colors duration-200"
              >
                {item.label}
              </Link>
            ) : (
              <span className={`${item.current ? 'text-white' : 'text-white/90'}`}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
