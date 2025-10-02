import KiuCarousel from '@/components/KiuCarousel';
import { getI18n } from '@/locales/server';

export default async function Home() {
  const t = await getI18n();

  return (
    <div>
      <KiuCarousel />
    </div>
  );
}
