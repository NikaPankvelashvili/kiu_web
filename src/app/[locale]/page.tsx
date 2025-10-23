import SmallNewsCard from '@/components/cards/SmallNewsCard';
import { ImageCarousel } from '@/components/ImageCarousel';
import ProgramsSection from '@/components/programs/ProgramsSection';
import { getI18n } from '@/locales/server';
import Link from 'next/link';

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
      
      <ProgramsSection/>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* News Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-kiuMainDark">Latest News</h2>
          <Link 
            href="/news?page=1"
            className="group flex items-center gap-2 text-kiuMainDark font-medium hover:gap-3 transition-all duration-300"
          >
            <span>See All News</span>
            <svg 
              className="w-5 h-5 transition-transform group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M17 8l4 4m0 0l-4 4m4-4H3" 
              />
            </svg>
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SmallNewsCard
            imgSrc="/assets/1.jpg"
            title="Exciting News 1"
            description="This is a brief description of the first news item."
            id="1"
          />
          <SmallNewsCard
            imgSrc="/assets/2.jpg"
            title="Exciting News 2" 
            description="This is a brief description of the second news item."
            id="2"
          />
          <SmallNewsCard
            imgSrc="/assets/3.jpg"
            title="Exciting News 3"
            description="This is a brief description of the third news item."
            id="3"
          />
        </div>
      </div>
    </div>
  );
}