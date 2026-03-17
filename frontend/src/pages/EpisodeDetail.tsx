import { Activity, Heart, Wind, Thermometer, Clock, ArrowLeft, ChevronRight, AlertCircle } from 'lucide-react';

interface EpisodeDetailProps {
    onBack: () => void;
    patientId?: string;
}

const EpisodeDetail = ({ onBack, patientId = 'ep-3' }: EpisodeDetailProps) => {
    // Mock data for Robert Chen (Critical Case)
    const patient = {
        name: 'Robert Chen',
        age: 64,
        gender: 'Male',
        bedNumber: 'C-301',
        mrn: 'MRN-11029',
        admissionTime: '2024-03-09 08:30 AM',
        diagnosis: 'Post-op Cardiac Bypass recovery',
        vitals: {
            hr: 115,
            spo2: 89,
            bp: '150/95',
            temp: 37.8,
            rr: 22
        }
    };

    return (
        <div style={{ padding: '2.5rem', height: '100%', overflowY: 'auto' }}>
            <button
                onClick={onBack}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '2rem', fontWeight: 600 }}
            >
                <ArrowLeft size={18} /> Back to Dashboard
            </button>

            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                        <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>{patient.name}</h1>
                        <span style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <AlertCircle size={14} /> CRITICAL STATUS
                        </span>
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', gap: '1.5rem' }}>
                        <span>Age: <strong>{patient.age}</strong></span>
                        <span>Gender: <strong>{patient.gender}</strong></span>
                        <span>MRN: <strong>{patient.mrn}</strong></span>
                        <span>Bed: <strong style={{ color: 'var(--primary)' }}>{patient.bedNumber}</strong></span>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Admission Time</p>
                    <p style={{ fontWeight: 600 }}>{patient.admissionTime}</p>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
                {/* Vitals Overview */}
                <section>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                        <BigVitalCard icon={<Heart color="#EF4444" />} label="Heart Rate" value={patient.vitals.hr} unit="BPM" status="HIGH" color="#EF4444" />
                        <BigVitalCard icon={<Wind color="#3B82F6" />} label="Oxygen Saturation" value={patient.vitals.spo2} unit="%" status="LOW" color="#EF4444" />
                        <BigVitalCard icon={<Activity color="#F59E0B" />} label="Blood Pressure" value={patient.vitals.bp} unit="mmHg" status="HIGH" color="#F59E0B" />
                        <BigVitalCard icon={<Thermometer color="#10B981" />} label="Temperature" value={patient.vitals.temp} unit="°C" status="NORMAL" color="#10B981" />
                    </div>

                    <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', padding: '2rem', border: '1px solid #E5E7EB', boxShadow: 'var(--shadow-sm)' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Clock size={18} /> Vital Trends (Last 2 Hours)
                        </h3>
                        <div style={{ height: '300px', backgroundColor: '#F9FAFB', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', border: '1px dashed #D1D5DB' }}>
                            [ High Fidelity Graph Placeholder ]
                        </div>
                    </div>
                </section>

                {/* Clinical Info Sidebar */}
                <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid #E5E7EB' }}>
                        <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>Primary Diagnosis</h4>
                        <p style={{ fontSize: '0.9rem', color: '#4B5563', lineHeight: 1.6 }}>{patient.diagnosis}</p>
                    </div>

                    <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid #E5E7EB' }}>
                        <h4 style={{ fontWeight: 700, marginBottom: '1rem', fontSize: '0.95rem' }}>Clinical Notes</h4>
                        <div style={{ fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <NoteItem author="Dr. Sarah" time="15m ago" text="Increased O2 flow to 4L. Monitoring SpO2 closely." />
                            <NoteItem author="Nurse John" time="45m ago" text="Patient reporting slight chest discomfort." />
                        </div>
                        <button style={{ width: '100%', marginTop: '1.5rem', padding: '0.6rem', border: '1px dashed var(--primary)', borderRadius: 'var(--radius-sm)', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem' }}>+ Add Note</button>
                    </div>
                </aside>
            </div>
        </div>
    );
};

const BigVitalCard = ({ icon, label, value, unit, status, color }: any) => (
    <div style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', padding: '1.5rem', border: '1px solid #E5E7EB', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
        <div style={{ padding: '12px', borderRadius: '1rem', backgroundColor: '#F9FAFB' }}>{icon}</div>
        <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{label}</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: status === 'NORMAL' ? 'var(--text-main)' : color }}>{value}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{unit}</span>
            </div>
        </div>
        <div style={{ fontSize: '0.65rem', fontWeight: 800, color, backgroundColor: `${color}15`, padding: '2px 6px', borderRadius: '4px' }}>
            {status}
        </div>
    </div>
);

const NoteItem = ({ author, time, text }: any) => (
    <div style={{ padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
            <span style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.8rem' }}>{author}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{time}</span>
        </div>
        <p style={{ color: '#4B5563', fontSize: '0.8rem' }}>{text}</p>
    </div>
);

export default EpisodeDetail;
