"use client";

import { useNews } from "../../context/NewsContext";
import { useParams } from "next/navigation";

export default function StudentDetailsPage() {
    const { id } = useParams();
    const { studentData } = useNews();
    const student = studentData.find((s) => s.id === id);

    return (
        <div className="container mx-auto px-4 py-8">
            {student ? (
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold">{student.name}</h2>
                    <img src={student.image} alt={student.name} className="h-100 w-auto" />
                    <div className="flex gap-4">
                        <p>Age: {student.age}</p>
                        <p>Major: {student.major}</p>
                    </div>
                    <p>{student.story}</p>
                </div>
            ) : (
                <p>Student not found</p>
            )}
        </div>
    );
}
