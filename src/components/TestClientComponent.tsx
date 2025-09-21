'use client';

import { useChangeLocale, useCurrentLocale } from '@/locales/client';

// TODO: Remove this component later

export const TestClientComponent = () => {
  const changeLocale = useChangeLocale();
  const locale = useCurrentLocale();

  return (
    <div>
      <p>Current locale: {locale}</p>
      <div className="flex gap-2">
        <button className="cursor-pointer" onClick={() => changeLocale('en')}>
          English
        </button>
        <button className="cursor-pointer" onClick={() => changeLocale('ka')}>
          Georgian
        </button>
      </div>
    </div>
  );
};
