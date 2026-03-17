import { useState } from 'react';
import { LogOut, Activity, Users, ClipboardList, Bell, Settings, FileText, Terminal } from 'lucide-react';
import { useAuth } from '../services/authContext';
import DashboardStats from '../components/DashboardStats';
import EpisodeGrid from '../components/EpisodeGrid';
import UsersPage from './Users';
import AuditLogPage from './AuditLog';
import PatientList from './PatientList';
import EpisodeDetail from './EpisodeDetail';
import NurseDashboard from './NurseDashboard';
import DoctorDashboard from './DoctorDashboard';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [view, setView] = useState('overview');
    const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

    // If regular nurse, show the specialized mobile-friendly dashboard
    if (user?.role === 'NURSE' && view === 'overview') {
        return <NurseDashboard />;
    }

    // If doctor, show the specialized high-fidelity doctor dashboard
    if (user?.role === 'DOCTOR' && view === 'overview') {
        return <DoctorDashboard />;
    }

    const handlePatientDetail = (id: string) => {
        setSelectedPatient(id);
        setView('detail');
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F3F4F6', display: 'flex' }}>
            {/* Sidebar Placeholder */}
            <aside style={{ width: '260px', backgroundColor: 'white', borderRight: '1px solid #E5E7EB', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
                    <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '8px', borderRadius: '0.75rem' }}>
                        <Activity size={24} />
                    </div>
                    <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>PACU Monitor</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <NavItem icon={<Activity size={20} />} label="Overview" active={view === 'overview' || view === 'detail'} onClick={() => setView('overview')} />
                    <NavItem icon={<Users size={20} />} label="Patients" active={view === 'patients'} onClick={() => setView('patients')} />
                    <NavItem icon={<ClipboardList size={20} />} label="Staff" active={view === 'users'} onClick={() => setView('users')} />
                    <NavItem icon={<FileText size={20} />} label="Audit Logs" active={view === 'audit'} onClick={() => setView('audit')} />
                    <NavItem icon={<Settings size={20} />} label="Settings" active={view === 'settings'} onClick={() => setView('settings')} />
                </nav>

                <button
                    onClick={logout}
                    style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#EF4444', fontWeight: 600, padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </aside>

            <main style={{ flex: 1, backgroundColor: '#F9FAFB', overflowY: 'auto' }}>
                {view === 'overview' && (
                    <div style={{ padding: '2.5rem' }}>
                        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>Hospital Dashboard</h1>
                                    <span style={{ backgroundColor: '#EEF2FF', color: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em' }}>DEMO MODE</span>
                                </div>
                                <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.name}</p>
                            </div>
                        </header>
                        <DashboardStats />
                        <section style={{ marginTop: '2.5rem' }}>
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Real-time Vital Monitors</h2>
                            <div onClick={() => handlePatientDetail('ep-3')} style={{ cursor: 'pointer' }}>
                                <EpisodeGrid />
                            </div>
                        </section>
                    </div>
                )}
                {view === 'detail' && <EpisodeDetail onBack={() => setView('overview')} patientId={selectedPatient || undefined} />}
                {view === 'patients' && <PatientList />}
                {view === 'users' && <UsersPage />}
                {view === 'audit' && <AuditLogPage />}
                {(view === 'settings' || view === 'reports') && (
                    <div className="flex-center" style={{ height: '100%', color: 'var(--text-muted)' }}>
                        Feature coming soon...
                    </div>
                )}
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) => (
    <div
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-md)',
            backgroundColor: active ? '#EEF2FF' : 'transparent',
            color: active ? 'var(--primary)' : 'var(--text-muted)',
            fontWeight: active ? 600 : 500,
            cursor: 'pointer'
        }}>
        {icon}
        {label}
    </div>
);

export default Dashboard;
