import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Activity, Zap, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
    {
        title: "Real-Time Monitoring",
        description: "Track vital signs, pain scores, and recovery progress with instant alerts for critical changes.",
        icon: <Activity size={48} className="text-primary" />,
        color: "#E0E7FF",
        component: (
            <div className="monitor-mockup" style={{
                backgroundColor: '#090C12',
                width: '280px',
                height: '160px',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ color: '#34D399', fontSize: '0.7rem', fontWeight: 600 }}>BPM</div>
                    <div style={{ color: '#34D399', fontSize: '1.5rem', fontWeight: 700 }}>78</div>
                </div>
                <div style={{ height: '30px', borderBottom: '1px solid #1F2937', position: 'relative' }}>
                    <div style={{ width: '100%', height: '100%', opacity: 0.3, background: 'linear-gradient(90deg, transparent, #34D399, transparent)' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                        <div style={{ color: '#60A5FA', fontSize: '1rem', fontWeight: 700 }}>98%</div>
                        <div style={{ color: '#60A5FA', fontSize: '0.6rem' }}>SpO₂</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ color: '#FCD34D', fontSize: '1rem', fontWeight: 700 }}>120/80</div>
                        <div style={{ color: '#FCD34D', fontSize: '0.6rem' }}>BP</div>
                    </div>
                </div>
            </div>
        )
    },
    {
        title: "Instant Alerts",
        description: "Receive immediate notifications for any abnormal vitals or clinical events during recovery.",
        icon: <ShieldAlert size={48} className="text-red-500" />,
        color: "#FEE2E2",
        component: (
            <div className="alert-mockup flex-center" style={{ backgroundColor: '#EF4444', width: '280px', height: '100px', borderRadius: '1rem', color: 'white', padding: '1rem', boxShadow: '0 10px 30px rgba(239, 68, 68, 0.3)' }}>
                <ShieldAlert size={32} style={{ marginRight: '1rem' }} />
                <div>
                    <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Low SpO₂ Alert</div>
                    <div style={{ opacity: 0.9, fontSize: '0.85rem' }}>Patient Bed #04</div>
                </div>
            </div>
        )
    },
    {
        title: "Seamless Coordination",
        description: "Improve communication between surgical and recovery teams with shared data and task tracking.",
        icon: <Zap size={48} className="text-yellow-500" />,
        color: "#FEF3C7",
        component: (
            <div className="tasks-mockup" style={{ width: '280px', background: 'white', borderRadius: '1rem', border: '1px solid #E5E7EB', padding: '1rem', boxShadow: 'var(--shadow-lg)' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6B7280', marginBottom: '0.5rem' }}>Active Tasks</div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', border: '1px solid #3B82F6', marginRight: '0.5rem' }}></div>
                    <div style={{ fontSize: '0.9rem' }}>Check Post-Op Vitals</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '3px', border: '1px solid #3B82F6', marginRight: '0.5rem' }}></div>
                    <div style={{ fontSize: '0.9rem' }}>Administer Pain Meds</div>
                </div>
            </div>
        )
    }
];

const Onboarding = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const navigate = useNavigate();

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            navigate('/login');
        }
    };

    const skip = () => navigate('/login');

    return (
        <div className="onboarding-container" style={{ minHeight: '100vh', padding: '2rem', display: 'flex', flexDirection: 'column', backgroundColor: 'white' }}>
            <header style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={skip} style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Skip</button>
            </header>

            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <div style={{ height: '300px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '3rem' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            {steps[currentStep].component}
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div style={{ height: '180px' }}>
                    <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>
                        {steps[currentStep].title}
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '300px', margin: '0 auto', lineHeight: 1.6 }}>
                        {steps[currentStep].description}
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '2rem' }}>
                    {steps.map((_, idx) => (
                        <div
                            key={idx}
                            style={{
                                width: idx === currentStep ? '24px' : '8px',
                                height: '8px',
                                borderRadius: '4px',
                                backgroundColor: idx === currentStep ? 'var(--primary)' : '#E5E7EB',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    ))}
                </div>
            </main>

            <footer style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                <button
                    onClick={nextStep}
                    style={{
                        width: '100%',
                        padding: '1.25rem',
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.75rem',
                        boxShadow: '0 10px 25px rgba(43, 107, 243, 0.2)'
                    }}
                >
                    {currentStep === steps.length - 1 ? 'Get Started' : 'Continue'}
                    <ChevronRight size={20} />
                </button>
            </footer>
        </div>
    );
};

export default Onboarding;
