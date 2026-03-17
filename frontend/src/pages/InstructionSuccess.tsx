import React from 'react';
import {
    CheckCircle2,
    ClipboardList,
    PlusCircle,
    User,
    ArrowLeft
} from 'lucide-react';

interface InstructionSuccessProps {
    patient: any;
    onViewAll: () => void;
    onIssueAnother: () => void;
    onBackToPatient: () => void;
}

const InstructionSuccess: React.FC<InstructionSuccessProps> = ({
    patient,
    onViewAll,
    onIssueAnother,
    onBackToPatient
}) => {
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem 1rem', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
                <button
                    onClick={onBackToPatient}
                    style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                >
                    <ArrowLeft size={20} color="#64748B" />
                </button>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>Instruction Sent</h1>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '2.5rem', border: '1px solid #F1F5F9', boxShadow: '0 10px 40px rgba(0,0,0,0.03)', padding: '4rem 2rem' }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#ECFDF5',
                    color: '#10B981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 2.5rem auto'
                }}>
                    <CheckCircle2 size={48} />
                </div>

                <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0F172A', marginBottom: '1rem' }}>Instruction Issued</h2>
                <p style={{ color: '#64748B', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '3.5rem', fontWeight: 500 }}>
                    Your care instruction for <span style={{ fontWeight: 800, color: '#0F172A' }}>{patient?.name || 'Maria Santos'}</span> has been sent to the nursing team.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button
                        onClick={onViewAll}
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
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(43, 107, 243, 0.3)'
                        }}
                    >
                        <ClipboardList size={20} /> View All Instructions
                    </button>

                    <button
                        onClick={onIssueAnother}
                        style={{
                            width: '100%',
                            backgroundColor: '#F8FAFC',
                            color: '#0F172A',
                            padding: '1.25rem',
                            borderRadius: '1.25rem',
                            border: '1px solid #E2E8F0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.75rem',
                            fontWeight: 800,
                            fontSize: '1rem',
                            cursor: 'pointer'
                        }}
                    >
                        <PlusCircle size={20} /> Issue Another Instruction
                    </button>

                    <button
                        onClick={onBackToPatient}
                        style={{
                            marginTop: '1.5rem',
                            backgroundColor: 'transparent',
                            color: '#64748B',
                            border: 'none',
                            fontWeight: 700,
                            fontSize: '0.95rem',
                            cursor: 'pointer'
                        }}
                    >
                        Back to Patient
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InstructionSuccess;
