import React from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';

interface VitalsSuccessProps {
    patientName: string;
    onViewPatient: () => void;
    onRecordNew: () => void;
}

const VitalsSuccess: React.FC<VitalsSuccessProps> = ({
    patientName,
    onViewPatient,
    onRecordNew
}) => {
    return (
        <div style={{ padding: '0 2rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', textAlign: 'left' }}>
                    <button
                        onClick={onViewPatient}
                        style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                    >
                        <ArrowLeft size={20} color="#64748B" />
                    </button>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Vitals Recorded</h1>
                </div>

                <div style={{ backgroundColor: 'white', padding: '4rem 3rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 30px rgba(0,0,0,0.03)' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#D1FAE5', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem' }}>
                        <CheckCircle2 size={48} />
                    </div>

                    <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.5rem' }}>Vitals Saved</h2>
                    <p style={{ color: '#64748B', fontSize: '1.1rem', fontWeight: 500, marginBottom: '3.5rem', lineHeight: 1.6 }}>
                        Vital signs for <span style={{ fontWeight: 800, color: '#0F172A' }}>{patientName}</span> have been recorded successfully.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        <button
                            onClick={onViewPatient}
                            style={{ width: '100%', padding: '1.25rem', backgroundColor: '#2B6BF3', color: 'white', borderRadius: '1rem', border: 'none', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', boxShadow: '0 8px 20px rgba(43, 107, 243, 0.2)' }}
                        >
                            View Patient
                        </button>
                        <button
                            onClick={onRecordNew}
                            style={{ width: '100%', padding: '1.25rem', backgroundColor: '#F8FAFC', color: '#0F172A', borderRadius: '1rem', border: '1.5px solid #E2E8F0', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}
                        >
                            Record New Vitals
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VitalsSuccess;
