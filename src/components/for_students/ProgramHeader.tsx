"use client";
import React from 'react';

// Define the props for ProgramHeader
interface ProgramHeaderProps {
    onStudentsHomeClick: () => void; // New prop for handling click on 'home - students'
}

const ProgramHeader: React.FC<ProgramHeaderProps> = ({ onStudentsHomeClick }) => {
    return (
        <div className="w-full relative overflow-hidden">
            <div
                className="relative w-full kiu-banner-bg"
                style={{
                    minHeight: '250px'
                }}
            >
                <div
                    className="absolute inset-0 w-full h-full kiu-banner-image"
                    style={{
                        minHeight: '250px',
                    }}
                />
                <div
                    className="bg-green-600 text-white py-3 pl-12 pr-16
                               absolute left-0 top-1/2 transform -translate-y-1/2"
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-0">Students</h1>
                    <h2>
                        {/* Changed the anchor tag to use the new prop */}
                        <a href="#" onClick={(e) => { e.preventDefault(); onStudentsHomeClick(); }}>
                            home - students
                        </a>
                    </h2>
                </div>
            </div>
        </div>
    );
};

export default ProgramHeader;