import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, Search, Filter, ChevronRight, Loader2, UserPlus, ArrowLeft } from 'lucide-react';

interface Patient {
    id: string;
    name: string;
    dateOfBirth: string;
    gender: string;
    mrn: string; // Medical Record Number
    lastVisit: string;
    status: 'ACTIVE' | 'DISCHARGED' | 'PENDING';
}

// Add mock data for patients if not in api.ts
const MOCK_PATIENTS: Patient[] = [
    { id: 'p1', name: 'James Wilson', dateOfBirth: '1975-05-12', gender: 'Male', mrn: 'MRN-88293', lastVisit: '2024-03-08', status: 'ACTIVE' },
    { id: 'p2', name: 'Maria Garcia', dateOfBirth: '1982-11-24', gender: 'Female', mrn: 'MRN-77102', lastVisit: '2024-03-09', status: 'ACTIVE' },
    { id: 'p3', name: 'Robert Chen', dateOfBirth: '1960-02-02', gender: 'Male', mrn: 'MRN-11029', lastVisit: '2024-03-09', status: 'ACTIVE' },
    { id: 'p4', name: 'Emma Thompson', dateOfBirth: '1995-08-30', gender: 'Female', mrn: 'MRN-55610', lastVisit: '2024-03-07', status: 'ACTIVE' },
    { id: 'p5', name: 'William Davis', dateOfBirth: '1955-12-15', gender: 'Male', mrn: 'MRN-22941', lastVisit: '2024-03-01', status: 'DISCHARGED' },
    { id: 'p6', name: 'Sophia Martinez', dateOfBirth: '1988-04-04', gender: 'Female', mrn: 'MRN-90932', lastVisit: '2024-03-05', status: 'DISCHARGED' },
];

const PatientList = ({ onBack }: { onBack?: () => void }) => {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    useEffect(() => {
        // Simulate API call
        const fetchPatients = async () => {
            setLoading(true);
            await new Promise(r => setTimeout(r, 600));
            setPatients(MOCK_PATIENTS);
            setLoading(false);
        };
        fetchPatients();
    }, []);

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.mrn.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return (
        <div className="flex-center" style={{ height: '400px' }}>
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div style={{ padding: '3rem 4rem', backgroundColor: '#F2F2F7', minHeight: '100vh' }}>
            <header style={{ marginBottom: '3.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    {onBack && (
                        <button
                            onClick={onBack}
                            style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '1.25rem',
                                backgroundColor: 'white',
                                border: '1px solid #E5E5EA',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: 'var(--shadow-premium)'
                            }}
                            className="btn-hover"
                        >
                            <ArrowLeft size={24} color="#1C1C1E" />
                        </button>
                    )}
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>Patient Registry</h1>
                        <p style={{ color: '#8E8E93', fontSize: '1.1rem', fontWeight: 600 }}>Manage clinical records and admission history</p>
                    </div>
                </div>
                <button style={{
                    backgroundColor: '#007AFF',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1.15rem 1.75rem',
                    borderRadius: '1.25rem',
                    fontWeight: 800,
                    boxShadow: '0 8px 24px rgba(0, 122, 255, 0.25)',
                    border: 'none',
                    fontSize: '1rem'
                }} className="btn-hover">
                    <UserPlus size={20} /> Register New Patient
                </button>
            </header>

            <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search size={22} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#AEAEB2' }} />
                    <input
                        type="text"
                        placeholder="Search by full name or MRN identifier..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '1.25rem 1.25rem 1.25rem 3.5rem',
                            border: '1.5px solid transparent',
                            borderRadius: '1.5rem',
                            backgroundColor: 'white',
                            fontSize: '1.05rem',
                            fontWeight: 600,
                            boxShadow: 'var(--shadow-premium)',
                            color: '#1C1C1E',
                            outline: 'none'
                        }}
                    />
                </div>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0 2rem',
                    border: '1px solid #E5E5EA',
                    borderRadius: '1.5rem',
                    backgroundColor: 'white',
                    color: '#1C1C1E',
                    fontWeight: 800,
                    boxShadow: 'var(--shadow-premium)'
                }} className="btn-hover">
                    <Filter size={20} /> Filters
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredPatients.map(patient => {
                    const initials = patient.name.split(' ').map(n => n[0]).join('').toUpperCase();
                    return (
                        <div key={patient.id} style={{
                            backgroundColor: 'white',
                            borderRadius: '1.75rem',
                            padding: '1.5rem 2rem',
                            border: '1px solid #E5E5EA',
                            boxShadow: 'var(--shadow-premium)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }} className="btn-hover">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '50%',
                                    backgroundColor: '#F2F2F7',
                                    color: '#007AFF',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 800,
                                    fontSize: '1.1rem',
                                    border: '2px solid white',
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
                                }}>
                                    {initials}
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 900, fontSize: '1.2rem', color: '#1C1C1E', marginBottom: '0.25rem' }}>{patient.name}</h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#8E8E93', fontSize: '0.9rem', fontWeight: 600 }}>
                                        <code style={{ fontSize: '0.8rem', color: '#007AFF', backgroundColor: '#E5F1FF', padding: '2px 8px', borderRadius: '6px' }}>{patient.mrn}</code>
                                        <span>{patient.gender} • {patient.dateOfBirth}</span>
                                        <span>Last Visit: {patient.lastVisit}</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                <span style={{
                                    padding: '8px 16px',
                                    borderRadius: '2rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    backgroundColor: patient.status === 'ACTIVE' ? '#D4F7E7' : '#F2F2F7',
                                    color: patient.status === 'ACTIVE' ? '#0D9488' : '#8E8E93',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px'
                                }}>
                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }}></span>
                                    {patient.status}
                                </span>
                                <button style={{
                                    color: '#007AFF',
                                    fontWeight: 800,
                                    fontSize: '0.95rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.5rem',
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}>
                                    View Profile <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>
                    );
                })}

                {filteredPatients.length === 0 && (
                    <div style={{
                        padding: '6rem',
                        textAlign: 'center',
                        backgroundColor: 'white',
                        borderRadius: '2.5rem',
                        border: '1px solid #E5E5EA',
                        boxShadow: 'var(--shadow-premium)',
                        color: '#AEAEB2'
                    }}>
                        <Users size={64} style={{ margin: '0 auto 1.5rem', opacity: 0.2 }} />
                        <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>No patient records found matching your search.</p>
                        <p style={{ fontSize: '1rem', marginTop: '0.5rem' }}>Try searching by MRN or last name.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PatientList;
