import ProgramsGrid from '@/components/programs/ProgramsGrid';
import Banner from '@/components/shared/Banner';
import { getProgramsByType } from '@/data/programs';
import { getI18n } from '@/locales/server';

export default async function BachelorsPage() {
  const programs = getProgramsByType('bachelors');
  const t = await getI18n();
  return (
    <div className="w-full bg-white">
      <Banner 
				title={t('bachelors')}
				imageSrc="/banner.png"
				breadcrumbs={[
					{ label: t('home'), href: '/' },
					{ label: t('bachelors'), current: true },
				]}
			/>

      <section className="max-w-[1400px] mx-auto px-4 py-12">
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Explore our undergraduate programs designed to provide you with a strong foundation
          in your chosen field and prepare you for professional success.
        </p>

        <ProgramsGrid programs={programs} />
        <br /><br />
      </section>
    </div>
  );
}