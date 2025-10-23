import SmallNewsCard from '@/components/cards/SmallNewsCard';
import { ImageCarousel } from '@/components/ImageCarousel';
import ProgramsSection from '@/components/programs/ProgramsSection';
import { getI18n } from '@/locales/server';

export default async function Home() {
  const t = await getI18n();

  return (
    <div className="">
      <ImageCarousel/>
      <section className='max-w-4xl mx-auto p-4 text-center space-y-4 mb-10'>
        <h1 className="text-3xl font-bold">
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

      <ProgramsSection />

      <div className="flex justify-center gap-6 flex-wrap py-10 bg-gray-50">
        <SmallNewsCard
          imgSrc="/assets/1.jpg"
          title="Exciting News 1"
          description="This is a brief description of the first news item."
        />
        <SmallNewsCard
          imgSrc="/assets/2.jpg"
          title="Exciting News 2" 
          description="This is a brief description of the second news item."
        />
        <SmallNewsCard
          imgSrc="/assets/3.jpg"
          title="Exciting News 3"
          description="This is a brief description of the third news item."
        />
      </div>
    </div>
  );
}
