import React, { useState } from 'react';
import {
    ArrowLeft,
    Heart,
    Activity,
    Droplets,
    Thermometer,
    Wind,
    Save,
    Smile,
    Meh,
    Frown,
    AlertTriangle
} from 'lucide-react';

interface EnterVitalsProps {
    patientName: string;
    patientId: string;
    onBack: () => void;
    onSave: (data: any) => void;
}

const EnterVitals: React.FC<EnterVitalsProps> = ({ patientName, patientId, onBack, onSave }) => {
    const [vitals, setVitals] = useState({
        heartRate: '',
        bpSystolic: '',
        bpDiastolic: '',
        spO2: '',
        temperature: '',
        respiratoryRate: '',
        painScore: 5,
        recoveryScore: '',
        notes: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(vitals);
    };

    return (
        <div style={{ padding: '0 2rem', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '700px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
                    <button
                        onClick={onBack}
                        style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                    >
                        <ArrowLeft size={20} color="#64748B" />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.15rem' }}>Enter Vitals</h1>
                        <p style={{ color: '#64748B', fontSize: '1rem', fontWeight: 600 }}>{patientName}  •  {patientId}</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Vital Signs Grid */}
                    <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 25px rgba(0,0,0,0.02)' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '2rem' }}>Vital Signs</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <VitalInput
                                icon={<Heart size={20} />}
                                label="Heart Rate"
                                placeholder="22"
                                color="#FEE2E2"
                                iconColor="#EF4444"
                                value={vitals.heartRate}
                                onChange={(val: any) => setVitals({ ...vitals, heartRate: val })}
                            />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <VitalInput
                                    icon={<Activity size={20} />}
                                    label="BP Systolic"
                                    placeholder="2222"
                                    color="#E0E7FF"
                                    iconColor="#6366F1"
                                    value={vitals.bpSystolic}
                                    onChange={(val: any) => setVitals({ ...vitals, bpSystolic: val })}
                                />
                                <VitalInput
                                    icon={<Activity size={20} />}
                                    label="BP Diastolic"
                                    placeholder="222"
                                    color="#E0E7FF"
                                    iconColor="#6366F1"
                                    value={vitals.bpDiastolic}
                                    onChange={(val: any) => setVitals({ ...vitals, bpDiastolic: val })}
                                />
                            </div>
                            <VitalInput
                                icon={<Droplets size={20} />}
                                label="SpO₂"
                                placeholder="-12"
                                color="#E0F2FE"
                                iconColor="#0EA5E9"
                                value={vitals.spO2}
                                onChange={(val: any) => setVitals({ ...vitals, spO2: val })}
                            />
                            <VitalInput
                                icon={<Thermometer size={20} />}
                                label="Temperature"
                                placeholder="22"
                                color="#FFEDD5"
                                iconColor="#F59E0B"
                                value={vitals.temperature}
                                onChange={(val: any) => setVitals({ ...vitals, temperature: val })}
                            />
                            <VitalInput
                                icon={<Wind size={20} />}
                                label="Respiratory Rate"
                                placeholder="21"
                                color="#D1FAE5"
                                iconColor="#10B981"
                                value={vitals.respiratoryRate}
                                onChange={(val: any) => setVitals({ ...vitals, respiratoryRate: val })}
                            />
                        </div>
                    </div>

                    {/* Pain Score */}
                    <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 25px rgba(0,0,0,0.02)' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '2rem' }}>Pain Score</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.75rem', marginBottom: '2.5rem' }}>
                            <PainEmoji score={vitals.painScore} val={0} active={vitals.painScore === 0} set={() => setVitals({ ...vitals, painScore: 0 })} />
                            <PainEmoji score={vitals.painScore} val={2} active={vitals.painScore === 2} set={() => setVitals({ ...vitals, painScore: 2 })} />
                            <PainEmoji score={vitals.painScore} val={4} active={vitals.painScore === 4} set={() => setVitals({ ...vitals, painScore: 4 })} />
                            <PainEmoji score={vitals.painScore} val={6} active={vitals.painScore === 6} set={() => setVitals({ ...vitals, painScore: 6 })} />
                            <PainEmoji score={vitals.painScore} val={8} active={vitals.painScore === 8} set={() => setVitals({ ...vitals, painScore: 8 })} />
                            <PainEmoji score={vitals.painScore} val={10} active={vitals.painScore === 10} set={() => setVitals({ ...vitals, painScore: 10 })} />
                        </div>
                        <div style={{ padding: '0 1rem' }}>
                            <input
                                type="range"
                                min="0" max="10" step="1"
                                value={vitals.painScore}
                                onChange={(e) => setVitals({ ...vitals, painScore: parseInt(e.target.value) })}
                                style={{ width: '100%', accentColor: vitals.painScore > 7 ? '#EF4444' : vitals.painScore > 3 ? '#F59E0B' : '#10B981' }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
                                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748B' }}>Moderate+ Pain</span>
                                <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#0F172A' }}>{vitals.painScore}</span>
                            </div>
                        </div>
                    </div>

                    {/* Recovery Score */}
                    <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 25px rgba(0,0,0,0.02)' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Recovery Score <span style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 500 }}>(Aldrete Scale)</span></h2>
                        <input
                            type="number"
                            placeholder="1"
                            value={vitals.recoveryScore}
                            onChange={(e) => setVitals({ ...vitals, recoveryScore: e.target.value })}
                            style={{ width: '100%', padding: '1.25rem', borderRadius: '1rem', border: '1.5px solid #E2E8F0', fontSize: '1.1rem', fontWeight: 700 }}
                        />
                        <p style={{ marginTop: '0.75rem', fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>0 = Not recovered, 10 = Fully recovered</p>
                    </div>

                    {/* Notes */}
                    <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '2rem', border: '1px solid #F1F5F9', boxShadow: '0 4px 25px rgba(0,0,0,0.02)' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.5rem' }}>Notes <span style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 500 }}>(Optional)</span></h2>
                        <textarea
                            placeholder="Any observations or concerns..."
                            rows={4}
                            value={vitals.notes}
                            onChange={(e) => setVitals({ ...vitals, notes: e.target.value })}
                            style={{ width: '100%', padding: '1.25rem', borderRadius: '1rem', border: '1.5px solid #E2E8F0', fontSize: '1rem', fontWeight: 500, resize: 'none' }}
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '1.5rem',
                            backgroundColor: '#2B6BF3',
                            color: 'white',
                            borderRadius: '1.5rem',
                            border: 'none',
                            fontSize: '1.25rem',
                            fontWeight: 800,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '1rem',
                            boxShadow: '0 10px 30px rgba(43, 107, 243, 0.3)',
                            marginBottom: '4rem'
                        }}
                    >
                        <Save size={24} /> Save Vitals
                    </button>
                </form>
            </div>
        </div>
    );
};

const VitalInput = ({ icon, label, placeholder, color, iconColor, value, onChange }: any) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ width: '48px', height: '48px', borderRadius: '1rem', backgroundColor: color, color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {icon}
        </div>
        <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748B', marginBottom: '0.5rem' }}>{label}</p>
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '0.75rem', border: '1.5px solid #E2E8F0', fontSize: '1.1rem', fontWeight: 700 }}
            />
        </div>
    </div>
);

const PainEmoji = ({ val, active, set }: any) => (
    <div onClick={set} style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '1rem 0.5rem',
        borderRadius: '1rem',
        border: `2px solid ${active ? '#F59E0B' : '#F1F5F9'}`,
        backgroundColor: active ? '#FFFBEB' : 'white',
        cursor: 'pointer'
    }}>
        <span style={{ fontSize: '1.5rem' }}>
            {val === 0 ? '😊' : val === 2 ? '🙂' : val === 4 ? '😐' : val === 6 ? '😟' : val === 8 ? '😰' : '😫'}
        </span>
        <span style={{ fontSize: '0.8rem', fontWeight: 800, color: active ? '#D97706' : '#94A3B8' }}>{val}</span>
    </div>
);

export default EnterVitals;
