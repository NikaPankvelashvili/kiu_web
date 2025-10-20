'use client';

import React, { useState } from 'react';
import { FAQItemType } from "@/FAQ_data/faq";

type FAQItemProps = {
  item: FAQItemType;
};

const FAQItem: React.FC<FAQItemProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-300 py-4 last:border-b-0">
      <button
        className="flex justify-between items-center w-full text-left font-semibold text-lg text-gray-800 hover:text-gray-900 focus:outline-none" // Removed focus outline
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <svg
          className={`w-5 h-5 text-gray-600 transition-transform transform ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      {isOpen && (
        <div className="mt-2 pr-12 text-gray-700 text-base leading-relaxed">
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  );
};

export default FAQItem;