import React, { useState } from 'react';
import {
    ArrowLeft,
    User,
    Activity,
    ClipboardList,
    AlertTriangle,
    Clock,
    Filter
} from 'lucide-react';

interface PatientHistoryProps {
    patient: any;
    onBack: () => void;
}

const PatientHistory: React.FC<PatientHistoryProps> = ({ patient, onBack }) => {
    const [timeRange, setTimeRange] = useState('24h');
    const [activeTab, setActiveTab] = useState('All Events');

    const mainTabs = ['All Events', 'Vitals', 'Instructions', 'Alerts'];
    const timeRanges = ['1h', '6h', '24h', 'All'];

    const historyItems = [
        {
            type: 'vitals',
            title: 'Vitals Recorded',
            time: 'Today • 10:23 AM',
            details: 'HR: 77 | BP: 121/81 | SpO2: 98% | Pain: 4/10',
            by: 'Nurse Asna',
            icon: <Activity size={18} />,
            iconBg: '#EFF6FF',
            iconColor: '#2B6BF3'
        },
        {
            type: 'instruction',
            title: 'Instruction Completed',
            time: 'Today • 09:45 AM',
            details: 'Administer Acetaminophen 1000mg IV',
            by: 'Nurse Maria',
            icon: <ClipboardList size={18} />,
            iconBg: '#ECFDF5',
            iconColor: '#10B981'
        },
        {
            type: 'alert',
            title: 'Critical Alert: SpO₂ Drop',
            time: 'Today • 08:30 AM',
            details: 'SpO2 reached 88%. Supplemental oxygen adjusted.',
            by: 'System Auto-Log',
            icon: <AlertTriangle size={18} />,
            iconBg: '#FEF2F2',
            iconColor: '#EF4444'
        },
        {
            type: 'vitals',
            title: 'Vitals Recorded',
            time: 'Today • 08:15 AM',
            details: 'HR: 84 | BP: 118/78 | SpO2: 89% | Pain: 5/10',
            by: 'Nurse Asna',
            icon: <Activity size={18} />,
            iconBg: '#EFF6FF',
            iconColor: '#2B6BF3'
        }
    ];

    const filteredItems = historyItems.filter(item => {
        if (activeTab === 'All Events') return true;
        if (activeTab === 'Vitals') return item.type === 'vitals';
        if (activeTab === 'Instructions') return item.type === 'instruction';
        if (activeTab === 'Alerts') return item.type === 'alert';
        return true;
    });

    return (
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <button
                    onClick={onBack}
                    style={{ backgroundColor: 'white', border: '1px solid #E2E8F0', borderRadius: '0.75rem', padding: '0.75rem', cursor: 'pointer' }}
                >
                    <ArrowLeft size={20} color="#64748B" />
                </button>
                <div>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>Patient History</h1>
                    {patient?.name && <p style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>{patient.name}</p>}
                </div>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '2.5rem', border: '1px solid #F1F5F9', boxShadow: '0 10px 40px rgba(0,0,0,0.03)', overflow: 'hidden' }}>
                {/* Patient Header */}
                <div style={{ padding: '2rem', borderBottom: '1px solid #F1F5F9' }}>
                    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#DBEAFE', color: '#2B6BF3', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <User size={32} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0F172A' }}>{patient?.name || 'Maria Santos'}</h2>
                                <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#94A3B8' }}>{patient?.id || 'PAT-1001'}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 600 }}>{patient?.age || '45'} • {patient?.gender || 'Female'}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <span style={{ backgroundColor: '#FEF3C7', color: '#D97706', fontSize: '0.7rem', fontWeight: 800, padding: '4px 12px', borderRadius: '2rem' }}>Monitoring</span>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div style={{ padding: '1.5rem 2rem', backgroundColor: '#F8FAFC' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Time Range</p>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {timeRanges.map(range => (
                                <button
                                    key={range}
                                    onClick={() => setTimeRange(range)}
                                    style={{
                                        padding: '0.6rem 1.25rem',
                                        borderRadius: '0.75rem',
                                        border: '1px solid #E2E8F0',
                                        backgroundColor: timeRange === range ? '#2B6BF3' : 'white',
                                        color: timeRange === range ? 'white' : '#64748B',
                                        fontWeight: 700,
                                        fontSize: '0.85rem',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                        {mainTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '1rem',
                                    border: 'none',
                                    backgroundColor: activeTab === tab ? 'white' : 'transparent',
                                    color: activeTab === tab ? '#2B6BF3' : '#64748B',
                                    fontWeight: activeTab === tab ? 800 : 600,
                                    fontSize: '0.9rem',
                                    cursor: 'pointer',
                                    boxShadow: activeTab === tab ? '0 4px 12px rgba(0,0,0,0.05)' : 'none'
                                }}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
                        {/* Vertical line connector */}
                        {filteredItems.length > 0 && (
                            <div style={{ position: 'absolute', left: '22px', top: '10px', bottom: '10px', width: '2px', backgroundColor: '#F1F5F9' }}></div>
                        )}

                        {filteredItems.length > 0 ? filteredItems.map((item, index) => (
                            <div key={index} style={{ display: 'flex', gap: '1.5rem', position: 'relative', zIndex: 1, animation: 'fadeIn 0.3s ease-out' }}>
                                <div style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '50%',
                                    backgroundColor: item.iconBg,
                                    color: item.iconColor,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 0 0 4px white',
                                    flexShrink: 0
                                }}>
                                    {item.icon}
                                </div>
                                <div style={{ flex: 1, paddingBottom: index === filteredItems.length - 1 ? 0 : '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
                                        <h4 style={{ fontWeight: 800, color: '#0F172A', fontSize: '0.95rem' }}>{item.title}</h4>
                                        <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 600 }}>{item.time}</span>
                                    </div>
                                    <p style={{ fontSize: '0.9rem', color: '#475569', fontWeight: 600, marginBottom: '0.25rem' }}>{item.details}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 500 }}>By: <span style={{ color: '#64748B', fontWeight: 700 }}>{item.by}</span></p>
                                </div>
                            </div>
                        )) : (
                            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#94A3B8' }}>
                                <Filter size={48} style={{ opacity: 0.1, marginBottom: '1rem' }} />
                                <p style={{ fontWeight: 600 }}>No {activeTab.toLowerCase()} found in this time range.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}} />
        </div>
    );
};

export default PatientHistory;
