'use client';
import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useI18n } from '@/locales/client';
import { RiArrowDropDownLine } from 'react-icons/ri';
import useOutsideClick from '@/hooks/useOutsideClick';

export interface NavLink {
  labelKey: string;
  href?: string;
  dropdown?: NavLink[];
}

interface NavigationProps {
  links: NavLink[];
  onLinkClick?: (href: string) => void;
  color?: 'default' | 'green';
  currentSection: string;
  defaultLabelKey?: string;
}

export const NavigationLinks: React.FC<NavigationProps> = ({ links, onLinkClick, color = 'default', currentSection, defaultLabelKey}) => {
  const t = useI18n();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileButtonRef = useRef<HTMLDivElement>(null);

  useOutsideClick(mobileRef, (event) => {
    if (mobileButtonRef.current?.contains(event.target as Node)) return;
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, mobileMenuOpen);

  const colorClasses = {
    default: {
      color: 'kiuMainDark',
      active: 'bg-kiuMainDark text-white',
      text: 'text-kiuMainDark',
      hover: 'hover:text-kiuMainLight transition-colors duration-200',
      mobileHover: 'hover:text-kiuMainLight transition-colors duration-200',
    },
    green: {
      color: 'text-kiuGreenDark',
      active: 'bg-kiuGreenDark text-white',
      text: 'text-kiuGreenDark',
      hover: 'hover:text-kiuGreenLight transition-colors duration-200',
      mobileHover: 'hover:text-kiugreenlight transition-colors duration-200',
    },
  };

  const colors = colorClasses[color];

  const isActive = (href?: string) => {
    if (!href) return false;
    const query = href.split('?')[1];
    if (!query) return false;
    const params = new URLSearchParams(query);
    const sectionParam = params.get('section');
    return sectionParam === currentSection;
  };

  const isParentActive = (link: NavLink) => {
    if (link.href && isActive(link.href)) return true;
    if (link.dropdown) {
      return link.dropdown.some((child) => isActive(child.href));
    }
    return false;
  };

  const getCurrentLabelKey = () => {
    // First check top-level links
    const topLink = links.find((link) => link.href?.includes(`section=${currentSection}`));
    if (topLink) return topLink.labelKey;

    // check dropdown links
    for (const link of links) {
      if (link.dropdown) {
        const child = link.dropdown.find((d) => d.href?.includes(`section=${currentSection}`));
        if (child) return child.labelKey;
      }
    }

    return defaultLabelKey || links[0]?.labelKey || "";
  };

  const handleLinkClick = (href?: string) => {
    if (href && onLinkClick) {
      onLinkClick(href);
    }
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (labelKey: string) => {
    setActiveDropdown(activeDropdown === labelKey ? null : labelKey);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-start space-x-1 flex-wrap">
        {links.map((link) => (
            <div
            key={link.labelKey}
            className="relative group max-w-[200px]"
            onMouseEnter={() => link.dropdown && setActiveDropdown(link.labelKey)}
            onMouseLeave={() => setActiveDropdown(null)}
            >
            {link.href ? (
              <Link
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`px-3 py-4 text-base font-medium transition-colors inline-block break-words ${
                  isActive(link.href)
                    ? colors.active
                    : `${colors.text} ${colors.hover}`
                }`}
              >
                {t(link.labelKey as keyof typeof t) }
              </Link>
            ) : (
              <button
                className={`px-6 py-4 text-base font-medium ${isParentActive(link) ? colors.active : `${colors.text} ${colors.hover}`} transition-colors w-full text-left break-words`}
              >
                {t(link.labelKey as keyof typeof t)}
                <RiArrowDropDownLine className={`absolute right-2 bottom-4 inline w-6 h-6 ml-1 ${link.dropdown ? '' : 'hidden'}`} />
              </button>
            )}
            {/* Dropdown Menu */}
            {link.dropdown && activeDropdown === link.labelKey && (
              <div className="absolute left-0 top-full mt-0 bg-white shadow-lg min-w-[200px] z-40">
                {link.dropdown.map((dropdownLink) => (
                  <Link
                    key={dropdownLink.labelKey}
                    href={dropdownLink.href || '#'}
                    onClick={() => handleLinkClick(dropdownLink.href)}
                    className={`block px-6 py-3 text-sm transition-colors whitespace-nowrap ${
                      isActive(dropdownLink.href)
                        ? colors.active
                        : `${colors.text} ${colors.hover}`
                    }`}
                  >
                    {t(dropdownLink.labelKey as keyof typeof t)}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Mobile dropdown button */}
      <div ref={mobileButtonRef} className="lg:hidden flex items-center justify-between py-4" 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <span className={`${colors.text} font-semibold text-lg`}>
          {t(getCurrentLabelKey() as keyof typeof t)}
        </span>
        <button
          className={`${colors.text} p-2`}
          aria-label="Toggle menu"
        >
        <RiArrowDropDownLine className={`w-8 h-8 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div ref={mobileRef} className="lg:hidden absolute left-0 right-0 bg-white border-b border-gray-200 shadow-lg z-40">
          {links.map((link) => (
            <div key={link.labelKey} className="relative sm:px-2 px-0">
              {link.href ? (
                <Link
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`block px-4 py-3 text-base font-medium break-words ${
                    isActive(link.href)
                      ? colors.active
                      : `${colors.text} ${colors.hover}`
                  }`}
                >
                  {t(link.labelKey as keyof typeof t)}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => toggleDropdown(link.labelKey)}
                    className={`w-full text-left px-4 py-3 text-base font-medium ${isParentActive(link) ? colors.active : `${colors.text} ${colors.hover}`} flex items-center justify-between break-words`}
                  >
                    {t(link.labelKey as keyof typeof t)}
                    <RiArrowDropDownLine className='mr-1.5 min-w-8 min-h-8 transition-transform' />
                  </button>
                  {link.dropdown && activeDropdown === link.labelKey && (
                    <div className="bg-gray-50">
                      {link.dropdown.map((dropdownLink) => (
                        <Link
                          key={dropdownLink.labelKey}
                          href={dropdownLink.href || '#'}
                          onClick={() => handleLinkClick(dropdownLink.href)}
                          className={`block px-8 py-2 text-sm whitespace-nowrap ${
                            isActive(dropdownLink.href)
                              ? colors.active
                              : `${colors.text} ${colors.mobileHover}`
                          }`}
                        >
                          {t(dropdownLink.labelKey as keyof typeof t)}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
      <div className={`mt-0.5 w-full bg-${colors.color} h-[1px]`}></div>
    </div>
  );
};
