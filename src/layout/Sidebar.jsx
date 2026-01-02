import React from 'react';
import { LayoutDashboard, FilePlus, FolderOpen, Settings, Scale } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import './layout.css';

const Sidebar = () => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Tableau de Bord', path: '/' },
        { icon: FilePlus, label: 'Nouveau Constat', path: '/nouveau' },
        { icon: FolderOpen, label: 'Mes Dossiers', path: '/dossiers' },
        { icon: Settings, label: 'Paramètres', path: '/parametres' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="brand">
                    <Scale size={24} className="text-accent" />
                    <span>JustiBoard</span>
                </div>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="flex items-center gap-4">
                    <div style={{
                        width: 40, height: 40, borderRadius: '50%', backgroundColor: '#e2e8f0',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
                    }}>
                        MC
                    </div>
                    <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Me. Chevalier</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Commissaire</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
