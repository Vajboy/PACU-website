import React, { useState } from 'react';
import {
    Search,
    ChevronRight,
    User,
    ArrowLeft
} from 'lucide-react';

interface Patient {
    id: string;
    name: string;
    age: number;
    procedure: string;
    status: 'Monitoring' | 'Stable' | 'Critical';
    statusColor: string;
    textColor: string;
}

const MOCK_PATIENTS: Patient[] = [
    {
        id: 'PAT-1001',
        name: 'Maria Santos',
        age: 45,
        procedure: 'Laparoscopic Cholecystectomy',
        status: 'Monitoring',
        statusColor: '#FEF3C7',
        textColor: '#D97706'
    },
    {
        id: 'PAT-1002',
        name: 'James Wilson',
        age: 62,
        procedure: 'Total Knee Replacement',
        status: 'Stable',
        statusColor: '#D1FAE5',
        textColor: '#059669'
    },
    {
        id: 'PAT-1003',
        name: 'Emily Chen',
        age: 34,
        procedure: 'Appendectomy',
        status: 'Critical',
        statusColor: '#FEE2E2',
        textColor: '#DC2626'
    },
    {
        id: 'PAT-1004',
        name: 'Robert Johnson',
        age: 58,
        procedure: 'Cardiac Catheterization',
        status: 'Monitoring',
        statusColor: '#FEF3C7',
        textColor: '#D97706'
    }
];

const FindPatient = ({ onBack }: { onBack: () => void }) => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem'
        }}>
            {/* Header with Back Button */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <button
                        onClick={onBack}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '1rem',
                            backgroundColor: 'white',
                            border: '1px solid #E2E8F0',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
                        }}
                    >
                        <ArrowLeft size={24} color="#64748B" />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0F172A', marginBottom: '0.25rem' }}>Find Patient</h1>
                        <p style={{ color: '#64748B', fontSize: '1rem', fontWeight: 600 }}>Search the hospital registry</p>
                    </div>
                </div>
            </header>

            {/* Search Section */}
            <section style={{
                backgroundColor: 'white',
                padding: '2.5rem',
                borderRadius: '2rem',
                boxShadow: '0 4px 25px rgba(0,0,0,0.02)',
                border: '1px solid #F1F5F9'
            }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                        <input
                            type="text"
                            placeholder="Enter Patient ID (e.g., PAT-1001) or Name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '1.25rem 1.25rem 1.25rem 3.5rem',
                                borderRadius: '1rem',
                                border: '1px solid #E2E8F0',
                                backgroundColor: '#F8FAFC',
                                fontSize: '1rem',
                                color: '#1E293B',
                                fontWeight: 500,
                                outline: 'none',
                                transition: 'all 0.2s'
                            }}
                        />
                    </div>
                    <button style={{
                        backgroundColor: '#2762F1',
                        color: 'white',
                        padding: '0 3rem',
                        borderRadius: '1rem',
                        border: 'none',
                        fontWeight: 800,
                        fontSize: '1rem',
                        cursor: 'pointer',
                        boxShadow: '0 10px 20px rgba(39, 98, 241, 0.2)'
                    }}>
                        Search
                    </button>
                </div>

                <div>
                    <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
                        Registry Results ( {MOCK_PATIENTS.length} )
                    </h2>

                    {/* Patient Table-like List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {MOCK_PATIENTS.map((patient) => (
                            <div
                                key={patient.id}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    padding: '1.5rem',
                                    borderRadius: '1.25rem',
                                    backgroundColor: '#F8FAFC',
                                    border: '1px solid transparent',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    justifyContent: 'space-between'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flex: 2 }}>
                                    <div style={{
                                        width: '56px',
                                        height: '56px',
                                        borderRadius: '1rem',
                                        backgroundColor: '#DBEAFE',
                                        color: '#2B6BF3',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <User size={28} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.25rem' }}>{patient.name}</h3>
                                        <p style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>{patient.id}  •  {patient.age} years old</p>
                                    </div>
                                </div>

                                <div style={{ flex: 1.5 }}>
                                    <p style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Procedure</p>
                                    <p style={{ fontSize: '1rem', color: '#1E293B', fontWeight: 700 }}>{patient.procedure}</p>
                                </div>

                                <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '2rem' }}>
                                    <span style={{
                                        backgroundColor: patient.statusColor,
                                        color: patient.textColor,
                                        fontSize: '0.75rem',
                                        fontWeight: 800,
                                        padding: '6px 16px',
                                        borderRadius: '2rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        minWidth: '110px',
                                        justifyContent: 'center'
                                    }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: patient.textColor }}></span>
                                        {patient.status}
                                    </span>
                                    <ChevronRight size={24} color="#CBD5E1" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default FindPatient;
