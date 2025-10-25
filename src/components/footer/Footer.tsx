'use client';
import { CiLocationOn } from 'react-icons/ci';
import { FaPhone, FaRegEnvelope } from 'react-icons/fa6';
import { LuFacebook, LuLinkedin, LuYoutube } from 'react-icons/lu';
import { useI18n } from '@/locales/client';
import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  const t = useI18n();

  return (
    <footer className="bg-kiuFooter text-white py-6 px-6">
      {/* Top Section - Connect With Us */}
      <div className="flex items-center gap-4 mb-6">
        <span>{t('connectWithUs')}</span>
        <div className="flex space-x-6">
          <a
            href="https://www.facebook.com/KutaisiInternationalUniversity/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <LuFacebook fontSize={35} />
          </a>
          <a
            href="https://www.youtube.com/@KutaisiInternationalUniversity"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <LuYoutube fontSize={35} />
          </a>
          <a
            href="https://www.linkedin.com/school/%E1%83%A5%E1%83%A3%E1%83%97%E1%83%90%E1%83%98%E1%83%A1%E1%83%98%E1%83%A1-%E1%83%A1%E1%83%90%E1%83%94%E1%83%A0%E1%83%97%E1%83%90%E1%83%A8%E1%83%9D%E1%83%A0%E1%83%98%E1%83%A1%E1%83%9D-%E1%83%A3%E1%83%9C%E1%83%98%E1%83%95%E1%83%94%E1%83%A0%E1%83%A1%E1%83%98%E1%83%A2%E1%83%94%E1%83%A2%E1%83%98-kutaisi-international-university/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80 transition-opacity"
          >
            <LuLinkedin fontSize={35} />
          </a>
        </div>
      </div>

      {/* Separator Line */}
      <div className="border-t border-gray-400/50 mb-6"></div>

      {/* Bottom Section - Three Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {/* Column 1: Logo */}
        <div className="hidden md:flex flex-col justify-between items-start space-y-4 border-r border-gray-400/50 mr-10">
          <Logo />
          <p className="text-sm">2025 kiu.edu.ge © {t('allRightsReserved')}</p>
        </div>

        {/* Column 2: Useful Links */}
        <div className="flex flex-col space-y-3 border-b md:border-b-0 md:border-r border-gray-400/50 pb-8 md:pb-0 md:mr-10">
          <h3 className="text-3xl font-medium mb-6">{t('usefulLinks')}</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://mes.gov.ge/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                MECS
              </a>
            </li>
            <li>
              <a
                href="https://www.tum.de/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                Technical University of Munich
              </a>
            </li>
            <li>
              <a
                href="https://naec.ge/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                NAEC
              </a>
            </li>
            <li>
              <a
                href="https://www.eqe.ge/ka"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-300 transition-colors"
              >
                NCEQE
              </a>
            </li>
            <li>
              <Link href="/faq" className="hover:text-gray-300 transition-colors">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-3xl font-medium mb-6">{t('contactUs')}</h3>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-2">
              <div>
                <div className="flex items-center space-x-1">
                  <CiLocationOn fontSize={20} className="mb-0.5" />
                  <span>{t('legalAddress')} </span>
                </div>
                <a
                  href="https://www.kiu.edu.ge/index.php?m=230"
                  className="underline hover:text-gray-300 transition-colors"
                >
                  <p className="ml-6">{t('addressLine1')}</p>
                  <p className="ml-6">{t('addressLine2')}</p>
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FaPhone fontSize={16} />
              <span>(+995) 577 477197</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaRegEnvelope fontSize={16} />
              <a href="mailto:info@kiu.edu.ge" className="hover:text-gray-300 transition-colors">
                info@kiu.edu.ge
              </a>
            </div>
            <div className="mt-2">
              <p>{t('internationalEnquiries')}</p>
              <a
                href="mailto:international@kiu.edu.ge"
                className="hover:text-gray-300 transition-colors"
              >
                international@kiu.edu.ge
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
