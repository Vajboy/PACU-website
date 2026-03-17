import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Stethoscope, CheckCircle2, ChevronRight, Layout, Activity } from 'lucide-react';
import { useAuth } from '../services/authContext';

const RoleSelection = () => {
    const [role, setRole] = useState<'NURSE' | 'DOCTOR' | null>(null);
    const [name, setName] = useState('');
    const { demoLogin } = useAuth();
    const navigate = useNavigate();

    const handleComplete = () => {
        if (!role || !name) return;
        demoLogin(name, role);
        navigate('/dashboard');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#F1F5F9' }}>
            {/* Simple Website Header */}
            <header style={{ padding: '2rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', borderBottom: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#2B6BF3', color: 'white', padding: '8px', borderRadius: '0.75rem' }}>
                        <Activity size={24} />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#111827' }}>PACU Monitor</span>
                </div>
                <div style={{ color: '#64748B', fontSize: '0.9rem', fontWeight: 600 }}>System Configuration Profile</div>
            </header>

            <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem' }}>
                <div style={{ width: '100%', maxWidth: '1000px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#111827', marginBottom: '1rem' }}>Configure Your Session</h1>
                        <p style={{ fontSize: '1.25rem', color: '#64748B', maxWidth: '600px', margin: '0 auto' }}>
                            Select your clinical role and provide your name to personalize your monitoring workspace.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                        <RoleWebsiteCard
                            active={role === 'NURSE'}
                            onClick={() => setRole('NURSE')}
                            icon={<User size={40} />}
                            title="Clinical Nurse"
                            description="Full access to patient registration, vital recordings, and bedside task management."
                        />
                        <RoleWebsiteCard
                            active={role === 'DOCTOR'}
                            onClick={() => setRole('DOCTOR')}
                            icon={<Stethoscope size={40} />}
                            title="Physician / Doctor"
                            description="Advanced monitoring, clinical oversight, instruction issuance, and alert review."
                        />
                    </div>

                    <div style={{ backgroundColor: 'white', padding: '3rem', borderRadius: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ width: '100%', maxWidth: '500px' }}>
                            <label style={{ display: 'block', fontSize: '1rem', fontWeight: 700, color: '#334155', marginBottom: '1rem', textAlign: 'center' }}>Enter Your Full Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Dr. Julian Harrison or Nurse Anna"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '1.25rem 1.5rem',
                                    borderRadius: '1rem',
                                    border: '1.5px solid #E2E8F0',
                                    fontSize: '1.1rem',
                                    textAlign: 'center',
                                    marginBottom: '2rem',
                                    outlineColor: '#2B6BF3'
                                }}
                            />
                            <button
                                onClick={handleComplete}
                                disabled={!role || !name}
                                style={{
                                    width: '100%',
                                    padding: '1.25rem',
                                    backgroundColor: '#2B6BF3',
                                    color: 'white',
                                    borderRadius: '1rem',
                                    fontSize: '1.1rem',
                                    fontWeight: 700,
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '1rem',
                                    cursor: (role && name) ? 'pointer' : 'not-allowed',
                                    opacity: (role && name) ? 1 : 0.6,
                                    boxShadow: '0 10px 25px rgba(43, 107, 243, 0.3)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <CheckCircle2 size={24} />
                                Start Clinical Session
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <footer style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.9rem' }}>
                Secure Clinical Session  •  v1.2.0-Production
            </footer>
        </div>
    );
};

const RoleWebsiteCard = ({ active, onClick, icon, title, description }: any) => (
    <div
        onClick={onClick}
        style={{
            backgroundColor: 'white',
            padding: '2.5rem',
            borderRadius: '1.5rem',
            border: `3px solid ${active ? '#2B6BF3' : 'transparent'}`,
            boxShadow: active ? '0 15px 35px rgba(43, 107, 243, 0.15)' : '0 4px 15px rgba(0,0,0,0.03)',
            cursor: 'pointer',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
        }}>
        <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '1.25rem',
            backgroundColor: active ? '#2B6BF3' : '#F1F5F9',
            color: active ? 'white' : '#64748B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '2rem',
            transition: 'all 0.3s'
        }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>{title}</h3>
        <p style={{ fontSize: '1rem', color: '#64748B', lineHeight: 1.6 }}>{description}</p>

        {active && (
            <div style={{ marginTop: 'auto', paddingTop: '1.5rem', color: '#2B6BF3', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                Role Selected <ChevronRight size={18} />
            </div>
        )}
    </div>
);

export default RoleSelection;
