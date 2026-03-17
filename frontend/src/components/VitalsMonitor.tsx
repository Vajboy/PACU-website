import React from 'react';
import { Activity, Heart, Thermometer, Wind, Droplets } from 'lucide-react';

interface VitalCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    unit: string;
    color: string;
}

const VitalCard = ({ icon, label, value, unit, color }: VitalCardProps) => (
    <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        borderRadius: '1.25rem',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        minWidth: '160px'
    }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#8E8E93' }}>
            {icon}
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: color }}>{value}</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#8E8E93' }}>{unit}</span>
        </div>
    </div>
);

const VitalsMonitor = () => {
    return (
        <div style={{
            backgroundColor: '#090C12',
            borderRadius: '2rem',
            padding: '2.5rem',
            color: 'white',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.05)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ padding: '10px', backgroundColor: 'rgba(0, 122, 255, 0.15)', borderRadius: '1rem', color: '#007AFF' }}>
                        <Activity size={24} />
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Live Patient Monitor</h3>
                        <p style={{ fontSize: '0.85rem', color: '#8E8E93', fontWeight: 500 }}>Real-time telemetry stream data</p>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="pulse-status" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34D399' }}></div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#34D399', textTransform: 'uppercase' }}>Connected</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                <VitalCard
                    icon={<Heart size={18} color="#FF3B30" />}
                    label="Heart Rate"
                    value="78"
                    unit="bpm"
                    color="#FF3B30"
                />
                <VitalCard
                    icon={<Droplets size={18} color="#007AFF" />}
                    label="Blood Pressure"
                    value="118/72"
                    unit="mmHg"
                    color="#007AFF"
                />
                <VitalCard
                    icon={<Wind size={18} color="#60A5FA" />}
                    label="SpO2"
                    value="98"
                    unit="%"
                    color="#60A5FA"
                />
                <VitalCard
                    icon={<Thermometer size={18} color="#FF9500" />}
                    label="Temperature"
                    value="36.6"
                    unit="°C"
                    color="#FF9500"
                />
            </div>

            {/* Simulated Waveform Visualization Placeholder */}
            <div style={{
                marginTop: '2.5rem',
                height: '120px',
                backgroundColor: 'rgba(255,255,255,0.02)',
                borderRadius: '1.25rem',
                border: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{ width: '100%', height: '40px', opacity: 0.3, overflow: 'hidden', position: 'relative' }}>
                    <svg width="100%" height="100%" viewBox="0 0 1000 100" preserveAspectRatio="none">
                        <path
                            d="M 0 50 Q 25 20 50 50 T 100 50 T 150 50 T 200 50 T 250 50 T 300 50 T 350 50 T 400 50 T 450 50 T 500 50 T 550 50 T 600 50 T 650 50 T 700 50 T 750 50 T 800 50 T 850 50 T 900 50 T 950 50 T 1000 50"
                            fill="none"
                            stroke="#007AFF"
                            strokeWidth="2"
                        />
                    </svg>
                </div>
                <span style={{ position: 'absolute', fontSize: '0.75rem', fontWeight: 700, color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>EKG Waveform Data Signal</span>
            </div>
        </div>
    );
};

export default VitalsMonitor;
