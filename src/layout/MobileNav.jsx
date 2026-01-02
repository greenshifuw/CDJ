import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FilePlus, FolderOpen, Settings } from 'lucide-react';
import './layout.css';

const MobileNav = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Tableau', path: '/' },
        { icon: FilePlus, label: 'Nouveau', path: '/nouveau' },
        { icon: FolderOpen, label: 'Dossiers', path: '/dossiers' },
        { icon: Settings, label: 'Profil', path: '/parametres' },
    ];

    return (
        <nav className="mobile-nav">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
                >
                    <item.icon size={24} strokeWidth={1.5} />
                    <span style={{ marginTop: 4 }}>{item.label}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default MobileNav;
