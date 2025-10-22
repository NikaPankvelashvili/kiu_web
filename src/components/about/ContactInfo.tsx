import React from 'react';
import { useI18n } from '@/locales/client';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { FiPhoneCall } from 'react-icons/fi';
import { AiOutlineClockCircle } from 'react-icons/ai';

export default function ContactInfo() {
  const t = useI18n();
  
  type ContactMethod = {
    icon: React.ReactNode;
    titleKey: 'about_visit_us' | 'about_call_us' | 'about_email_us' | 'about_office_hours';
    details: string[];
  };

  const contactMethods: ContactMethod[] = [
    {
      icon: (
        <FaMapMarkerAlt className="w-8 h-8" />
      ),
      titleKey: "about_visit_us", 
      details: ["Akhalgazrdoba Ave", "Lane 5/7", "Kutaisi Georgia"]
    },
    {
      icon: (
        <FiPhoneCall className="w-8 h-8" />
      ),
      titleKey: "about_call_us",
      details: ["+995 32 2 123 456", "+995 32 2 123 457", "Mon-Fri: 9:00 - 18:00"]
    },
    {
      icon: (
        <MdEmail className="w-8 h-8" />
      ),
      titleKey: "about_email_us",
      details: ["info@university.edu", "admissions@university.edu", "support@university.edu"]
    },
    {
      icon: (
        <AiOutlineClockCircle className="w-8 h-8" />
      ),
      titleKey: "about_office_hours",
      details: ["Monday - Friday", "9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 2:00 PM"]
    }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[var(--kiuMainDark)] mb-4">
          {t('about_contact_info')}
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t('about_contact_description')}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {contactMethods.map((method, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl p-6 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-[var(--kiuMainLight)] rounded-full mb-4">
              {method.icon}
            </div>
            <h3 className="text-lg font-semibold text-[var(--kiuMainDark)] mb-3">
              {t(method.titleKey)}
            </h3>
            <div className="space-y-1">
              {method.details.map((detail, idx) => (
                <p key={idx} className="text-gray-600 text-sm">
                  {detail}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className="rounded-2xl p-8">
        <h3 className="text-2xl font-bold text-[var(--kiuMainDark)] mb-6 text-center">
          {t('about_find_us_map')}
        </h3>
        <div className="bg-white rounded-lg overflow-hidden shadow-md" style={{ height: '400px' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2934.8347435861406!2d42.714269367121936!3d42.20913887934688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x405ced9f18fc3b7d%3A0x9ceb5440a864540f!2sKutaisi%20International%20University!5e0!3m2!1sen!2sge!4v1760894174710!5m2!1sen!2sge"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}