
"use client";
import React from 'react';

interface ProgramContentAreaProps {
    activeTab: string;
}

const ProgramContentArea: React.FC<ProgramContentAreaProps> = ({ activeTab }) => {
    return (
        <div className="py-8">
            {activeTab === 'legal-directory' && (
                <div className="space-y-4">
                        <li className="text-blue"><a href="">general academic regulations</a></li>
                        <li className="text-blue"><a href="">dormitory regulations</a></li>
                </div>
            )}

            
            {activeTab === 'academic-mobility' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'internal-mobility' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Internal Mobility</h2>
                    <p className='mt-2'>Details about internal mobility options, such as changing departments or campuses within the institution.</p>
                </div>
            )}
            {activeTab === 'external-mobility' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>External Mobility</h2>
                    <p className='mt-2'>Information about external mobility programs, such as international exchange opportunities with other universities.</p>
                </div>
            )}



            {activeTab === 'fees' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'dormitory-fees' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Dormitory Fees</h2>
                    <p className='mt-2'>Information regarding dormitory fees, accommodation costs, and payment procedures.</p>
                </div>
            )}
            {activeTab === 'tuition-fees' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Tuition Fees</h2>
                    <p className='mt-2'>Detailed breakdown of tuition fees for various programs and courses.</p>
                </div>
            )}

            {activeTab === 'campus' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'community-on-campus' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Community on Campus</h2>
                    <p className='mt-2'>Explore the vibrant student life, clubs, organizations, and events that make up our campus community.</p>
                </div>
            )}
            {activeTab === 'campuses-themselves' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Campuses Themselves</h2>
                    <p className='mt-2'>Discover our different campus locations, facilities, and academic buildings.</p>
                </div>
            )}

            {activeTab === 'library' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Library</h2>
                    <p className='mt-2'>Details about the university library resources, hours, and services.</p>
                </div>
            )}

            {activeTab === 'student-grant-program' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'current-grant-competition' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Current Grant Competition</h2>
                    <p className='mt-2'>Information about ongoing grant competitions, application requirements, and deadlines.</p>
                </div>
            )}
            {activeTab === 'financed-projects' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Financed Projects</h2>
                    <p className='mt-2'>Details on projects and initiatives that have received funding through the student grant program.</p>
                </div>
            )}

            {activeTab === 'erasmus-plus' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'university-of-valencia' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>University of Valencia</h2>
                    <p className='mt-2'>Information about Erasmus+ opportunities with the University of Valencia, including study periods and practical placements.</p>
                </div>
            )}
            {activeTab === 'university-of-chicago' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>University of Chicago</h2>
                    <p className='mt-2'>Details on exchange programs and collaborations with the University of Chicago through Erasmus+.</p>
                </div>
            )}

            {activeTab === 'news' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'geo-news' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Georgian News</h2>
                    <p className='mt-2'>Content related to news in Georgian. This section would typically load dynamic news articles from a database or API.</p>
                </div>
            )}
            {activeTab === 'eng-news' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>English News</h2>
                    <p className='mt-2'>Content related to news in English. This section would typically load dynamic news articles from a database or API.</p>
                </div>
            )}
        </div>
    );
};

export default ProgramContentArea;