import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Upload, FileText, MapPin, User, Camera, Download } from 'lucide-react';
import { generatePDF } from '../utils/pdfGenerator';

import { saveConstat } from '../utils/storage';

const steps = [
    { id: 1, label: 'Informations' },
    { id: 2, label: 'Observations' },
    { id: 3, label: 'Pièces Jointes' },
    { id: 4, label: 'Finalisation' }
];

const NewConstat = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        client: '',
        address: '',
        date: new Date().toISOString().split('T')[0],
        title: '',
        observations: '',
        files: []
    });

    const handleNext = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const handlePrev = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileUpload = (e) => {
        // Mock upload
        if (e.target.files) {
            const newFiles = Array.from(e.target.files).map(file => ({
                name: file.name,
                size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
                type: file.type
            }));
            setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
        }
    };

    const handleDownload = () => {
        generatePDF(formData);
    };

    const handleSave = () => {
        saveConstat(formData);
        alert('Dossier sauvegardé avec succès !');
    };

    return (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div className="header">
                <h1>Nouveau Constat</h1>
            </div>

            {/* Stepper */}
            <div className="card mb-8" style={{ padding: '1rem 0', marginBottom: '2rem' }}>
                <div className="stepper-container" style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '0 2rem', minWidth: '300px' }}>
                    {/* Progress Bar Background */}
                    <div style={{
                        position: 'absolute', top: '50%', left: '2rem', right: '2rem', height: 2,
                        background: 'var(--color-border)', zIndex: 0, transform: 'translateY(-50%)'
                    }} />

                    {/* Progress Bar Active */}
                    <div style={{
                        position: 'absolute', top: '50%', left: '2rem',
                        width: `${((currentStep - 1) / (steps.length - 1)) * (100 - (4 / 100))}%`, /* rough calc fix for padding */
                        height: 2, background: 'var(--color-accent)', zIndex: 0, transform: 'translateY(-50%)',
                        transition: 'width 0.3s ease'
                    }} />

                    {steps.map((step) => (
                        <div key={step.id} style={{ position: 'relative', zIndex: 1, textAlign: 'center', minWidth: '80px' }}>
                            <div style={{
                                width: 32, height: 32, borderRadius: '50%',
                                background: currentStep >= step.id ? 'var(--color-accent)' : 'var(--color-surface)',
                                border: currentStep >= step.id ? 'none' : '2px solid var(--color-border)',
                                color: currentStep >= step.id ? 'white' : 'var(--color-text-muted)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 0.5rem', fontWeight: 600,
                                boxShadow: currentStep >= step.id ? 'var(--shadow-gold)' : 'none',
                                transition: 'all 0.3s'
                            }}>
                                {step.id}
                            </div>
                            <div style={{ fontSize: '0.8rem', fontWeight: 500, color: currentStep >= step.id ? 'var(--color-text)' : 'var(--color-text-muted)' }}>
                                {step.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="card" style={{ minHeight: 400 }}>
                {currentStep === 1 && (
                    <div className="animate-fade-in">
                        <h2 className="mb-4">Informations Générales</h2>
                        <div className="flex flex-col gap-4">
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Objet du Constat</label>
                                <div style={{ position: 'relative' }}>
                                    <FileText size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                                    <input
                                        type="text" name="title" value={formData.title} onChange={handleChange}
                                        placeholder="Ex: Dégât des eaux, Affichage de permis..."
                                        style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                    />
                                </div>
                            </div>

                            {/* Client Section */}
                            <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                                <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Requérant</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Nom / Raison Sociale</label>
                                        <div style={{ position: 'relative' }}>
                                            <User size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                                            <input
                                                type="text" name="client" value={formData.client} onChange={handleChange}
                                                placeholder="M. Dupont ou Société X..."
                                                style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Adresse du Requérant (Obligatoire)</label>
                                        <input
                                            type="text" name="clientAddress" value={formData.clientAddress || ''} onChange={handleChange}
                                            placeholder="123 Rue de la Loi, 75000 Paris"
                                            style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Intervention Details */}
                            <div style={{ padding: '1rem', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                                <h4 style={{ margin: '0 0 1rem 0', fontSize: '0.9rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Intervention</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="form-group">
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Date</label>
                                        <input
                                            type="date" name="date" value={formData.date} onChange={handleChange}
                                            style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <div className="form-group" style={{ flex: 1 }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Heure Début</label>
                                            <input
                                                type="time" name="startTime" value={formData.startTime || ''} onChange={handleChange}
                                                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                            />
                                        </div>
                                        <div className="form-group" style={{ flex: 1 }}>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Heure Fin</label>
                                            <input
                                                type="time" name="endTime" value={formData.endTime || ''} onChange={handleChange}
                                                style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Lieu de l'intervention</label>
                                    <div style={{ position: 'relative' }}>
                                        <MapPin size={18} style={{ position: 'absolute', left: 12, top: 14, color: 'var(--color-text-muted)' }} />
                                        <input
                                            type="text" name="address" value={formData.address} onChange={handleChange}
                                            placeholder="Adresse complète"
                                            style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Moyens techniques utilisés</label>
                                    <input
                                        type="text" name="techMeans" value={formData.techMeans || ''} onChange={handleChange}
                                        placeholder="Ex: Appareil photo Canon EOS 5D, Tablette iPad Pro..."
                                        style={{ width: '100%', padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', fontSize: '1rem', boxSizing: 'border-box' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="animate-fade-in">
                        <h2 className="mb-4">Observations Factuelles</h2>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Description détaillée</label>
                            <textarea
                                name="observations" value={formData.observations} onChange={handleChange}
                                rows={12}
                                placeholder="Je constate que..."
                                style={{
                                    width: '100%', padding: '1rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
                                    fontSize: '1rem', lineHeight: '1.6', fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box'
                                }}
                            />
                            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                                {['Je constate que', 'Il est à noter', 'En présence de'].map(phrase => (
                                    <button
                                        key={phrase}
                                        onClick={() => setFormData(prev => ({ ...prev, observations: prev.observations + phrase + ' ' }))}
                                        style={{ padding: '0.25rem 0.75rem', background: '#e2e8f0', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 500 }}
                                    >
                                        + {phrase}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="animate-fade-in">
                        <h2 className="mb-4">Pièces Jointes</h2>

                        <div
                            style={{
                                border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '3rem',
                                textAlign: 'center', cursor: 'pointer', transition: 'border 0.2s', backgroundColor: '#f8fafc'
                            }}
                            onDragOver={e => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--color-accent)'; }}
                            onDragLeave={e => { e.preventDefault(); e.currentTarget.style.borderColor = 'var(--color-border)'; }}
                        >
                            <Camera size={48} className="text-muted" style={{ marginBottom: '1rem' }} />
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Glissez-déposez vos photos ici</h3>
                            <p className="text-muted mb-4">ou cliquez pour parcourir</p>
                            <input type="file" multiple onChange={handleFileUpload} style={{ display: 'none' }} id="file-upload" />
                            <label htmlFor="file-upload" className="btn btn-primary">Sélectionner des fichiers</label>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                            <h4 className="mb-2">Fichiers ajoutés ({formData.files.length})</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                                {formData.files.map((file, idx) => (
                                    <div key={idx} className="card" style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                                        <div style={{ width: 40, height: 40, background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                                            <FileText size={20} className="text-primary" />
                                        </div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>{file.name}</div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>{file.size}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 4 && (
                    <div className="animate-fade-in">
                        <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                            <div style={{
                                width: 80, height: 80, margin: '0 auto 1.5rem', borderRadius: '50%', background: '#dcfce7', color: '#166534',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <FileText size={40} />
                            </div>
                            <h2 className="mb-2">Votre Constat est prêt</h2>
                            <p className="text-muted mb-8" style={{ maxWidth: 400, margin: '0 auto 2rem' }}>
                                Toutes les informations ont été enregistrées. Vous pouvez maintenant générer le document final.
                            </p>

                            <div className="card" style={{ textAlign: 'left', maxWidth: 500, margin: '0 auto 2rem', background: '#fffcf0', border: '1px solid #fed7aa' }}>
                                <h4 style={{ marginBottom: '1rem', color: '#9a3412' }}>Résumé</h4>
                                <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.9rem' }}>
                                    <div><strong>Objet:</strong> {formData.title || '-'}</div>
                                    <div><strong>Client:</strong> {formData.client || '-'}</div>
                                    <div><strong>Lieu:</strong> {formData.address || '-'}</div>
                                    <div><strong>Pièces:</strong> {formData.files.length} fichiers</div>
                                </div>
                            </div>

                            <button
                                className="btn btn-accent"
                                style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
                                onClick={handleDownload}
                            >
                                <Download size={20} /> Générer le Rapport PDF
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Actions */}
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between' }}>
                <button
                    onClick={handlePrev}
                    className="btn"
                    disabled={currentStep === 1}
                    style={{ opacity: currentStep === 1 ? 0.5 : 1, background: 'white', border: '1px solid var(--color-border)' }}
                >
                    <ArrowLeft size={18} /> Précédent
                </button>

                {currentStep < 4 ? (
                    <button onClick={handleNext} className="btn btn-primary">
                        Suivant <ArrowRight size={18} />
                    </button>
                ) : (
                    <button className="btn btn-primary" onClick={handleSave}>
                        Enregistrer dans mes dossiers
                    </button>
                )}
            </div>
        </div>
    );
};

export default NewConstat;
