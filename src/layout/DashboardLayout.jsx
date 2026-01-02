import React from 'react';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import './layout.css';

const DashboardLayout = ({ children }) => {
    return (
        <div className="app-layout">
            <Sidebar />
            <MobileNav />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
