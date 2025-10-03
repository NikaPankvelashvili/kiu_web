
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
                        <li><a href="">general academic regulations</a></li>
                        <li className="text-blue"><a href="">dormitory regulations</a></li>
                </div>
            )}

            
            {activeTab === 'academic-mobility' && (
                <div className="space-y-4"></div>
            )}

            {activeTab === 'internal-mobility' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Internal Mobility</h2>
                    <p className='mt-2'>
                        Kutaisi International 
                        University is announcing internal mobility for the
                        2024-25 Academic Year Spring Semester
                        The registration form for students who wish to register 
                        for internal mobility will open on February 3rd at 09:00.
                        Please see the online registration form for
                        2023-24 Academic Year Spring Semester internal mobility
<span><a href="https://forms.office.com/pages/responsepage.aspx?id=oTuhtXxiWEOLb8wJAn_zr-y-vUI5HZFEqRjEUuaVDqhUNktNQjNYRVFTSlMyVURWTFdCU1hORDdHNC4u&route=shorturl">here</a></span></p>

                <p>Registration Period: February 3rd 09:00 - February 7th 18:00

 

Interview with students registered for internal mobility: February 10-13.

 
</p>
<p>
For questions regarding the educational program, credit transfer and interview please contact:
Bachelors program: Mathematics
E-mail: math@kiu.edu.ge
Tel: 511 134 197</p>
<p>Bachelor’s program: Computer Science
E-mail: cs@kiu.edu.ge
Tel: 511 135 197

</p>
<p>Bachelor’s program: Management
E-mail: mgmt.admin@kiu.edu.ge
Tel: 599 909 599

</p>
<p>
    For additional questions please contact:    
E-mail: oss@kiu.edu.ge
Tel: 511 133 197
</p>
                </div>
            )}
            {activeTab === 'external-mobility' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>External Mobility</h2>
                    <p className='mt-2'>
                    Admission to Kutaisi International University
                    through external mobility is available
                    twice a year, during the fall and spring semesters.
                    The deadlines for external mobility applications are
                    set by the Education Management Information System (EMIS).
                    </p>
                    <p>
                        To enroll in Kutaisi 
                        International University with external mobility, 
                        students are required to register online through the portal:
                       <span><a href="https://students.emis.ge/" aria-label='sorry, but these guys do not have working link for this either.'>students.emis.ge</a></span> </p>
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