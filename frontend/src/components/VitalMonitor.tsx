import { Activity, Bell } from 'lucide-react';

interface VitalData {
    bpm: number;
    spo2: number;
    bp: string;
    respiration?: number;
}

interface VitalMonitorProps {
    patientName: string;
    bedNumber: string;
    vitals: VitalData;
    isAlert?: boolean;
}

const VitalMonitor = ({ patientName, bedNumber, vitals, isAlert }: VitalMonitorProps) => {
    return (
        <div style={{
            backgroundColor: '#090C12',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            border: isAlert ? '2px solid #EF4444' : '1px solid #1F2937',
            boxShadow: isAlert ? '0 0 20px rgba(239, 68, 68, 0.2)' : 'var(--shadow-md)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            height: '240px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
        }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-0.01em' }}>{patientName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 600 }}>BED {bedNumber}</div>
                </div>
                {isAlert && <Bell size={18} className="text-red-500 animate-pulse" />}
            </div>

            {/* Main Pulse Display */}
            <div style={{ height: '60px', position: 'relative', margin: '1rem 0', opacity: 0.8 }}>
                <svg width="100%" height="100%" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path
                        d="M 0 20 L 10 20 L 15 10 L 20 30 L 25 20 L 40 20 L 45 5 L 50 35 L 55 20 L 70 20 L 75 12 L 80 28 L 85 20 L 100 20"
                        fill="none"
                        stroke="#34D399"
                        strokeWidth="1.5"
                        className="pulse-wave"
                    />
                </svg>
            </div>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <VitalStat label="BPM" value={vitals.bpm} color="#34D399" />
                <VitalStat label="SpO₂" value={`${vitals.spo2}%`} color="#60A5FA" />
                <VitalStat label="BP" value={vitals.bp} color="#FBBF24" />
            </div>

            <style>{`
        .pulse-wave {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: wave 2s linear infinite;
        }
        @keyframes wave {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
        </div>
    );
};

const VitalStat = ({ label, value, color }: { label: string, value: string | number, color: string }) => (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#6B7280' }}>{label}</div>
        <div style={{ fontSize: '1.25rem', fontWeight: 700, color }}>{value}</div>
    </div>
);

export default VitalMonitor;
