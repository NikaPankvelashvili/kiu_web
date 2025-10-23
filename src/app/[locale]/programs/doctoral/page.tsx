import ProgramsGrid from '@/components/programs/ProgramsGrid';
import Banner from '@/components/shared/Banner';
import { getProgramsByType } from '@/data/programs';
import { getI18n } from '@/locales/server';

export default async function DoctoralPage() {
  const programs = getProgramsByType('doctoral');
  const t = await getI18n();

  return (
    <div className="w-full bg-white">
      <Banner 
        title={t('doctorate')}
        imageSrc="/banner.png"
        breadcrumbs={[
          { label: t('about'), href: '/' },
          { label: t('doctorate'), current: true },
        ]}
      />

      <section className="max-w-[1400px] mx-auto px-4 py-12">
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Pursue the highest level of academic achievement with our doctoral programs,
          designed to develop your research capabilities and contribute to knowledge in your field.
        </p>

        <ProgramsGrid programs={programs} />
        <br /><br />
      </section>
    </div>
  );
}
