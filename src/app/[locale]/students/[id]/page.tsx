"use client";

import { useNews } from "../../context/NewsContext";
import { useParams } from "next/navigation";

export default function StudentDetailsPage() {
    const { id } = useParams();
    const { studentData } = useNews();
    const student = studentData.find((s) => s.id === id);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            {student ? (
                <div className="text-gray-800 leading-relaxed font-sans">
                    <img
                        src={student.image}
                        alt={student.name}
                        className="float-left mr-6 mb-4 w-full md:w-80 h-auto object-cover rounded-lg shadow-md"
                    />
                    <p className="text-xl font-semibold mb-4 text-kiuMainDark">
                        The inspiring journey of {student.name}, a dedicated graduate from Kutaisi International University.
                    </p>
                    <p className="text-lg text-gray-700 mb-4">
                        At {student.age} years old, {student.name} successfully completed a program in {student.major} at KIU. Their academic path was marked by dedication and a passion for their chosen field, leading to remarkable achievements.
                    </p>
                    <p className="text-lg text-gray-700 mb-4">
                        {student.story}
                    </p>
                    <div className="clear-both"></div>

                </div>
            ) : (
                <p className="text-center text-gray-600 text-lg">Student not found</p>
            )}
        </div>
    );
}
