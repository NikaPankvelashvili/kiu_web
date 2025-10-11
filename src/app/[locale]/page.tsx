import { ImageCarousel } from '@/components/ImageCarousel';
import { getI18n } from '@/locales/server';

export default async function Home() {
  const t = await getI18n();

  return (
    <div className="">
      <ImageCarousel/>
      <section className='max-w-4xl mx-auto p-4 text-center space-y-4 mb-10'>
        <h1 className="text-3xl font-bold underline">
          K I U
        </h1>
        <p className="text-kiuMainDark text-lg leading-7">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          In dolorum ullam odit voluptate, corporis autem alias et 
          maxime ratione. Officiis facilis est eos exercitationem non 
          laudantium earum repellat recusandae neque.
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
          Quam iusto at ad consequatur eveniet ea, nisi iste aliquid 
          tempora in, quas similique quia esse culpa voluptate mollitia 
          neque dignissimos commodi?
        </p>
      </section>
    </div>
  );
}
