import React from 'react';
import {
    ArrowLeft,
    User,
    AlertTriangle,
    Clock,
    Heart,
    Activity,
    Droplets,
    Thermometer,
    Wind,
    ClipboardList,
    Eye,
    History,
    Plus
} from 'lucide-react';

interface PatientDetailsProps {
    patient: any;
    vitals: any;
    onBack: () => void;
    onEnterVitals?: () => void;
    onIssueInstruction?: () => void;
    onViewHistory?: () => void;
    isDoctor?: boolean;
}

const VitalCard = ({ icon, label, value, unit, color, textColor, alert = false }: any) => (
    <div style={{
        backgroundColor: color,
        padding: '1.5rem',
        borderRadius: '1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        border: `1px solid rgba(0,0,0,0.03)`,
        position: 'relative'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ color: textColor }}>{icon}</div>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#64748B' }}>{label}</span>
        </div>
        <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0F172A' }}>{value} <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#94A3B8' }}>{unit}</span></p>
        </div>
        {alert && (
            <div style={{ position: 'absolute', top: '15px', right: '15px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444', border: '3px solid white' }}></div>
        )}
    </div>
);

const ActionButton = ({ icon, label, color, textColor, onClick }: any) => (
    <button
        onClick={onClick}
        style={{
            backgroundColor: color,
            color: textColor,
            padding: '1.1rem',
            borderRadius: '1.25rem',
            border: color === '#F8FAFC' ? '1px solid #E2E8F0' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem',
            fontWeight: 800,
            fontSize: '0.95rem',
            cursor: 'pointer'
        }}
    >
        {icon} {label}
    </button>
);

const PatientDetails: React.FC<PatientDetailsProps> = ({
    patient,
    vitals,
    onBack,
    onEnterVitals,
    onIssueInstruction,
    onViewHistory,
    isDoctor = false
}) => {
    return (
        <div style={{ padding: '0 1rem', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <button
                    onClick={onBack}
                    style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <ArrowLeft size={20} color="#64748B" />
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>Patient Details</h1>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '2.5rem', border: '1px solid #F1F5F9', boxShadow: '0 10px 40px rgba(0,0,0,0.03)', overflow: 'hidden', marginBottom: '2rem' }}>
                {/* Header Info */}
                <div style={{ padding: '2.5rem', borderBottom: '1px solid #F1F5F9' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#DBEAFE', color: '#2B6BF3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <User size={40} />
                            </div>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                                    <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0F172A' }}>{patient?.name || 'Maria Santos'}</h2>
                                    <span style={{ backgroundColor: '#FEF3C7', color: '#D97706', fontSize: '0.75rem', fontWeight: 800, padding: '6px 14px', borderRadius: '2rem' }}>
                                        Monitoring
                                    </span>
                                </div>
                                <p style={{ fontSize: '1rem', color: '#64748B', fontWeight: 600 }}>{patient?.age || '45'} y  •  {patient?.gender || 'Female'}</p>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        <div>
                            <p style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Patient ID</p>
                            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>{patient?.id || 'PAT-1001'}</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Procedure</p>
                            <p style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>{patient?.diagnosis || 'Laparoscopic Cholecystectomy'}</p>
                        </div>
                    </div>

                    <div style={{ marginTop: '2rem', backgroundColor: '#FEF2F2', padding: '1.25rem 1.5rem', borderRadius: '1.25rem', border: '1px solid #FEE2E2', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <AlertTriangle size={20} color="#EF4444" />
                        <p style={{ color: '#991B1B', fontWeight: 800, fontSize: '0.95rem' }}>
                            Allergies: <span style={{ fontWeight: 600 }}>Penicillin</span>
                        </p>
                    </div>

                    <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#94A3B8' }}>
                        <Clock size={18} />
                        <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Last vitals: <span style={{ color: '#475569' }}>48m ago</span></span>
                    </div>
                </div>

                {/* Vitals Content */}
                <div style={{ padding: '2.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Vitals</h3>
                        <span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 700 }}>09:51 AM</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <VitalCard icon={<Heart size={20} />} label="Heart Rate" value="78" unit="bpm" color="#ECFDF5" textColor="#10B981" alert />
                        <VitalCard icon={<Activity size={20} />} label="Blood Pressure" value="125/82" unit="mmHg" color="#F0F9FF" textColor="#2B6BF3" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <VitalCard icon={<Droplets size={20} />} label="SpO₂" value="98" unit="%" color="#ECFDF5" textColor="#10B981" />
                        <VitalCard icon={<Thermometer size={20} />} label="Temperature" value="37.1" unit="°C" color="#ECFDF5" textColor="#10B981" />
                    </div>
                    <div style={{ marginBottom: '2rem' }}>
                        <VitalCard icon={<Wind size={20} />} label="Resp. Rate" value="16" unit="/min" color="#ECFDF5" textColor="#10B981" />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
                        <div style={{ backgroundColor: 'white', border: '1px solid #F1F5F9', padding: '1.5rem', borderRadius: '1.5rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Pain Score</p>
                            <p style={{ fontSize: '1.75rem', fontWeight: 900, color: '#10B981' }}>3/10</p>
                        </div>
                        <div style={{ backgroundColor: 'white', border: '1px solid #F1F5F9', padding: '1.5rem', borderRadius: '1.5rem', textAlign: 'center' }}>
                            <p style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Recovery (Aldrete)</p>
                            <p style={{ fontSize: '1.75rem', fontWeight: 900, color: '#10B981' }}>8/10</p>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.5rem' }}>Actions</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: isDoctor ? '1fr 1fr' : '1fr', gap: '1.25rem' }}>
                        {!isDoctor && onEnterVitals && (
                            <ActionButton icon={<Activity size={20} />} label="Enter Vitals" color="#2B6BF3" textColor="white" onClick={onEnterVitals} />
                        )}
                        <ActionButton icon={<ClipboardList size={20} />} label="Care Orders" color="#2B6BF3" textColor="white" />
                        <ActionButton icon={<Eye size={20} />} label="Live Monitor" color="#F8FAFC" textColor="#0F172A" />
                        <ActionButton icon={<History size={20} />} label="History" color="#F8FAFC" textColor="#0F172A" onClick={onViewHistory} />
                    </div>

                    {isDoctor && (
                        <div style={{ marginTop: '2.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A' }}>Pending Instructions</h3>
                                <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 900 }}>!</div>
                            </div>

                            <div style={{ backgroundColor: 'white', border: '1px solid #F1F5F9', padding: '1.5rem', borderRadius: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }}></div>
                                    <div>
                                        <p style={{ fontWeight: 700, fontSize: '0.95rem', color: '#0F172A' }}>Monitor vitals every 15 minutes. Alert if BP &lt; 90/60</p>
                                        <p style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>Dr. Sarah Mitchell • <span style={{ color: '#F59E0B' }}>In-progress</span></p>
                                    </div>
                                </div>
                                <ArrowLeft size={20} color="#CBD5E1" style={{ transform: 'rotate(180deg)' }} />
                            </div>

                            <button
                                onClick={onIssueInstruction}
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
                                <Plus size={20} /> Issue New Instruction
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PatientDetails;
