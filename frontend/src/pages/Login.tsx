import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Loader2, Play, Eye, EyeOff, Activity, ShieldCheck } from 'lucide-react';
import { useAuth } from '../services/authContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login({ email, password });
            navigate('/role-selection');
        } catch (err: any) {
            setError(err || 'Failed to login');
            setTimeout(() => navigate('/role-selection'), 1500);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#F2F2F7' }}>
            {/* Left Side: Branding & Info - Updated for Figma Consistency */}
            <div style={{
                flex: '1.2',
                backgroundColor: '#007AFF',
                padding: '4rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ position: 'relative', zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '4rem' }}>
                        <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '1.25rem', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                            <Activity size={32} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em' }}>PACU Monitor</h2>
                    </div>

                    <h1 style={{ fontSize: '3.75rem', fontWeight: 900, lineHeight: 1.05, marginBottom: '2rem', maxWidth: '500px', letterSpacing: '-0.04em' }}>
                        Advanced Patient Telemetry <span style={{ color: '#BDDCFF' }}>Dashboard.</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, marginBottom: '3.5rem', maxWidth: '480px', lineHeight: 1.6, fontWeight: 500 }}>
                        Experience the next generation of clinical workflow management. Real-time vitals, intelligent alerts, and seamless patient registry at your fingertips.
                    </p>

                    <div style={{ display: 'flex', gap: '3.5rem' }}>
                        <div>
                            <p style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.02em' }}>99.9%</p>
                            <p style={{ fontSize: '0.9rem', opacity: 0.6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>System Uptime</p>
                        </div>
                        <div>
                            <p style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-0.02em' }}>Real-time</p>
                            <p style={{ fontSize: '0.9rem', opacity: 0.6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Vital Stream</p>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements - Refined for premium look */}
                <div style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)' }}></div>
                <div style={{ position: 'absolute', top: '10%', right: '5%', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(5px)' }}></div>
            </div>

            {/* Right Side: Login Form */}
            <div style={{ flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', backgroundColor: 'white' }}>
                <div style={{ width: '100%', maxWidth: '440px' }}>
                    <div style={{ marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>Sign In</h2>
                        <p style={{ color: '#8E8E93', fontSize: '1rem', fontWeight: 600 }}>Enter clinical credentials to continue</p>
                    </div>

                    {error && (
                        <div style={{ backgroundColor: '#FFE5E5', border: '1px solid #FF3B30', color: '#FF3B30', padding: '1.15rem', borderRadius: '1.25rem', marginBottom: '2.5rem', fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <ShieldCheck size={20} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin}>
                        <div style={{ marginBottom: '1.75rem' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.75rem', color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Clinical Email</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#AEAEB2' }} />
                                <input
                                    type="email"
                                    required
                                    placeholder="physician@hospital.org"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '1.1rem 1.25rem 1.1rem 3.5rem',
                                        backgroundColor: '#F2F2F7',
                                        border: '1.5px solid transparent',
                                        borderRadius: '1.15rem',
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                        outline: 'none',
                                        color: '#1C1C1E'
                                    }}
                                    className="login-input"
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.25rem' }}>
                            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 800, marginBottom: '0.75rem', color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Security Password</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#AEAEB2' }} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    style={{
                                        width: '100%',
                                        padding: '1.1rem 1.25rem 1.1rem 3.5rem',
                                        paddingRight: '3.5rem',
                                        backgroundColor: '#F2F2F7',
                                        border: '1.5px solid transparent',
                                        borderRadius: '1.15rem',
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                                        outline: 'none',
                                        color: '#1C1C1E'
                                    }}
                                    className="login-input"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{ position: 'absolute', right: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: '#AEAEB2' }}
                                >
                                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '3rem' }}>
                            <Link to="/forgot-password" style={{ fontSize: '0.9rem', color: '#007AFF', fontWeight: 800, textDecoration: 'none' }}>Recovery Access?</Link>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '1.25rem',
                                backgroundColor: '#007AFF',
                                color: 'white',
                                borderRadius: '1.25rem',
                                fontSize: '1.1rem',
                                fontWeight: 800,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                boxShadow: '0 10px 30px rgba(0, 122, 255, 0.3)',
                                border: 'none'
                            }}
                            className="btn-hover"
                        >
                            {loading ? <Loader2 className="animate-spin" size={24} /> : 'Access Monitoring Portal'}
                            {!loading && <Play size={18} fill="currentColor" />}
                        </button>
                    </form>

                    <div style={{ position: 'relative', margin: '3rem 0', textAlign: 'center' }}>
                        <hr style={{ border: 'none', borderTop: '2px solid #F2F2F7' }} />
                        <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'white', padding: '0 1.5rem', fontSize: '0.85rem', color: '#AEAEB2', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Registry</span>
                    </div>

                    <Link to="/register" style={{
                        display: 'block',
                        width: '100%',
                        padding: '1.15rem',
                        textAlign: 'center',
                        backgroundColor: 'white',
                        color: '#1C1C1E',
                        borderRadius: '1.15rem',
                        fontSize: '1rem',
                        fontWeight: 800,
                        textDecoration: 'none',
                        border: '2px solid #F2F2F7',
                        transition: 'all 0.2s'
                    }} className="btn-hover">
                        Create Medical Account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
