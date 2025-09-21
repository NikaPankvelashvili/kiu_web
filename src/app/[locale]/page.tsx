import { TestClientComponent } from '@/components/TestClientComponent';
import { getI18n } from '@/locales/server';
import { CiFaceSmile } from 'react-icons/ci';

export default async function Home() {
  const t = await getI18n();

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-3xl font-bold underline flex">
        <CiFaceSmile color="yellow" fontSize={70} />
        {t('hello')}
      </h1>
      <TestClientComponent />
    </div>
  );
}
