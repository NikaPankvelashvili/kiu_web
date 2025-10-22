import React from 'react';
import Image from 'next/image';
import { useI18n } from '@/locales/client';

export default function HonoraryPresident() {
  const t = useI18n();
  
  return (
    <div className="bg-gradient-to-br from-kiuMainLight to-kiuMainDark p-8 md:p-12 text-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">{t('honorary_president')}</h2>
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1">
            <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl">
              <Image 
                src="/assets/president.png" 
                alt="honorary president title"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="md:col-span-2 space-y-4">
            <div>
              <h3 className="text-2xl font-semibold mb-1">Prof. Dr. Wolfgang A. Herrmann</h3>
            </div>
            <p className="leading-relaxed text-blue-50">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sequi modi accusamus molestiae recusandae corporis! Cum expedita, molestias autem obcaecati ad in unde aperiam blanditiis aliquam assumenda doloribus enim exercitationem odio?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}