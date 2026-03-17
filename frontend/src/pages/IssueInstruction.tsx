import React, { useState } from 'react';
import {
    ArrowLeft,
    User,
    Pill,
    Eye,
    Thermometer,
    Droplets,
    MoreHorizontal,
    Send
} from 'lucide-react';

interface IssueInstructionProps {
    patient: any;
    onBack: () => void;
    onSubmit: (instruction: any) => void;
}

const IssueInstruction: React.FC<IssueInstructionProps> = ({ patient, onBack, onSubmit }) => {
    const [category, setCategory] = useState('Observation');
    const [priority, setPriority] = useState('Normal');
    const [details, setDetails] = useState('');

    const categories = [
        { id: 'Medication', icon: <Pill size={20} />, label: 'Medication' },
        { id: 'Observation', icon: <Eye size={20} />, label: 'Observation' },
        { id: 'Pain Management', icon: <Thermometer size={20} />, label: 'Pain Management' },
        { id: 'Oxygen/IV', icon: <Droplets size={20} />, label: 'Oxygen/IV' },
        { id: 'Other', icon: <MoreHorizontal size={20} />, label: 'Other' },
    ];

    const handleSubmit = () => {
        onSubmit({ category, priority, details, timestamp: new Date().toISOString() });
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <button
                    onClick={onBack}
                    style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                >
                    <ArrowLeft size={20} color="#64748B" />
                </button>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>New Instruction</h1>
                    <p style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>{patient?.name || 'Maria Santos'}</p>
                </div>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 20px rgba(0,0,0,0.02)', padding: '2rem' }}>
                {/* Patient Summary Card */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.25rem', backgroundColor: '#F8FAFC', borderRadius: '1.25rem', marginBottom: '2rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#DBEAFE', color: '#2B6BF3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={24} />
                    </div>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <h3 style={{ fontWeight: 800, color: '#0F172A', fontSize: '1rem' }}>{patient?.name || 'Maria Santos'}</h3>
                            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#94A3B8' }}>{patient?.id || 'PAT-1001'}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 600 }}>{patient?.diagnosis || 'Laparoscopic Cholecystectomy'}</p>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                        <span style={{ backgroundColor: '#FEF3C7', color: '#D97706', fontSize: '0.65rem', fontWeight: 800, padding: '4px 10px', borderRadius: '2rem' }}>Monitoring</span>
                    </div>
                </div>

                {/* Instruction Category */}
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>Instruction Category</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            style={{
                                padding: '1.25rem',
                                borderRadius: '1.25rem',
                                border: category === cat.id ? '2px solid #2B6BF3' : '1px solid #F1F5F9',
                                backgroundColor: category === cat.id ? '#EFF6FF' : 'white',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.75rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            <div style={{ color: category === cat.id ? '#2B6BF3' : '#94A3B8' }}>{cat.icon}</div>
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: category === cat.id ? '#2B6BF3' : '#64748B' }}>{cat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Priority Level */}
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>Priority Level</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
                    {['Normal', 'Urgent', 'Critical'].map((p) => (
                        <button
                            key={p}
                            onClick={() => setPriority(p)}
                            style={{
                                padding: '0.85rem',
                                borderRadius: '1rem',
                                border: '1px solid #F1F5F9',
                                backgroundColor: priority === p
                                    ? (p === 'Critical' ? '#FEF2F2' : (p === 'Urgent' ? '#FFFBEB' : '#F0F9FF'))
                                    : 'white',
                                color: priority === p
                                    ? (p === 'Critical' ? '#EF4444' : (p === 'Urgent' ? '#D97706' : '#2B6BF3'))
                                    : '#94A3B8',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                {/* Instruction Details */}
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.25rem' }}>Instruction Details</h3>
                <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Provide specific details about dosage, timing, or parameters..."
                    style={{
                        width: '100%',
                        height: '120px',
                        padding: '1.25rem',
                        borderRadius: '1.25rem',
                        border: '1px solid #F1F5F9',
                        backgroundColor: '#F8FAFC',
                        fontSize: '0.95rem',
                        fontWeight: 500,
                        color: '#0F172A',
                        marginBottom: '1rem',
                        resize: 'none',
                        outline: 'none'
                    }}
                />
                <p style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600, marginBottom: '2.5rem' }}>
                    Be specific about dosage, timing, monitoring parameters, and any precautions.
                </p>

                <button
                    onClick={handleSubmit}
                    disabled={!details}
                    style={{
                        width: '100%',
                        backgroundColor: '#2B6BF3',
                        color: 'white',
                        padding: '1.25rem',
                        borderRadius: '1.25rem',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        fontWeight: 800,
                        fontSize: '1rem',
                        cursor: details ? 'pointer' : 'not-allowed',
                        opacity: details ? 1 : 0.6,
                        boxShadow: details ? '0 4px 12px rgba(43, 107, 243, 0.3)' : 'none'
                    }}
                >
                    <Send size={20} /> Issue Instruction
                </button>
            </div>
        </div>
    );
};

export default IssueInstruction;
