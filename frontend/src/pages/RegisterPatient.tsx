import React, { useState } from 'react';
import { ArrowLeft, UserPlus, ChevronDown } from 'lucide-react';

interface RegisterPatientProps {
    onBack: () => void;
    onSubmit: (data: any) => void;
}

const RegisterPatient: React.FC<RegisterPatientProps> = ({ onBack, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        gender: '',
        procedure: '',
        allergies: '',
        notes: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div style={{ padding: '0 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
                <button
                    onClick={onBack}
                    style={{
                        backgroundColor: 'white',
                        border: '1px solid #E2E8F0',
                        borderRadius: '0.75rem',
                        padding: '0.75rem',
                        cursor: 'pointer',
                        color: '#64748B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>Register Patient</h1>
                    <p style={{ color: '#64748B', fontSize: '1rem', fontWeight: 500 }}>Add new patient to PACU</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '1.5rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', maxWidth: '800px' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Patient Name</label>
                    <input
                        type="text"
                        required
                        placeholder="Full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3' }}
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Age</label>
                        <input
                            type="number"
                            required
                            placeholder="Years"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                            style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Gender</label>
                        <div style={{ position: 'relative' }}>
                            <select
                                required
                                value={formData.gender}
                                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3', appearance: 'none', backgroundColor: 'white' }}
                            >
                                <option value="" disabled>Select</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                            <ChevronDown size={18} style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94A3B8' }} />
                        </div>
                    </div>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Procedure Type</label>
                    <input
                        type="text"
                        required
                        placeholder="e.g., Laparoscopic Cholecystectomy"
                        value={formData.procedure}
                        onChange={(e) => setFormData({ ...formData, procedure: e.target.value })}
                        style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3' }}
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Allergies</label>
                    <input
                        type="text"
                        placeholder="Comma-separated (e.g., Penicillin, Latex)"
                        value={formData.allergies}
                        onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                        style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3' }}
                    />
                    <p style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '0.5rem', fontWeight: 500 }}>Leave empty if no known allergies</p>
                </div>

                <div style={{ marginBottom: '3rem' }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>Additional Notes</label>
                    <textarea
                        placeholder="Any relevant medical history or notes..."
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        style={{ width: '100%', padding: '1rem 1.25rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', outlineColor: '#2B6BF3', fontFamily: 'inherit', resize: 'vertical' }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '1.25rem',
                        backgroundColor: '#2B6BF3',
                        color: 'white',
                        borderRadius: '1rem',
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        cursor: 'pointer',
                        boxShadow: '0 10px 25px rgba(43, 107, 243, 0.3)',
                        transition: 'all 0.2s'
                    }}
                >
                    <UserPlus size={24} />
                    Register Patient
                </button>
            </form>
        </div>
    );
};

export default RegisterPatient;
