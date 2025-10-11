export default function CampusCard({
    title, 
    description1, 
    description2,
    list,
    imageSrc1, 
    imageDesc1, 
    imageSrc2, 
    imageDesc2
}: {
    title: string, 
    description1: string, 
    description2: string,
    list: string[],
    imageSrc1: string, 
    imageDesc1: string, 
    imageSrc2: string, 
    imageDesc2: string
}) {
    return (
        <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-12 h-1 bg-blue-600 mr-4"></div>
            <h1 className="text-4xl font-bold text-blue-900">{title}</h1>
          </div>
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Left side - Text content */}
              <div className="flex-1">
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                    {description1}
                </p>
                <p className="text-lg leading-relaxed text-gray-700 mb-6">
                    {description2}
                </p>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">{title}:</h3>
                  <ul className="space-y-1 text-sm">
                    {list.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Right side - Stacked images */}
              <div className="flex flex-col gap-4 w-full md:w-80">
                <figure className="group">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={imageSrc1}
                      alt="Health and wellness facilities at KIU campus" 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="text-xs mt-2 text-center md:text-left">
                    {imageDesc1}
                  </figcaption>
                </figure>
                <figure className="group">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={imageSrc2}
                      alt="Campus environment and wellness programs" 
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <figcaption className="text-xs mt-2 text-center md:text-left">
                    {imageDesc2}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}