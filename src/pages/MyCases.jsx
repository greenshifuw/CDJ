import React, { useState, useEffect } from 'react';
import { Search, FileText, Trash2, Edit, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getConstats, deleteConstat } from '../utils/storage';
import { generatePDF } from '../utils/pdfGenerator';

const MyCases = () => {
    const [constats, setConstats] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const loadConstats = () => {
        setConstats(getConstats());
    };

    useEffect(() => {
        loadConstats();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce constat ?')) {
            deleteConstat(id);
            loadConstats();
        }
    };

    const filteredConstats = constats.filter(c =>
        (c.client?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (c.title?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="header">
                <h1>Mes Dossiers</h1>
                <div style={{ position: 'relative', width: '300px' }}>
                    <Search size={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--color-text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Rechercher un dossier..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.5rem',
                            border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
                            boxSizing: 'border-box'
                        }}
                    />
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                {constats.length === 0 ? (
                    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                        <FileText size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                        <p>Aucun dossier enregistré.</p>
                        <Link to="/nouveau" className="btn btn-primary" style={{ marginTop: '1rem' }}>Créer un constat</Link>
                    </div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg)', textAlign: 'left' }}>
                                    <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>Date</th>
                                    <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>Client</th>
                                    <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>Objet</th>
                                    <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.9rem' }}>Statut</th>
                                    <th style={{ padding: '1rem', fontWeight: 600, fontSize: '0.9rem', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredConstats.map((c) => (
                                    <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                        <td style={{ padding: '1rem' }}>{new Date(c.date).toLocaleDateString()}</td>
                                        <td style={{ padding: '1rem', fontWeight: 500 }}>{c.client || 'Sans nom'}</td>
                                        <td style={{ padding: '1rem', color: 'var(--color-text-muted)' }}>{c.title}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600,
                                                backgroundColor: '#dbeafe', color: '#1e40af'
                                            }}>
                                                {c.status || 'Brouillon'}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <div className="flex justify-between gap-2" style={{ justifyContent: 'flex-end' }}>
                                                <button
                                                    className="btn"
                                                    style={{ padding: '0.4rem', border: '1px solid var(--color-border)' }}
                                                    title="Générer PDF"
                                                    onClick={() => generatePDF(c)}
                                                >
                                                    <Printer size={16} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(c.id)}
                                                    className="btn"
                                                    style={{ padding: '0.4rem', color: '#ef4444', border: '1px solid #fee2e2', backgroundColor: '#fef2f2' }}
                                                    title="Supprimer"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCases;
