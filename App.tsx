import React, { useState } from 'react';
import { useSchoolData } from './hooks/useSchoolData';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { DashboardSection } from './components/DashboardSection';
import { SchoolsSection } from './components/SchoolsSection';
import { LoginPage } from './components/LoginPage';
import type { Page } from './types';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [currentPage, setCurrentPage] = useState<Page>('upload');
    
    const { 
        schools, 
        districts, 
        stats, 
        districtProgress, 
        updateSchoolStatus, 
        resetSchoolStatus 
    } = useSchoolData();

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <DashboardSection stats={stats} districtProgress={districtProgress} />;
            case 'schools':
                return <SchoolsSection schools={schools} districts={districts} onResetSchool={resetSchoolStatus} />;
            case 'upload':
            default:
                return <UploadSection schools={schools} districts={districts} onUploadSuccess={updateSchoolStatus} />;
        }
    };
    
    if (!isAuthenticated) {
        return <LoginPage onLogin={handleLogin} />;
    }

    return (
        <div className="bg-gray-100 min-h-screen font-sans">
            <Header currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} />
            <main className="container mx-auto px-4 pb-8">
                {renderPage()}
            </main>
        </div>
    );
};

export default App;
