import ProgramsGrid from '@/components/programs/ProgramsGrid';
import Banner from '@/components/shared/Banner';
import { getProgramsByType } from '@/data/programs';
import { getI18n } from '@/locales/server';

export default async function MastersPage() {
  const programs = getProgramsByType('masters');
  const t = await getI18n();

  return (
    <div className="w-full bg-white">
      <Banner
        title={t('masters')}
        imageSrc="/banner.png"
        breadcrumbs={[
          { label: t('about'), href: '/' },
          { label: t('masters'), current: true },
        ]}
      />

      <section className="max-w-[1400px] mx-auto px-4 py-12">
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Advance your career with our master&apos;s programs designed to deepen your expertise and
          prepare you for leadership roles in your field.
        </p>

        <ProgramsGrid programs={programs} />
        <br />
        <br />
      </section>
    </div>
  );
}
