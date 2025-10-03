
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
                    <p className='mt-2'>250 ლარი - 2 კაციანში , 500 ლარი - 1 კაციანში , 300 ლარი - სპეც 1 კაციანში</p>
                </div>
            )}
            {activeTab === 'tuition-fees' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Tuition Fees</h2>
                    <p className='mt-2'>this is undergoing some changes</p>
                </div>
            )}

            {activeTab === 'campus' && (
                <div className="space-y-4"></div>
            )}
            {activeTab === 'community-on-campus' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Community on Campus</h2>
                    <p className='mt-2'>Explore the vibrant student life, clubs, organizations, and events that make up our campus community.
                        for example, there is this cool thing in kiu called KIU Kapella , you guys should all go and enjoy listening to it.
                    </p>
                </div>
            )}
            {activeTab === 'campuses-themselves' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Campuses Themselves</h2>
                    <p className='mt-2'>campuses are great maaan , I love em.</p>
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
                    <p className='mt-2'>Kutaisi International University is now accepting applications for the 2024-2025 Student Project Funding Program. The program aims to finance student projects that promote the development of student life and the educational environment.

The project can be submitted by an active student, a group of students, a student club, or any student association.

The deadline for submissions is December 7, 2024.


The program provides funding for the following categories of projects:


Student Life Support Projects

Organizing cultural, creative and sports events, competitions, hackathons, festivals, student clubs and other activities on the territory of Georgia.


Student Educational Projects

Organizing student research projects, quizzes, conferences and preparing for the Olympiads within Georgia, development/implementation of professional development courses, etc.


Startup Projects by Students

A team of KIU students with innovative startup ideas that enhance student life diversity and promote a culture of collaboration can submit a proposal.




Criteria

• Any student of the University, regardless of citizenship, shall be able to participate in the activities carried out within the project;
• The working language of the project activities shall be English or English and Georgian, except for foreign language clubs;
• The activity/event should serve to diversify student life at the University and create an inclusive environment, raising and developing students academic and professional skills;
• The student shall be eligible to participate in the submission of only two projects at the time, and the project coordinator may be present in only one project.



What is required to submit a project?

• Project application (see KIU Student Project Funding Application Form ST_FORM_004), which will provide information about the project initiative group, project objective, project description and justification, project implementation plan and schedule, expected results, budget for the project;
• CVs for the project coordinator and members of the core team;
• The project can be submitted in both English and Georgian;
• The project application can be submitted to the following e-mail address:sgp@kiu.edu.ge



Project financial support

The project budget shall not exceed GEL 12,500, including income tax (20%). Projects that will have a co-financing component are encouraged.


For questions and/or consultations, please reach out to the Student Projects Financing Program team at the following email address: sgp@kiu.edu.ge</p>
                </div>
            )}
            {activeTab === 'financed-projects' && (
                <div className="space-y-4">
                    <h2 className='text-2xl font-semibold'>Financed Projects</h2>
                    <p className='mt-2'>Competitive Programming Club

Objective: To popularize competitive programming among students and motivate prospective students to choose KIU, achieving recognition in the rankings of famous Olympiads and contests.

The Core Team Of Students Working On The Project: Toma Pirtskhelani (Coordinator) , Nika Pkhakadze, Lasha Kvatashidze.

 

 

Animation Club

Objective: Projects 3D visualization and studying prototypes.

The Core Team Of Students Working On The Project: Valeri Gurgenashvili (Coordinator).

 

 

Musical Room

Objective: Creating an enjoyable environment for students and university staff.

The Core Team Of Students Working On The Project: Giorgi Tsintsadze (Coordinator).

 

 

 

KIU Basketball Team

Objective: Formation of a competitive basketball team.

The Core Team Of Students Working On The Project: Giorgi Tchabukiani (Coordinator).

 

 

 

KIU Math Club 

Objective: Representing KIU in international and local championships.

The Core Team Of Students Working On The Project: Sandro Vatsadze (Coordinator), Tato Badzgaradze.

 

 

 

KIU Football Team 

Objective: Promoting a health-conscious lifestyle.

The Core Team Of Students Working On The Project: Tariel Tsertsvadze (Coordinator).

 

 

 

IQ197
Objective: Enhancing education and fostering logical thinking among students while providing opportunities for healthy competition and teamwork activities.

The Core Team Of Students Working On The Project: Ana Molodini (Coordinator).

 

 

 

Clevermind League Objective: Organizing intellectual competitions.

The Core Team Of Students Working On The Project: Natia Solomonidze (Coordinator).

 

 

 

Volleyball Club Objective: Promoting a health-conscious lifestyle.

The Core Team Of Students Working On The Project: Nodar Qochiashvili (Coordinator).

 

 

 

Georgian Rover Challenge KIU Club Objective: Robotics and STEM learning processes for students.

The Core Team Of Students Working On The Project: Mikheil Tenieshvili (Coordinator).

 </p>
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