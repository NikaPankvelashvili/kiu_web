"use client";

import { allVacancies } from "@/data/vacancies";
import { useParams } from "next/navigation";

export default function VacancyDetailsPage() {
    const { id } = useParams();
    const vacancy = allVacancies.find((v) => v.id === id);

    return (
        <div className="container mx-auto px-4 py-8">
            {vacancy ? (
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold">{vacancy.title}</h2>
                    <p className="text-gray-600">{vacancy.date}</p>
                    <p className="text-lg">{vacancy.shortDescription}</p>
                    <p>{vacancy.fullDescription}</p>
                    {vacancy.linkHref && (
                        <a href={vacancy.linkHref} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            External Link
                        </a>
                    )}
                </div>
            ) : (
                <p>Vacancy not found</p>
            )}
        </div>
    );
}