'use client';
import React, { useState } from 'react';
import { useI18n } from '@/locales/client';

export default function LegalDocuments() {
  const t = useI18n();
  const [activeTab, setActiveTab] = useState<'documents' | 'forms'>('documents');

  const documents = [
    { title: "University Charter", size: "2.3 MB", date: "2024-01-15", url: "/documents/charter.pdf" },
    { title: "Accreditation Certificate", size: "1.8 MB", date: "2024-03-20", url: "/documents/accreditation.pdf" },
    { title: "Annual Report 2024", size: "5.6 MB", date: "2024-06-30", url: "/documents/annual-report.pdf" },
    { title: "Financial Statements", size: "3.2 MB", date: "2024-07-15", url: "/documents/financial.pdf" },
    { title: "Code of Conduct", size: "1.1 MB", date: "2024-02-10", url: "/documents/code-of-conduct.pdf" },
    { title: "Privacy Policy", size: "890 KB", date: "2024-05-05", url: "/documents/privacy-policy.pdf" },
    { title: "International Collaboration Policy", size: "2.1 MB", date: "2024-09-20", url: "/documents/international-policy.pdf" },
    { title: "Data Protection Policy", size: "1.4 MB", date: "2024-10-10", url: "/documents/data-protection.pdf" },
    { title: "Intellectual Property Policy", size: "950 KB", date: "2024-10-15", url: "/documents/ip-policy.pdf" }
  ];

  const forms = [
    { title: "Student Enrollment Form", size: "450 KB", url: "/forms/enrollment.pdf" },
    { title: "Transcript Request Form", size: "320 KB", url: "/forms/transcript.pdf" },
    { title: "Leave of Absence Application", size: "280 KB", url: "/forms/leave.pdf" },
    { title: "Grade Appeal Form", size: "380 KB", url: "/forms/grade-appeal.pdf" },
    { title: "Transfer Credit Form", size: "410 KB", url: "/forms/transfer-credit.pdf" },
    { title: "Scholarship Application", size: "520 KB", url: "/forms/scholarship.pdf" },
    { title: "Mobility Form", size: "690 KB", date: "2024-10-25", url: "/forms/mobility.pdf" }
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[var(--kiuMainDark)] mb-4">
          {t('about_legal_information')}
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {t('about_legal_description')}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab('documents')}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === 'documents'
                ? 'bg-[var(--kiuMainLight)] text-white shadow-md'
                : 'text-gray-600 hover:text-[var(--kiuMainDark)]'
            }`}
          >
            {t('about_documents_tab')}
          </button>
          <button
            onClick={() => setActiveTab('forms')}
            className={`px-8 py-3 rounded-lg font-medium transition-all duration-200 ${
              activeTab === 'forms'
                ? 'bg-[var(--kiuMainLight)] text-white shadow-md'
                : 'text-gray-600 hover:text-[var(--kiuMainDark)]'
            }`}
          >
            {t('about_forms_tab')}
          </button>
        </div>
      </div>

      {/* Documents List */}
      {activeTab === 'documents' && (
        <div className="grid md:grid-cols-2 gap-4 h-80 overflow-y-auto">
          {documents.map((doc, index) => (
            <a
              key={index}
              href={doc.url}
              className="flex items-center justify-between p-5 bg-white border-2 border-gray-200 rounded-lg hover:border-[var(--kiuMainLight)] hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--kiuMainDark)] group-hover:text-[var(--kiuMainLight)]">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {doc.size} • Updated {doc.date}
                  </p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-[var(--kiuMainLight)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          ))}
        </div>
      )}

      {/* Forms List */}
      {activeTab === 'forms' && (
        <div className="grid md:grid-cols-2 gap-4 h-80 overflow-y-auto">
          {forms.map((form, index) => (
            <a
              key={index}
              href={form.url}
              className="flex items-center justify-between p-5 bg-white border-2 border-gray-200 rounded-lg hover:border-[var(--kiuMainLight)] hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-[var(--kiuMainLight)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--kiuMainDark)] group-hover:text-[var(--kiuMainLight)]">
                    {form.title}
                  </h3>
                  <p className="text-sm text-gray-500">{form.size}</p>
                </div>
              </div>
              <svg className="w-5 h-5 text-gray-400 group-hover:text-[var(--kiuMainLight)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          ))}
        </div>
      )}

      {/* Privacy Notice */}
      <div className="mt-12 bg-blue-50 border-l-4 border-[var(--kiuMainLight)] rounded-r-lg p-6">
        <h3 className="font-semibold text-[var(--kiuMainDark)] mb-2">
          {t('about_privacy_protection')}
        </h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          {t('about_privacy_notice')}
        </p>
      </div>
    </div>
  );
}