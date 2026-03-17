import React, { useState } from 'react';
import {
    Bell,
    AlertTriangle,
    Clock,
    CheckCircle2,
    History,
    ArrowLeft,
    ChevronRight,
    Activity
} from 'lucide-react';

interface Alert {
    id: string;
    patientName: string;
    type: 'Warning' | 'Critical';
    message: string;
    time: string;
    parameter: string;
    value: string;
    suggestedAction: string;
    status: 'Active' | 'Acknowledged' | 'Resolved';
}

const MOCK_ALERTS: Alert[] = [
    {
        id: 'alt-1',
        patientName: 'Emily Chen',
        type: 'Warning',
        message: 'Elevated temperature detected',
        time: '08:20 AM',
        parameter: 'Temperature',
        value: '38.5°C',
        suggestedAction: 'Administer antipyretic as ordered, monitor for infection signs',
        status: 'Active'
    },
    {
        id: 'alt-2',
        patientName: 'James Wilson',
        type: 'Warning',
        message: 'Slightly low SpO2',
        time: '07:45 AM',
        parameter: 'SpO2',
        value: '93%',
        suggestedAction: 'Check oxygen supply and patient position',
        status: 'Acknowledged'
    },
    {
        id: 'alt-3',
        patientName: 'Maria Santos',
        type: 'Critical',
        message: 'Tachycardia alert',
        time: '06:30 AM',
        parameter: 'Heart Rate',
        value: '125 bpm',
        suggestedAction: 'Immediate assessment required',
        status: 'Resolved'
    }
];

const DoctorAlerts = ({ onBack }: { onBack: () => void }) => {
    const [activeTab, setActiveTab] = useState<'Active' | 'Acknowledged' | 'Resolved'>('Active');

    const filteredAlerts = MOCK_ALERTS.filter(alert => alert.status === activeTab);

    return (
        <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem'
        }}>
            {/* Header */}
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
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
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>Patient Alerts</h1>
                        <p style={{ color: '#8E8E93', fontSize: '1rem', fontWeight: 600 }}>{filteredAlerts.length} priority notifications</p>
                    </div>
                </div>
            </header>

            {/* Tab System */}
            <div style={{
                backgroundColor: 'white',
                padding: '0.5rem',
                borderRadius: '1.5rem',
                display: 'flex',
                gap: '0.5rem',
                border: '1px solid #E5E5EA',
                width: 'fit-content',
                boxShadow: 'var(--shadow-premium)'
            }}>
                <TabButton label="Active" count={MOCK_ALERTS.filter(a => a.status === 'Active').length} active={activeTab === 'Active'} onClick={() => setActiveTab('Active')} />
                <TabButton label="Acknowledged" count={MOCK_ALERTS.filter(a => a.status === 'Acknowledged').length} active={activeTab === 'Acknowledged'} onClick={() => setActiveTab('Acknowledged')} />
                <TabButton label="Resolved" count={MOCK_ALERTS.filter(a => a.status === 'Resolved').length} active={activeTab === 'Resolved'} onClick={() => setActiveTab('Resolved')} />
            </div>

            {/* Alert List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                {filteredAlerts.length > 0 ? (
                    filteredAlerts.map(alert => (
                        <div key={alert.id} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: alert.type === 'Critical' ? '#FF3B30' : '#FF9500' }}></div>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1C1C1E', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {alert.patientName} • {alert.id}
                                </h3>
                            </div>
                            <AlertCard alert={alert} />
                        </div>
                    ))
                ) : (
                    <div style={{ padding: '6rem 2rem', textAlign: 'center', backgroundColor: 'white', borderRadius: '2.5rem', border: '1px solid #E5E5EA', color: '#8E8E93', fontWeight: 600, boxShadow: 'var(--shadow-premium)' }}>
                        <div style={{ marginBottom: '1.5rem', opacity: 0.3 }}><Bell size={48} style={{ margin: '0 auto' }} /></div>
                        <p style={{ fontSize: '1.1rem' }}>No alerts in this category</p>
                        <p style={{ fontSize: '0.9rem', opacity: 0.7, marginTop: '0.5rem' }}>System is monitoring all vitals normally.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

const TabButton = ({ label, count, active, onClick }: { label: string, count: number, active: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        style={{
            padding: '0.85rem 1.75rem',
            borderRadius: '1.15rem',
            border: 'none',
            backgroundColor: active ? '#007AFF' : 'transparent',
            color: active ? 'white' : '#8E8E93',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            boxShadow: active ? '0 4px 15px rgba(0, 122, 255, 0.25)' : 'none',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
        }}
    >
        {label}
        <span style={{
            backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.05)',
            color: active ? 'white' : '#8E8E93',
            padding: '2px 8px',
            borderRadius: '6px',
            fontSize: '0.75rem'
        }}>{count}</span>
    </button>
);

const AlertCard = ({ alert }: { alert: Alert }) => {
    const isCritical = alert.type === 'Critical';
    return (
        <div style={{
            backgroundColor: 'white',
            border: `1px solid ${isCritical ? '#FFE5E5' : '#E5E5EA'}`,
            borderRadius: '2rem',
            padding: '2.5rem',
            boxShadow: 'var(--shadow-premium)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            borderLeft: `8px solid ${isCritical ? '#FF3B30' : '#FF9500'}`
        }} className="btn-hover">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '1rem', backgroundColor: isCritical ? '#FFE5E5' : '#FFF2F2', color: isCritical ? '#FF3B30' : '#FF9500', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <AlertTriangle size={24} />
                    </div>
                    <span style={{ backgroundColor: isCritical ? '#FF3B30' : '#FF9500', color: 'white', padding: '6px 14px', borderRadius: '2rem', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {alert.type}
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#8E8E93', fontWeight: 700, fontSize: '0.85rem' }}>
                    <Clock size={16} />
                    {alert.time}
                </div>
            </div>

            <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>{alert.message}</h2>

                <div style={{ display: 'flex', gap: '4rem' }}>
                    <div>
                        <p style={{ fontSize: '0.75rem', color: '#8E8E93', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Parameter</p>
                        <p style={{ fontSize: '1.1rem', color: '#1C1C1E', fontWeight: 700 }}>{alert.parameter}</p>
                    </div>
                    <div>
                        <p style={{ fontSize: '0.75rem', color: '#8E8E93', fontWeight: 800, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Current Value</p>
                        <p style={{ fontSize: '1.1rem', color: isCritical ? '#FF3B30' : '#FF9500', fontWeight: 900 }}>{alert.value}</p>
                    </div>
                </div>
            </div>

            <div style={{ backgroundColor: '#F2F2F7', padding: '1.75rem', borderRadius: '1.5rem', border: '1px solid #E5E5EA' }}>
                <p style={{ fontSize: '0.75rem', color: '#8E8E93', fontWeight: 800, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Action Recommended</p>
                <p style={{ fontSize: '1rem', color: '#1C1C1E', fontWeight: 600, lineHeight: 1.6 }}>
                    {alert.suggestedAction}
                </p>
            </div>

            <button style={{
                backgroundColor: '#007AFF',
                color: 'white',
                padding: '1.25rem',
                borderRadius: '1.25rem',
                border: 'none',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(0, 122, 255, 0.2)',
                transition: 'all 0.2s'
            }} className="btn-hover">
                Acknowledge Alert
            </button>
        </div>
    );
};

export default DoctorAlerts;
