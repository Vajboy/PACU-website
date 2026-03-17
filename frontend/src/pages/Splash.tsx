import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Splash = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/onboarding');
        }, 3000);
        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="splash-container flex-center" style={{ height: '100vh', background: 'var(--gradient-splash)', color: 'white', flexDirection: 'column', textAlign: 'center' }}>
            <div className="glass-card animate-float flex-center" style={{
                width: '180px', height: '180px',
                borderRadius: '2.5rem',
                marginBottom: '2rem',
            }}>
                <div className="vital-pulse" style={{ padding: '20px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '1.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <Activity size={64} strokeWidth={1.5} />
                </div>
            </div>

            <h1 style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>PACU Monitor</h1>
            <p style={{ fontSize: '1.1rem', opacity: 0.8, fontWeight: 400 }}>Post-Anesthesia Care Excellence</p>

            <div style={{ position: 'absolute', bottom: '3rem', opacity: 0.5, fontSize: '0.9rem' }}>
                Version 1.0.0
            </div>
        </div>
    );
};

export default Splash;
