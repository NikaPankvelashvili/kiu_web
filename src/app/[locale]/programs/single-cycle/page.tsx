import ProgramsGrid from '@/components/programs/ProgramsGrid';
import Banner from '@/components/shared/Banner';
import { getProgramsByType } from '@/data/programs';
import { getI18n } from '@/locales/server';

export default async function SingleCyclePage() {
  const programs = getProgramsByType('single-cycle');
  const t = await getI18n();

  return (
    <div className="w-full bg-white">
      <Banner 
        title={t('singleCycle')}
        imageSrc="/banner.png"
        breadcrumbs={[
          { label: t('about'), href: '/' },
          { label: t('singleCycle'), current: true },
        ]}
      />

      <section className="max-w-[1400px] mx-auto px-4 py-12">
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Our single-cycle programs provide comprehensive education that combines undergraduate
          and graduate studies, preparing you for professional practice in specialized fields.
        </p>

        <ProgramsGrid programs={programs} />
        <br /><br />
      </section>
    </div>
  );
}
