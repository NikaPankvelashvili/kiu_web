export default function CampusPage() {
  return (
    <div className="relative bg-white">

      <div>
        <img src="/assets/3.jpg" alt="Campus" className="h-96 w-full object-cover" />
      </div>

      <div className="text-left mt-8">
        <p className="max-w-6xl mx-auto px-6 py-16 text-lg leading-relaxed text-gray-700">
          Kutaisi International University (KIU) currently offers the largest campus (university city within a city) 
          in the South Caucasus. The KIU campus is located near the center of Kutaisi city. The campus is spread over 
          160 hectares and is surrounded by a biodiverse area.

          The campus is conveniently located and easily accessible. It is located 25 kilometers from Kutaisi International 
          Airport and only three hours from Tbilisi. Kutaisi International Airport receives flights from various central 
          cities in Europe and the world. Kutaisi has a bus station and a railway station with regular flights.

          KIU offers a technology-oriented educational ecosystem, comfortable and fully equipped living space. 
          The university includes modern and state-of-the-art laboratories, cafeterias, libraries, shared workspaces, 
          an interactive learning management system, and infrastructure that are essential for high-quality teaching and research.
        </p>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
        <div className="absolute left-1/7 right-6/8 top-0 h-1.5 bg-[#337ab7]"></div>
      </div>

      {/* Sections */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Campus Life */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black">Campus Life</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
            <p className="text-lg leading-relaxed md:w-3/5">
              Student life at KIU offers a welcoming place for everyone.
              Our campus is a vibrant community where students can engage in various activities,
              have time to entertain themselves and study well at the same time, spend time with their peers doing
              different projects. Enviroment and accomodation in our campus helps students grow to become well-rounded
              humans with many big career oppurtunities. 
            </p>
            <figure className="md:w-2/5 w-full">
              <img src="/assets/7.jpg" alt="Campus Life" className="w-full" />
              <figcaption className="text-sm text-gray-600 mt-2">
                Campus Life at KIU
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
        <div className="absolute left-1/7 right-7/10 top-0 h-1.5 bg-[#337ab7]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Sports & Athletics */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black">Sports & Athletics</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
            <p className="text-lg leading-relaxed md:w-3/5">
              At KIU, we believe in the importance of physical fitness and teamwork.
              Our sports programs offer a variety of activities, including soccer, basketball, athletics, table tennis,
              boardgames like backgammon, monopoly and chess.
              Students are encouraged to participate, whether at a competitive level or just for fun. 
              The competitions are held every year.
            </p>
            <figure className="md:w-2/5 w-full">
              <img src="/assets/5.jpg" alt="Sports & Athletics" className="w-full" />
              <figcaption className="text-sm text-gray-600 mt-2">
                Sports & Athletics at KIU
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
        <div className="absolute left-1/7 right-9/13 top-0 h-1.5 bg-[#337ab7]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Community & Clubs */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-black">Community & Clubs</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
              <div className="text-lg leading-relaxed md:w-3/5">
                KIU offers a wide range of clubs and organizations that cater to diverse interests.
                Whether you're into arts, technology, or social issues, there's a place for you.
                Joining a club is a great way to meet new people and develop your skills.
                <h1 className="text-sm mt-2 mb-1">See championships held at KIU:</h1>
                <ul className="list-none text-sm leading-relaxed md:w-3/5">
                  <li>
                    <a href="/en/sports/football">
                      Football club championship series
                    </a>
                  </li>
                  <li>
                    <a href="/en/sports/basketball">
                      Basketball club championship series
                    </a>
                  </li>
                  <li>
                    <a href="/en/sports/table-tennis">
                      Table tennis championship
                    </a>
                  </li>
                  <li>
                    <a href="/en/sports/chess">
                      Universities Chess Club championship qualifiers
                    </a>
                  </li>
                </ul>
              </div>
            <figure className="md:w-2/5 w-full">
              <img src="/assets/4.jpg" alt="Campus Life" className="w-full" />
              <figcaption className="text-sm text-gray-600 mt-2">
                Campus Life at KIU
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
        <div className="absolute left-1/7 right-5/6 top-0 h-1.5 bg-[#337ab7]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Arts */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black">Arts</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
            <p className="text-lg leading-relaxed md:w-3/5">
              The arts are an integral part of campus life at KIU.
              We host various events, including music concerts and art exhibitions.
              Our campus provides opportunities for students to express their creativity and appreciate the arts.
            </p>
            <figure className="md:w-2/5 w-full">
              <img src="/assets/2.jpg" alt="Arts" className="w-full" />
              <figcaption className="text-sm text-gray-600 mt-2">
                Arts at KIU
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
        <div className="absolute left-1/7 right-5/7 top-0 h-1.5 bg-[#337ab7]"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Health & Wellness */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black">Health & Wellness</h1>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-20">
            <p className="text-lg leading-relaxed md:w-3/5">
              At KIU, we prioritize the health and well-being of our students.
              Our campus offers various resources, including counseling services.
              We believe that a healthy mind and body are essential for academic success.
            </p>
            <figure className="md:w-2/5 w-full">
              <img src="/assets/6.jpg" alt="Health & Wellness" className="w-full" />
              <figcaption className="text-sm text-gray-600 mt-2">
                Health & Wellness at KIU
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Separator line */}
      <div className="relative my-12">
        <div className="border-t border-gray-300 absolute left-0 right-0"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 mb-20">
        {/* Video Tour */}
          <iframe src="https://www.youtube.com/embed/3TSlzCQJPGg" title="KIU Campus Video Tour - KIU კამპუსის ვიდეო ტური 2021" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            className="w-full h-100 mt-10"
          >
          </iframe>
      </div>
    </div>
  );
}
