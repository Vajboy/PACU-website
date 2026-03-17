import React from 'react';
import { CheckCircle2, Copy, ArrowLeft } from 'lucide-react';

interface RegistrationSuccessProps {
    patientData: any;
    onEnterVitals: () => void;
    onViewDetails: () => void;
    onRegisterAnother: () => void;
}

const RegistrationSuccess: React.FC<RegistrationSuccessProps> = ({
    patientData,
    onEnterVitals,
    onViewDetails,
    onRegisterAnother
}) => {
    const patientId = "PAT-" + Math.floor(1000 + Math.random() * 9000);

    return (
        <div style={{ padding: '0 2rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', textAlign: 'left' }}>
                    <button
                        onClick={onRegisterAnother}
                        style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                    >
                        <ArrowLeft size={20} color="#64748B" />
                    </button>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Patient Registered</h1>
                </div>

                <div style={{ backgroundColor: 'white', padding: '3.5rem 3rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 30px rgba(0,0,0,0.03)' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#D1FAE5', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                        <CheckCircle2 size={48} />
                    </div>

                    <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Registration Complete</h2>
                    <p style={{ color: '#64748B', fontSize: '1.1rem', fontWeight: 500, marginBottom: '2.5rem', lineHeight: 1.6 }}>
                        <span style={{ fontWeight: 800, color: '#0F172A' }}>{patientData.name || 'Patient'}</span> has been successfully registered in the PACU system.
                    </p>

                    <div style={{ backgroundColor: '#F8FAFC', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #E2E8F0', marginBottom: '2.5rem', position: 'relative' }}>
                        <p style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 700, marginBottom: '0.5rem' }}>Patient ID</p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                            <span style={{ fontSize: '2.25rem', fontWeight: 900, color: '#2B6BF3', letterSpacing: '0.05em' }}>{patientId}</span>
                            <button style={{ color: '#94A3B8', background: 'none', border: 'none', cursor: 'pointer' }}>
                                <Copy size={24} />
                            </button>
                        </div>
                    </div>

                    <div style={{ textAlign: 'left', marginBottom: '3rem', border: '1px solid #F1F5F9', borderRadius: '1.5rem', padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem', color: '#0F172A' }}>Patient Details</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <DetailRow label="Name" value={patientData.name} />
                            <DetailRow label="Age" value={`${patientData.age} years`} />
                            <DetailRow label="Gender" value={patientData.gender} />
                            <DetailRow label="Procedure" value={patientData.procedure} />
                            <DetailRow label="Allergies" value={patientData.allergies || 'None'} color={patientData.allergies ? '#EF4444' : '#64748B'} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button
                            onClick={onEnterVitals}
                            style={{ width: '100%', padding: '1.25rem', backgroundColor: '#2B6BF3', color: 'white', borderRadius: '1rem', border: 'none', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer', boxShadow: '0 8px 20px rgba(43, 107, 243, 0.2)' }}
                        >
                            Enter Initial Vitals
                        </button>
                        <button
                            onClick={onViewDetails}
                            style={{ width: '100%', padding: '1.25rem', backgroundColor: '#F8FAFC', color: '#0F172A', borderRadius: '1rem', border: '1.5px solid #E2E8F0', fontSize: '1.1rem', fontWeight: 800, cursor: 'pointer' }}
                        >
                            View Patient Details
                        </button>
                        <button
                            onClick={onRegisterAnother}
                            style={{ marginTop: '1rem', background: 'none', border: 'none', color: '#111827', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline' }}
                        >
                            Register Another Patient
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DetailRow = ({ label, value, color = '#111827' }: any) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.95rem', color: '#94A3B8', fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: '0.95rem', color: color, fontWeight: 800, textAlign: 'right', maxWidth: '60%' }}>{value}</span>
    </div>
);

export default RegistrationSuccess;
