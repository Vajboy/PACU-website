import React, { useState } from 'react';
import {
    ArrowLeft,
    BookOpen,
    MessageCircleQuestion,
    Globe,
    Info,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

interface HelpSupportProps {
    onBack: () => void;
}

const HelpSupport: React.FC<HelpSupportProps> = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState('faq');
    const [openAccordion, setOpenAccordion] = useState<number | null>(null);

    const tabs = [
        { id: 'help-center', label: 'Help Center', icon: <BookOpen size={18} /> },
        { id: 'faq', label: 'FAQ', icon: <MessageCircleQuestion size={18} /> },
        { id: 'language', label: 'Language', icon: <Globe size={18} /> },
        { id: 'about', label: 'About', icon: <Info size={18} /> },
    ];

    const faqs = [
        {
            question: "How do I register a new patient?",
            answer: "To register a new patient, click on the 'Register Patient' button on your dashboard. Fill in the required details including name, age, gender, and contact information, then click 'Submit'."
        },
        {
            question: "What do the vital sign colors mean?",
            answer: "Vital sign colors indicate the status of the patient: Green for Stable, Yellow for Monitoring, and Red for Critical alerts that require immediate attention."
        },
        {
            question: "How do I acknowledge a doctor's instruction?",
            answer: "In the 'Instructions' tab, find the instruction you've completed and click the 'Acknowledge' or 'Done' button. This will notify the doctor that the task has been performed."
        },
        {
            question: "What happens when I create a shift handover?",
            answer: "A shift handover generates a summary of all active patients, their current status, and any pending instructions for the incoming nurse, ensuring continuity of care."
        },
        {
            question: "How are critical alerts handled?",
            answer: "Critical alerts are immediately pushed to all relevant staff dashboards and mobile devices. They must be acknowledged and addressed following standard PACU emergency protocols."
        }
    ];

    const toggleAccordion = (index: number) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: 'white', borderRadius: '2rem', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', overflow: 'hidden', border: '1px solid #F1F5F9' }}>
            {/* Header */}
            <div style={{ padding: '2rem', borderBottom: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <button
                    onClick={onBack}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', backgroundColor: '#F8FAFC', color: '#0F172A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <ArrowLeft size={20} />
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A' }}>Help & Support</h1>
            </div>

            {/* Tabs */}
            <div style={{ padding: '1.5rem 2rem', backgroundColor: '#F9FBFF', display: 'flex', gap: '1rem', overflowX: 'auto' }}>
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            padding: '0.75rem 1.25rem',
                            borderRadius: '1rem',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            transition: 'all 0.2s',
                            backgroundColor: activeTab === tab.id ? '#E0E7FF' : '#F1F5F9',
                            color: activeTab === tab.id ? '#2B6BF3' : '#64748B',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div style={{ padding: '2.5rem 2rem', minHeight: '400px' }}>
                {activeTab === 'faq' && (
                    <div>
                        <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '2rem' }}>
                            Frequently Asked Questions
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    style={{
                                        borderRadius: '1.25rem',
                                        border: '1px solid #F1F5F9',
                                        backgroundColor: 'white',
                                        boxShadow: openAccordion === index ? '0 10px 25px rgba(0,0,0,0.02)' : '0 4px 10px rgba(0,0,0,0.01)',
                                        overflow: 'hidden',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                                    }}
                                >
                                    <button
                                        onClick={() => toggleAccordion(index)}
                                        style={{
                                            width: '100%',
                                            padding: '1.5rem',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            textAlign: 'left'
                                        }}
                                    >
                                        <span style={{ fontWeight: 700, fontSize: '1rem', color: '#0F172A' }}>{faq.question}</span>
                                        {openAccordion === index ? <ChevronUp size={20} color="#94A3B8" /> : <ChevronDown size={20} color="#94A3B8" />}
                                    </button>
                                    <div style={{
                                        maxHeight: openAccordion === index ? '200px' : '0',
                                        overflow: 'hidden',
                                        transition: 'all 0.3s ease-in-out',
                                        backgroundColor: '#FBFCFF'
                                    }}>
                                        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', color: '#64748B', fontSize: '0.95rem', lineHeight: 1.6, fontWeight: 500 }}>
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'help-center' && (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                        <BookOpen size={64} color="#2B6BF3" style={{ opacity: 0.2, marginBottom: '2rem' }} />
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Welcome to the Help Center</h2>
                        <p style={{ color: '#64748B', maxWidth: '400px', margin: '0 auto', lineHeight: 1.6 }}>
                            Browse through our detailed documentation and tutorials to master the PACU Monitoring System.
                        </p>
                        <button style={{ marginTop: '2rem', padding: '1rem 2rem', backgroundColor: '#2B6BF3', color: 'white', border: 'none', borderRadius: '1rem', fontWeight: 700, cursor: 'pointer' }}>
                            View Documentation
                        </button>
                    </div>
                )}

                {activeTab === 'language' && (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                        <Globe size={64} color="#2B6BF3" style={{ opacity: 0.2, marginBottom: '2rem' }} />
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Language Settings</h2>
                        <p style={{ color: '#64748B', marginBottom: '2.5rem' }}>Change the interface language.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', maxWidth: '500px', margin: '0 auto' }}>
                            {['English (US)', 'English (UK)', 'Spanish', 'French'].map((lang, i) => (
                                <div key={lang} style={{ padding: '1rem', borderRadius: '1rem', border: i === 0 ? '2px solid #2B6BF3' : '1px solid #E2E8F0', backgroundColor: i === 0 ? '#F0F7FF' : 'white', fontWeight: 700, cursor: 'pointer', textAlign: 'center' }}>
                                    {lang}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'about' && (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                        <div style={{ width: '80px', height: '80px', backgroundColor: '#2B6BF3', color: 'white', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem auto', fontSize: '2rem' }}>
                            <Info size={40} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>PACU Monitor</h2>
                        <p style={{ color: '#94A3B8', fontWeight: 600, marginBottom: '2rem' }}>Version 2.4.0 (Stable)</p>

                        <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'left', backgroundColor: '#F8FAFC', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #F1F5F9' }}>
                            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#64748B', fontWeight: 600 }}>System Status</span>
                                <span style={{ color: '#059669', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#059669' }}></span>
                                    Operational
                                </span>
                            </div>
                            <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#64748B', fontWeight: 600 }}>License</span>
                                <span style={{ color: '#0F172A', fontWeight: 700 }}>Hospital-Wide (Enterprise)</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ color: '#64748B', fontWeight: 600 }}>Last Updated</span>
                                <span style={{ color: '#0F172A', fontWeight: 700 }}>March 10, 2026</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HelpSupport;
