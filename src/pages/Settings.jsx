import React, { useState, useEffect } from 'react';
import { Save, User, Building, Phone, Mail, MapPin, Database, Download, Upload } from 'lucide-react';
import { getSettings, saveSettings, getFullBackup, restoreBackup } from '../utils/storage';

const Settings = () => {
    const [formData, setFormData] = useState({
        name: '', title: '', company: '', address: '', phone: '', email: ''
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        setFormData(getSettings());
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setSaved(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        saveSettings(formData);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const handleExport = () => {
        const data = getFullBackup();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup_justiboard_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target.result);
                const success = restoreBackup(json);
                if (success) {
                    alert('Sauvegarde restaurée avec succès ! La page va se recharger.');
                    window.location.reload();
                } else {
                    alert('Erreur lors de la restauration.');
                }
            } catch (err) {
                alert('Fichier invalide.');
            }
        };
        reader.readAsText(file);
    };

    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="header">
                <h1>Paramètres de l'Étude</h1>
            </div>

            <div className="card">
                <form onSubmit={handleSubmit}>
                    <h3 className="mb-4 flex items-center gap-2">
                        <User size={20} className="text-accent" /> Identité du Commissaire
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nom Complet</label>
                            <input
                                type="text" name="name" value={formData.name} onChange={handleChange}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
                            />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Titre</label>
                            <input
                                type="text" name="title" value={formData.title} onChange={handleChange}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
                            />
                        </div>
                    </div>

                    <h3 className="mb-4 flex items-center gap-2">
                        <Building size={20} className="text-accent" /> Coordonnées de l'Étude
                    </h3>
                    <div className="form-group mb-4">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nom de l'Étude / SCP</label>
                        <input
                            type="text" name="company" value={formData.company} onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
                        />
                    </div>

                    <div className="form-group mb-4">
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Adresse Postale</label>
                        <div style={{ position: 'relative' }}>
                            <MapPin size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                            <input
                                type="text" name="address" value={formData.address} onChange={handleChange}
                                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxSizing: 'border-box' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Téléphone</label>
                            <div style={{ position: 'relative' }}>
                                <Phone size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                                <input
                                    type="text" name="phone" value={formData.phone} onChange={handleChange}
                                    style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxSizing: 'border-box' }}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange}
                                    style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxSizing: 'border-box' }}
                                />
                            </div>
                        </div>
                    </div>

                    <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '1rem' }}>
                        {saved && <span style={{ color: 'green', fontWeight: 500 }}>Sauvegardé avec succès !</span>}
                        <button type="submit" className="btn btn-primary">
                            <Save size={18} /> Enregistrer les modifications
                        </button>
                    </div>
                </form>
            </div>

            <div className="card" style={{ marginTop: '2rem', border: '1px solid var(--color-border)' }}>
                <h3 className="mb-4 flex items-center gap-2">
                    <Database size={20} className="text-secondary" /> Gestion des Données (Sauvegarde)
                </h3>
                <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>
                    Vos données sont stockées uniquement sur cet appareil. Pour transférer vos dossiers vers un autre appareil (ex: de l'iPad vers le Mac) ou pour créer une copie de sécurité, utilisez les boutons ci-dessous.
                </p>

                <div className="flex gap-4 flex-wrap">
                    <button
                        type="button"
                        className="btn"
                        style={{ border: '1px solid var(--color-border)', display: 'flex', gap: '0.5rem' }}
                        onClick={handleExport}
                    >
                        <Download size={18} /> Exporter mes données (Backup)
                    </button>

                    <div style={{ position: 'relative' }}>
                        <button
                            type="button"
                            className="btn"
                            style={{ border: '1px solid var(--color-border)', backgroundColor: '#f0f9ff', color: '#0369a1', display: 'flex', gap: '0.5rem' }}
                            onClick={() => document.getElementById('backup-upload').click()}
                        >
                            <Upload size={18} /> Importer une sauvegarde
                        </button>
                        <input
                            type="file"
                            id="backup-upload"
                            style={{ display: 'none' }}
                            accept=".json"
                            onChange={handleImport}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
