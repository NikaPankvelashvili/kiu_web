"use client";

import { allVacancies } from "@/data/vacancies";
import { useParams } from "next/navigation";

export default function VacancyDetailsPage() {
    const { id } = useParams();
    const vacancy = allVacancies.find((v) => v.id === id);

    return (
        <div className="bg-white min-h-screen">
            {vacancy ? (
                <div className="container mx-auto px-4 py-8 max-w-4xl text-gray-800 leading-relaxed font-sans">
                    <h2 className="text-3xl font-bold text-kiuMainDark mb-6">
                        {vacancy.title}
                    </h2>

                    <p className="text-sm text-gray-500 mb-6 italic">
                        Posted on {vacancy.date}
                    </p>

                    <p className="text-lg text-gray-700 mb-4">
                        Explore this exciting opportunity at Kutaisi International University. We are seeking exceptional talent to join our dynamic team and contribute to our mission of academic excellence and innovation. This position represents a unique chance to be part of a forward-thinking institution dedicated to shaping the future of education and research.
                    </p>

                    <div className="mb-6 text-gray-700">
                        <h3 className="text-xl font-semibold text-kiuMainDark mt-6 mb-3">Position Overview:</h3>
                        <p className="text-lg mb-4">
                            {vacancy.shortDescription}
                        </p>
                    </div>

                    <div className="mb-6 text-gray-700">
                        <h3 className="text-xl font-semibold text-kiuMainDark mt-6 mb-3">Detailed Description:</h3>
                        <p className="text-lg mb-4">
                            {vacancy.fullDescription}
                        </p>
                    </div>

                    <p className="text-lg text-gray-700 mb-4">
                        This role offers an opportunity to work alongside leading professionals and contribute to groundbreaking initiatives at KIU. We value innovation, collaboration, and dedication, and we are committed to supporting our team members in their professional growth and development. Join us in making a meaningful impact on the academic community and beyond.
                    </p>

                    {vacancy.linkHref && (
                        <div className="mt-8">
                            <a 
                                href={vacancy.linkHref} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="inline-block bg-kiuMainDark text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-md"
                            >
                                Apply Now or Learn More →
                            </a>
                        </div>
                    )}
                </div>
            ) : (
                <p className="text-center text-gray-600 text-lg py-10">Vacancy not found</p>
            )}
        </div>
    );
}