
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
        <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><a href="#" className="text-blue-600 hover:text-blue-800 hover:underline">General Academic Regulations</a></li>
            <li className="text-blue-600"><a href="#" className="text-blue-600 hover:text-blue-800 hover:underline">Dormitory Regulations</a></li>
        </ul>
    </div>
            )}

            
            {activeTab === 'academic-mobility' && (
                <div className="space-y-4"></div>
            )}

            {activeTab === 'internal-mobility' && (
                 <div className="space-y-6">
        <h2 className='text-2xl font-semibold text-green-700'>Internal Mobility</h2>
        <div className='mt-2 space-y-4 text-gray-700'>
            <p>
                Kutaisi International University is announcing **internal mobility** for the **2024-25 Academic Year Spring Semester**.
                The registration form for students who wish to register for internal mobility will open on **February 3rd at 09:00**.
            </p>
            <p>
                Please see the online registration form for 2023-24 Academic Year Spring Semester internal mobility 
                <a href="https://forms.office.com/pages/responsepage.aspx?id=oTuhtXxiWEOLb8wJAn_zr-y-vUI5HZFEqRjEUuaVDqhUNktNQjNYRVFTSlMyVURWTFdCU1hORDdHNC4u&route=shorturl" className="text-blue-600 hover:underline font-medium">here</a>.
            </p>
            
            <p className="font-semibold text-lg border-l-4 border-green-500 pl-3 py-1 bg-gray-50">
                Registration Period: **February 3rd 09:00 - February 7th 18:00**
            </p>

            <p className="font-semibold">
                Interview with students registered for internal mobility: **February 10-13**.
            </p>
            
            <h3 className="text-xl font-semibold mt-6 pt-4 border-t border-gray-200">Contact Information for Educational Programs:</h3>
            <ul className="space-y-3">
                <li className='p-3 bg-gray-50 rounded border border-gray-200'>
                    **Bachelor program: Mathematics**<br/>
                    E-mail: <a href="mailto:math@kiu.edu.ge" className="text-blue-600 hover:underline">math@kiu.edu.ge</a><br/>
                    Tel: 511 134 197
                </li>
                <li className='p-3 bg-gray-50 rounded border border-gray-200'>
                    **Bachelor’s program: Computer Science**<br/>
                    E-mail: <a href="mailto:cs@kiu.edu.ge" className="text-blue-600 hover:underline">cs@kiu.edu.ge</a><br/>
                    Tel: 511 135 197
                </li>
                <li className='p-3 bg-gray-50 rounded border border-gray-200'>
                    **Bachelor’s program: Management**<br/>
                    E-mail: <a href="mailto:mgmt.admin@kiu.edu.ge" className="text-blue-600 hover:underline">mgmt.admin@kiu.edu.ge</a><br/>
                    Tel: 599 909 599
                </li>
            </ul>
            
            <h3 className="text-xl font-semibold mt-6 pt-4 border-t border-gray-200">For additional questions:</h3>
            <p className='p-3 bg-gray-50 rounded border border-gray-200'>
                E-mail: <a href="mailto:oss@kiu.edu.ge" className="text-blue-600 hover:underline">oss@kiu.edu.ge</a><br/>
                Tel: 511 133 197
            </p>
        </div>
    </div>
            )}
            {activeTab === 'external-mobility' && (
                <div className="space-y-6">
        <h2 className='text-2xl font-semibold text-green-700'>External Mobility</h2>
        <div className='mt-2 space-y-4 text-gray-700'>
            <p>
                Admission to Kutaisi International University through **external mobility** is available 
                **twice a year**, during the fall and spring semesters. 
                The deadlines for external mobility applications are set by the **Education Management Information System (EMIS)**.
            </p>
            <p>
                To enroll in Kutaisi International University with external mobility, students are required to register online through the portal:
                <a href="https://students.emis.ge/" aria-label='students.emis.ge registration portal' className="text-blue-600 hover:underline font-medium ml-2">students.emis.ge</a>
            </p>
        </div>
    </div>
            )}



            {activeTab === 'fees' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'dormitory-fees' && (
                 <div className="space-y-4">
        <h2 className='text-2xl font-semibold text-green-700'>Dormitory Fees</h2>
        <p className='mt-2 text-gray-700'>
            **250 ლარი** - 2 კაციანში (Double room)
            <br/>
            **500 ლარი** - 1 კაციანში (Single room)
            <br/>
            **300 ლარი** - სპეც 1 კაციანში (Special Single room)
        </p>
    </div>
            )}
            {activeTab === 'tuition-fees' && (
                 <div className="space-y-4">
        <h2 className='text-2xl font-semibold text-green-700'>Tuition Fees</h2>
        <p className='mt-2 text-gray-700'>This is undergoing some changes.</p>
    </div>
            )}

            {activeTab === 'campus' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'community-on-campus' && (
                <div className="space-y-4">
        <h2 className='text-2xl font-semibold text-green-700'>Community on Campus</h2>
        <p className='mt-2 text-gray-700'>
            Explore the vibrant student life, clubs, organizations, and events that make up our campus community.
            For example, there is this cool thing in KIU called **KIU Kapella**. You should all go and enjoy listening to it.
        </p>
    </div>
            )}
            {activeTab === 'campuses-themselves' && (
                <div className="space-y-4">
        <h2 className='text-2xl font-semibold text-green-700'>Campuses Themselves</h2>
        <p className='mt-2 text-gray-700'>The campuses are great, maaan, I love em.</p>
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
                  <div className="space-y-6 text-gray-700">
        <h2 className='text-2xl font-semibold text-green-700'>Current Grant Competition</h2>
        <p className='mt-2'>
            Kutaisi International University is now accepting applications for the **2024-2025 Student Project Funding Program**. The program aims to finance student projects that promote the development of student life and the educational environment.
        </p>
        <p>
            The project can be submitted by an active student, a group of students, a student club, or any student association.
        </p>

        <p className="font-bold text-red-600 text-lg">
            The deadline for submissions is **December 7, 2024**.
        </p>

        <h3 className="text-xl font-semibold pt-4">Project Categories:</h3>
        <ul className="list-disc list-inside space-y-3 pl-4">
            <li>
                **Student Life Support Projects:** Organizing cultural, creative and sports events, competitions, hackathons, festivals, student clubs and other activities on the territory of Georgia.
            </li>
            <li>
                **Student Educational Projects:** Organizing student research projects, quizzes, conferences and preparing for the Olympiads within Georgia, development/implementation of professional development courses, etc.
            </li>
            <li>
                **Startup Projects by Students:** A team of KIU students with innovative startup ideas that enhance student life diversity and promote a culture of collaboration can submit a proposal.
            </li>
        </ul>

        <h3 className="text-xl font-semibold pt-4">Eligibility Criteria:</h3>
        <ul className="list-disc list-inside space-y-3 pl-4">
            <li>Any student of the University, regardless of citizenship, shall be able to participate in the activities carried out within the project.</li>
            <li>The working language of the project activities shall be English or English and Georgian, except for foreign language clubs.</li>
            <li>The activity/event should serve to diversify student life at the University and create an inclusive environment, raising and developing students academic and professional skills.</li>
            <li>The student shall be eligible to participate in the submission of only two projects at the time, and the project coordinator may be present in only one project.</li>
        </ul>

        <h3 className="text-xl font-semibold pt-4">Submission Requirements:</h3>
        <ul className="list-disc list-inside space-y-3 pl-4">
            <li>Project application (see KIU Student Project Funding Application Form ST_FORM_004), which will provide information about the project initiative group, project objective, project description and justification, project implementation plan and schedule, expected results, budget for the project.</li>
            <li>CVs for the project coordinator and members of the core team.</li>
            <li>The project can be submitted in both English and Georgian.</li>
            <li>The project application can be submitted to the following e-mail address: <a href="mailto:sgp@kiu.edu.ge" className="text-blue-600 hover:underline">sgp@kiu.edu.ge</a></li>
        </ul>

        <h3 className="text-xl font-semibold pt-4">Project Financial Support:</h3>
        <p>
            The project budget shall not exceed **GEL 12,500**, including income tax (20%). Projects that will have a co-financing component are encouraged.
        </p>

        <p className='font-semibold pt-4'>
            For questions and/or consultations, please reach out to the Student Projects Financing Program team at the following email address: <a href="mailto:sgp@kiu.edu.ge" className="text-blue-600 hover:underline">sgp@kiu.edu.ge</a>
        </p>
    </div>
            )}
            {activeTab === 'financed-projects' && (
                <div className="space-y-6 text-gray-700">
        <h2 className='text-2xl font-semibold text-green-700'>Financed Projects</h2>
        
        <dl className="space-y-4">
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Competitive Programming Club</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** To popularize competitive programming among students and motivate prospective students to choose KIU, achieving recognition in the rankings of famous Olympiads and contests.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Toma Pirtskhelani (Coordinator), Nika Pkhakadze, Lasha Kvatashidze.
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Animation Club</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Projects 3D visualization and studying prototypes.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Valeri Gurgenashvili (Coordinator).
                </dd>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Musical Room</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Creating an enjoyable environment for students and university staff.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Giorgi Tsintsadze (Coordinator).
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">KIU Basketball Team</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Formation of a competitive basketball team.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Giorgi Tchabukiani (Coordinator).
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">KIU Math Club</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Representing KIU in international and local championships.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Sandro Vatsadze (Coordinator), Tato Badzgaradze.
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">KIU Football Team</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Promoting a health-conscious lifestyle.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Tariel Tsertsvadze (Coordinator).
                </dd>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">IQ197</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Enhancing education and fostering logical thinking among students while providing opportunities for healthy competition and teamwork activities.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Ana Molodini (Coordinator).
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Clevermind League</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Organizing intellectual competitions.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Natia Solomonidze (Coordinator).
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Volleyball Club</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Promoting a health-conscious lifestyle.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Nodar Qochiashvili (Coordinator).
                </dd>
            </div>

            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <dt className="text-lg font-bold">Georgian Rover Challenge KIU Club</dt>
                <dd className="mt-1 text-sm">
                    **Objective:** Robotics and STEM learning processes for students.
                </dd>
                <dd className="mt-2 text-sm">
                    **Core Team:** Mikheil Tenieshvili (Coordinator).
                </dd>
            </div>
        </dl>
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
                    <p className='mt-2'> არაფერია ახალი , ყველა ნიუსი გცოდნიათ უკვე.</p>
                </div>
            )}
            {activeTab === 'eng-news' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>English News</h2>
                    <p className='mt-2'>nothing new in the news section . is not that ironic?</p>
                </div>
            )}
        </div>
    );
};

export default ProgramContentArea;