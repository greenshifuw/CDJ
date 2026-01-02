import React, { useEffect, useState } from 'react';
import { Plus, FileText, Clock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getConstats, getSettings } from '../utils/storage';

const StatCard = ({ label, value, icon: Icon, color }) => (
    <div className="card flex items-center gap-4">
        <div style={{
            width: 48, height: 48, borderRadius: '12px',
            backgroundColor: `var(--color-${color}-light)`,
            color: `var(--color-${color})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: color === 'accent' ? '#fdf8e8' : '#eff6ff'
        }}>
            <Icon size={24} color={color === 'accent' ? '#d4af37' : '#0f172a'} />
        </div>
        <div>
            <div className="text-muted" style={{ fontSize: '0.9rem' }}>{label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{value}</div>
        </div>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState({ total: 0, recent: [] });
    const [userTitle, setUserTitle] = useState('Maître');

    useEffect(() => {
        const constats = getConstats();
        const settings = getSettings();
        setStats({
            total: constats.length,
            recent: constats.slice(0, 5)
        });
        if (settings.name) setUserTitle(settings.name);
    }, []);

    return (
        <div>
            <div className="header">
                <div>
                    <h1>Tableau de Bord</h1>
                    <p className="text-muted">Bienvenue, {userTitle}. Voici vos activités récentes.</p>
                </div>
                <Link to="/nouveau" className="btn btn-accent">
                    <Plus size={20} />
                    Nouveau Constat
                </Link>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCard label="Total Dossiers" value={stats.total} icon={FileText} color="primary" />
                <StatCard label="Ce mois-ci" value={stats.total} icon={Clock} color="accent" />
            </div>

            <div className="card">
                <div className="flex justify-between items-center mb-4">
                    <h3>Dossiers Récents</h3>
                    <button className="btn" style={{ border: '1px solid var(--color-border)' }}>
                        <Search size={18} /> Rechercher
                    </button>
                </div>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--color-border)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Réf.</th>
                            <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Client</th>
                            <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Objet</th>
                            <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Date</th>
                            <th style={{ padding: '1rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(stats.recent.length > 0 ? stats.recent : []).map(c => (
                            <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                <td style={{ padding: '1rem', fontWeight: 500 }}>#{c.id.substring(0, 8)}</td>
                                <td style={{ padding: '1rem' }}>{c.client}</td>
                                <td style={{ padding: '1rem' }}>{c.title}</td>
                                <td style={{ padding: '1rem' }}>{new Date(c.date).toLocaleDateString()}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 500,
                                        backgroundColor: c.status === 'Validé' ? '#dcfce7' : '#dbeafe',
                                        color: c.status === 'Validé' ? '#166534' : '#1e40af'
                                    }}>
                                        {c.status || 'Brouillon'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                        {stats.recent.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                                    Aucun dossier récent.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
