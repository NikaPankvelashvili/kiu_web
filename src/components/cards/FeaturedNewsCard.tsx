export default function FeaturedNewsCard({
  id,
  title,
  img,
  excerpt
}: {
  id: string;
  title: string;
  img: string;
  excerpt: string;
}) {
  return (
    <a href={`news/${id}`} className="block hover:bg-gray-50">
      <div className="flex flex-col md:flex-row gap-4 py-4">
        <img src={img} alt="news" className="w-full md:w-auto h-40 object-cover"/>
        <div className="flex-1">
          <p className="text-[15px] font-semibold leading-snug hover:underline">
            {title}
          </p>
          <p className="text-sm text-gray-600 mt-1 leading-snug">
            {excerpt}
          </p>
        </div>
      </div>
    </a>
  );
}


