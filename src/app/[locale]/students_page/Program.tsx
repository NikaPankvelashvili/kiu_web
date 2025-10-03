"use client";
import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import ProgramTabs from '../../../components/for_students/ProgramTabs';
import ProgramHeader from '../../../components/for_students/ProgramHeader';
import ProgramContentArea from '../../../components/for_students/ProgramContentArea';
import Footer from '@/components/footer/Footer';
import Navbar from '@/components/navbar/Navbar';

const Program: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentTabParam = searchParams.get('tab');

    const activeTab = currentTabParam || 'legal-directory';

    // State for News dropdown
    const [isNewsDropdownOpen, setIsNewsDropdownOpen] = useState(false);
    // State for Academic Mobility dropdown
    const [isAcademicMobilityDropdownOpen, setIsAcademicMobilityDropdownOpen] = useState(false);
    // State for Fees dropdown
    const [isFeesDropdownOpen, setIsFeesDropdownOpen] = useState(false);
    // State for Student Grant Program dropdown
    const [isSGPDropdownOpen, setIsSGPDropdownOpen] = useState(false);
    // State for Erasmus+ dropdown
    const [isErasmusDropdownOpen, setIsErasmusDropdownOpen] = useState(false);
    // NEW State for Campus dropdown
    const [isCampusDropdownOpen, setIsCampusDropdownOpen] = useState(false);

    // Helper to close all dropdowns
    const closeAllDropdowns = () => {
        setIsNewsDropdownOpen(false);
        setIsAcademicMobilityDropdownOpen(false);
        setIsFeesDropdownOpen(false);
        setIsSGPDropdownOpen(false);
        setIsErasmusDropdownOpen(false);
        setIsCampusDropdownOpen(false);
    };

    const updateTabQuery = (tabId: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('tab', tabId);
        router.push(`?${params.toString()}`, { scroll: false });
    };

    const handleTabClick = (tabId: string) => {
        // Main tabs that have dropdowns should not navigate on click, just open/close dropdowns
        if (['news', 'academic-mobility', 'fees', 'student-grant-program', 'erasmus-plus', 'campus'].includes(tabId)) {
            return;
        }
        updateTabQuery(tabId);
        closeAllDropdowns(); // Close all dropdowns if a non-dropdown tab is clicked
    };

    // --- News Dropdown Handlers ---
    const handleNewsMouseEnter = () => {
        closeAllDropdowns(); // Close others
        setIsNewsDropdownOpen(true);
    };
    const handleNewsMouseLeave = () => {
        setIsNewsDropdownOpen(false);
    };
    const handleNewsSubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- Academic Mobility Dropdown Handlers ---
    const handleAcademicMobilityMouseEnter = () => {
        closeAllDropdowns(); // Close others
        setIsAcademicMobilityDropdownOpen(true);
    };
    const handleAcademicMobilityMouseLeave = () => {
        setIsAcademicMobilityDropdownOpen(false);
    };
    const handleAcademicMobilitySubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- Fees Dropdown Handlers ---
    const handleFeesMouseEnter = () => {
        closeAllDropdowns();
        setIsFeesDropdownOpen(true);
    };
    const handleFeesMouseLeave = () => {
        setIsFeesDropdownOpen(false);
    };
    const handleFeesSubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- Student Grant Program Dropdown Handlers ---
    const handleSGPMouseEnter = () => {
        closeAllDropdowns();
        setIsSGPDropdownOpen(true);
    };
    const handleSGPMouseLeave = () => {
        setIsSGPDropdownOpen(false);
    };
    const handleSGPSubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- Erasmus+ Dropdown Handlers ---
    const handleErasmusMouseEnter = () => {
        closeAllDropdowns();
        setIsErasmusDropdownOpen(true);
    };
    const handleErasmusMouseLeave = () => {
        setIsErasmusDropdownOpen(false);
    };
    const handleErasmusSubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- Campus Dropdown Handlers ---
    const handleCampusMouseEnter = () => {
        closeAllDropdowns();
        setIsCampusDropdownOpen(true);
    };
    const handleCampusMouseLeave = () => {
        setIsCampusDropdownOpen(false);
    };
    const handleCampusSubItemClick = (tabId: string) => {
        updateTabQuery(tabId);
        closeAllDropdowns();
    };

    // --- NEW Handler for "home - students" link in ProgramHeader ---
    const handleStudentsHomeClick = () => {
        updateTabQuery('legal-directory'); // Reset to the initial tab
        closeAllDropdowns(); // Ensure all dropdowns are closed
    };


    return (
        <main>
            <Navbar></Navbar>
            <ProgramHeader onStudentsHomeClick={handleStudentsHomeClick} /> {/* Pass the new handler */}

            <div className="max-w-7xl mx-auto px-4 mt-16 md:mt-12">

                <ProgramTabs
                    activeTab={activeTab}
                    onTabClick={handleTabClick}

                    // News dropdown props
                    isNewsDropdownOpen={isNewsDropdownOpen}
                    onNewsMouseEnter={handleNewsMouseEnter}
                    onNewsMouseLeave={handleNewsMouseLeave}
                    onNewsSubItemClick={handleNewsSubItemClick}

                    // Academic Mobility dropdown props
                    isAcademicMobilityDropdownOpen={isAcademicMobilityDropdownOpen}
                    onAcademicMobilityMouseEnter={handleAcademicMobilityMouseEnter}
                    onAcademicMobilityMouseLeave={handleAcademicMobilityMouseLeave}
                    onAcademicMobilitySubItemClick={handleAcademicMobilitySubItemClick}

                    // Fees dropdown props
                    isFeesDropdownOpen={isFeesDropdownOpen}
                    onFeesMouseEnter={handleFeesMouseEnter}
                    onFeesMouseLeave={handleFeesMouseLeave}
                    onFeesSubItemClick={handleFeesSubItemClick}

                    // Student Grant Program dropdown props
                    isSGPDropdownOpen={isSGPDropdownOpen}
                    onSGPMouseEnter={handleSGPMouseEnter}
                    onSGPMouseLeave={handleSGPMouseLeave}
                    onSGPSubItemClick={handleSGPSubItemClick}

                    // Erasmus+ dropdown props
                    isErasmusDropdownOpen={isErasmusDropdownOpen}
                    onErasmusMouseEnter={handleErasmusMouseEnter}
                    onErasmusMouseLeave={handleErasmusMouseLeave}
                    onErasmusSubItemClick={handleErasmusSubItemClick}

                    // Campus dropdown props
                    isCampusDropdownOpen={isCampusDropdownOpen}
                    onCampusMouseEnter={handleCampusMouseEnter}
                    onCampusMouseLeave={handleCampusMouseLeave}
                    onCampusSubItemClick={handleCampusSubItemClick}
                />

                <ProgramContentArea activeTab={activeTab} />
            </div>
            <Footer></Footer>
        </main>
        
    );
};

export default Program;