// ProgramTabs.tsx
"use client";
import React from 'react';

// Define the props the component will accept, now with all new dropdown props
interface ProgramTabsProps {
    activeTab: string;
    onTabClick: (tabId: string) => void;
    // News Dropdown Props
    isNewsDropdownOpen: boolean;
    onNewsMouseEnter: () => void;
    onNewsMouseLeave: () => void;
    onNewsSubItemClick: (tabId: string) => void;
    // Academic Mobility Dropdown Props
    isAcademicMobilityDropdownOpen: boolean;
    onAcademicMobilityMouseEnter: () => void;
    onAcademicMobilityMouseLeave: () => void;
    onAcademicMobilitySubItemClick: (tabId: string) => void;
    // Fees Dropdown Props
    isFeesDropdownOpen: boolean;
    onFeesMouseEnter: () => void;
    onFeesMouseLeave: () => void;
    onFeesSubItemClick: (tabId: string) => void;
    // Student Grant Program Dropdown Props
    isSGPDropdownOpen: boolean;
    onSGPMouseEnter: () => void;
    onSGPMouseLeave: () => void;
    onSGPSubItemClick: (tabId: string) => void;
    // Erasmus+ Dropdown Props
    isErasmusDropdownOpen: boolean;
    onErasmusMouseEnter: () => void;
    onErasmusMouseLeave: () => void;
    onErasmusSubItemClick: (tabId: string) => void;
    // Campus Dropdown Props (NEW)
    isCampusDropdownOpen: boolean;
    onCampusMouseEnter: () => void;
    onCampusMouseLeave: () => void;
    onCampusSubItemClick: (tabId: string) => void;
}

const ProgramTabs: React.FC<ProgramTabsProps> = ({
    activeTab,
    onTabClick,
    isNewsDropdownOpen,
    onNewsMouseEnter,
    onNewsMouseLeave,
    onNewsSubItemClick,
    isAcademicMobilityDropdownOpen,
    onAcademicMobilityMouseEnter,
    onAcademicMobilityMouseLeave,
    onAcademicMobilitySubItemClick,
    isFeesDropdownOpen,
    onFeesMouseEnter,
    onFeesMouseLeave,
    onFeesSubItemClick,
    isSGPDropdownOpen,
    onSGPMouseEnter,
    onSGPMouseLeave,
    onSGPSubItemClick,
    isErasmusDropdownOpen,
    onErasmusMouseEnter,
    onErasmusMouseLeave,
    onErasmusSubItemClick,
    isCampusDropdownOpen, // NEW
    onCampusMouseEnter,   // NEW
    onCampusMouseLeave,   // NEW
    onCampusSubItemClick  // NEW
}) => {
    const activeTabClasses = 'text-green-600 border-green-600';
    const inactiveTabClasses = 'text-gray-600 border-transparent hover:text-green-700 hover:border-gray-300';

    const tabs = [
        { id: 'legal-directory', label: 'Legal Directory' },
        { id: 'academic-mobility', label: 'Academic Mobility' },
        { id: 'fees', label: 'Fees' },
        { id: 'campus', label: 'Campus' }, // Now a dropdown
        { id: 'library', label: 'Library' },
        { id: 'student-grant-program', label: 'Student Grant Program' },
        { id: 'erasmus-plus', label: 'Erasmus+' },
        { id: 'news', label: 'News' },
    ];

    return (
        <div className="border-b border-gray-300">
            <ul className="flex -mb-px">
                {tabs.map((tab) => {
                    // Logic to determine if a tab (or its sub-items) is currently active
                    const isActive = activeTab === tab.id ||
                                     (tab.id === 'news' && (activeTab === 'geo-news' || activeTab === 'eng-news')) ||
                                     (tab.id === 'academic-mobility' && (activeTab === 'internal-mobility' || activeTab === 'external-mobility')) || // Updated sub-items
                                     (tab.id === 'fees' && (activeTab === 'dormitory-fees' || activeTab === 'tuition-fees')) || // Updated sub-items
                                     (tab.id === 'student-grant-program' && (activeTab === 'current-grant-competition' || activeTab === 'financed-projects')) || // Updated sub-items
                                     (tab.id === 'erasmus-plus' && (activeTab === 'university-of-valencia' || activeTab === 'university-of-chicago')) || // Updated sub-items
                                     (tab.id === 'campus' && (activeTab === 'community-on-campus' || activeTab === 'campuses-themselves')); // NEW Campus sub-items

                    const classes = isActive ? activeTabClasses : inactiveTabClasses;

                    if (tab.id === 'news') {
                        return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onNewsMouseEnter}
                                onMouseLeave={onNewsMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isNewsDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-32 z-10 border border-gray-200 rounded">
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onNewsSubItemClick('geo-news')}>Geo News</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onNewsSubItemClick('eng-news')}>Eng News</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- Academic Mobility Tab ---
                    else if(tab.id === 'academic-mobility'){
                         return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onAcademicMobilityMouseEnter}
                                onMouseLeave={onAcademicMobilityMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isAcademicMobilityDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-48 z-10 border border-gray-200 rounded"> {/* Increased width */}
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onAcademicMobilitySubItemClick('internal-mobility')}>Internal Mobility</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onAcademicMobilitySubItemClick('external-mobility')}>External Mobility</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- Fees Tab ---
                    else if (tab.id === 'fees') {
                        return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onFeesMouseEnter}
                                onMouseLeave={onFeesMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isFeesDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-40 z-10 border border-gray-200 rounded">
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onFeesSubItemClick('dormitory-fees')}>Dormitory Fees</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onFeesSubItemClick('tuition-fees')}>Tuition Fees</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- Campus Tab (NEW DROPDOWN) ---
                    else if (tab.id === 'campus') {
                        return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onCampusMouseEnter}
                                onMouseLeave={onCampusMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isCampusDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-48 z-10 border border-gray-200 rounded">
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onCampusSubItemClick('community-on-campus')}>Community on Campus</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onCampusSubItemClick('campuses-themselves')}>Campuses Themselves</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- Student Grant Program Tab ---
                    else if (tab.id === 'student-grant-program') {
                        return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onSGPMouseEnter}
                                onMouseLeave={onSGPMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isSGPDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-56 z-10 border border-gray-200 rounded"> {/* Increased width */}
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onSGPSubItemClick('current-grant-competition')}>Current Grant Competition</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onSGPSubItemClick('financed-projects')}>Financed Projects</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- Erasmus+ Tab ---
                    else if (tab.id === 'erasmus-plus') {
                        return (
                            <li
                                className="me-2 flex-shrink-0 relative"
                                key={tab.id}
                                onMouseEnter={onErasmusMouseEnter}
                                onMouseLeave={onErasmusMouseLeave}
                            >
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                                {isErasmusDropdownOpen && (
                                    <div className="absolute bg-white shadow-lg py-2 mt-0 w-48 z-10 border border-gray-200 rounded"> {/* Increased width */}
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onErasmusSubItemClick('university-of-valencia')}>University of Valencia</button>
                                        <button className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" onClick={() => onErasmusSubItemClick('university-of-chicago')}>University of Chicago</button>
                                    </div>
                                )}
                            </li>
                        );
                    }
                    // --- All other tabs (without dropdowns) ---
                    else {
                        return (
                            <li className="me-2 flex-shrink-0" key={tab.id}>
                                <button
                                    className={`inline-block p-4 text-sm font-medium border-b-2 transition-colors duration-200 ${classes}`}
                                    onClick={() => onTabClick(tab.id)}
                                    role="tab"
                                    aria-selected={isActive}
                                >
                                    {tab.label}
                                </button>
                            </li>
                        );
                    }
                })}
            </ul>
        </div>
    );
};

export default ProgramTabs;