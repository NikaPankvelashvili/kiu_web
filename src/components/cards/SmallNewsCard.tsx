import Link from 'next/link';

export default function SmallNewsCard({imgSrc, title, description, id}: {imgSrc: string, title: string, description: string, id: string | number}) {
    return (
        <Link href={`/news/${id}`}>
          <div className="relative h-70 w-auto overflow-hidden rounded-2xl shadow-lg group cursor-pointer">
            <img src={imgSrc} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

            <div className="absolute inset-0 bg-black/40 transition-all duration-500 group-hover:bg-black/60" />

            {/* Text content */}
            <div className="absolute bottom-0 p-4 text-white transition-all duration-500 group-hover:bottom-2">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm opacity-90">{description}</p>
            </div>
          </div>
        </Link>
    );
}