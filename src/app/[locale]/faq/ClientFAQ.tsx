"use client";
import React, { useMemo, useState } from 'react';
import { FAQCategoryType } from '@/FAQ_data/faq';

type Props = {
  categories: FAQCategoryType[];
};

export default function ClientFAQ({ categories }: Props) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | 'all'>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!normalizedQuery && activeCategory === 'all') return categories;
    const cats = categories
      .filter((c) => activeCategory === 'all' || c.id === activeCategory)
      .map((c) => ({
        ...c,
        faqs: c.faqs.filter(
          (f) =>
            f.question.toLowerCase().includes(normalizedQuery) ||
            f.answer.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((c) => c.faqs.length > 0);
    return cats;
  }, [categories, normalizedQuery, activeCategory]);

  function toggle(id: string) {
    setOpenIds((s) => ({ ...s, [id]: !s[id] }));
  }

  return (
    <section className="bg-white shadow-sm rounded-lg p-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
        <div className="flex-1">
          <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
          <div className="relative">
            <svg className="w-5 h-5 text-kiuMainDark absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
            </svg>
            <input
              id="faq-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions, keywords, or topics..."
              className="pl-10 pr-4 py-3 w-full border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-kiuMainLight"
            />
          </div>
        </div>

        <div className="flex-shrink-0 flex items-center gap-2">
          <span className="text-sm text-gray-600">Category</span>
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${activeCategory === 'all' ? 'bg-kiuMainDark text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium ${activeCategory === c.id ? 'bg-kiuMainDark text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mb-4 text-sm text-gray-600">
        Showing {filtered.reduce((sum, c) => sum + c.faqs.length, 0)} result(s)
        {query ? <span className="ml-2">for <span className="font-medium text-gray-800">&quot;{query}&quot;</span></span> : null}
      </div>

      <div className="space-y-8">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No results found. Try different keywords or browse other categories.
          </div>
        ) : (
          filtered.map((cat) => (
            <div key={cat.id}>
              <h3 className="text-xl font-semibold text-kiuMainDark mb-4">{cat.title}</h3>
              <div className="border border-gray-100 rounded-lg divide-y">
                {cat.faqs.map((faq) => {
                  const isOpen = !!openIds[faq.id];
                  return (
                    <div key={faq.id} className="bg-white">
                      <button
                        onClick={() => toggle(faq.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-4 py-4 flex items-start justify-between gap-4 focus:outline-none"
                      >
                        <div>
                          <div className="text-gray-900 font-medium">{faq.question}</div>
                          <div className="text-sm text-gray-500 mt-1 hidden sm:block">{faq.answer.slice(0, 120)}{faq.answer.length > 120 ? '...' : ''}</div>
                        </div>
                        <div className="flex items-center">
                          <svg className={`w-5 h-5 text-kiuMainDark transform transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      <div
                        className={`px-4 overflow-hidden transition-[max-height,opacity] duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                        style={{ maxHeight: isOpen ? 400 : 0 }}
                        aria-hidden={!isOpen}
                      >
                        <div className="pb-4 text-gray-700 text-sm">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
