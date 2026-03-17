import React, { useState } from 'react';
import {
    Bell,
    Search,
    Activity,
    ClipboardList,
    AlertTriangle,
    Users,
    UserCircle,
    LogOut,
    ChevronRight,
    LayoutDashboard,
    Home,
    User,
    LifeBuoy
} from 'lucide-react';
import { useAuth } from '../services/authContext';
import FindPatient from './FindPatient';
import DoctorAlerts from './DoctorAlerts';
import DoctorProfile from './DoctorProfile';
import HelpSupport from './HelpSupport';
import PatientDetails from './PatientDetails';
import PatientList from './PatientList';
import IssueInstruction from './IssueInstruction';
import InstructionSuccess from './InstructionSuccess';
import PatientHistory from './PatientHistory';
import VitalsMonitor from '../components/VitalsMonitor';

// --- Sub-components ---

const SidebarItem = ({ icon, label, active = false, badge, onClick }: any) => (
    <div
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1rem',
            borderRadius: '1rem',
            backgroundColor: active ? 'rgba(0, 122, 255, 0.15)' : 'transparent',
            color: active ? '#007AFF' : '#8E8E93',
            fontWeight: active ? 700 : 500,
            cursor: 'pointer',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
        className="btn-hover"
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {icon}
            <span style={{ fontSize: '0.95rem' }}>{label}</span>
        </div>
        {badge && (
            <span style={{ backgroundColor: '#FF3B30', color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '2px 8px', borderRadius: '6px' }}>{badge}</span>
        )}
    </div>
);

const DoctorDashboard = () => {
    const { user, logout } = useAuth();
    const [view, setView] = useState('overview');
    const [selectedPatient, setSelectedPatient] = useState<any>(null);
    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'DB';

    const handlePatientClick = (patient: any) => {
        setSelectedPatient(patient);
        setView('patient-details');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#F2F2F7' }}>
            {/* Sidebar - Consistent with Figma and PACU Website theme */}
            <aside style={{ width: '280px', backgroundColor: '#1C1C1E', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', color: 'white', boxShadow: '4px 0 10px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3.5rem', padding: '0 0.5rem' }}>
                    <div style={{ backgroundColor: '#007AFF', color: 'white', padding: '8px', borderRadius: '0.85rem', boxShadow: '0 4px 12px rgba(0, 122, 255, 0.3)' }}>
                        <Activity size={24} />
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'white' }}>PACU Monitor</span>
                </div>

                <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <SidebarItem icon={<Home size={20} />} label="Home" active={view === 'overview'} onClick={() => setView('overview')} />
                    <SidebarItem icon={<Users size={20} />} label="Patients" active={view === 'patient-list'} onClick={() => setView('patient-list')} />
                    <SidebarItem icon={<Bell size={20} />} label="Alerts" active={view === 'alerts'} badge="1" onClick={() => setView('alerts')} />
                    <SidebarItem icon={<UserCircle size={20} />} label="Profile" active={view === 'profile'} onClick={() => setView('profile')} />
                    <SidebarItem icon={<LifeBuoy size={20} />} label="Help & Support" active={view === 'help-support'} onClick={() => setView('help-support')} />
                </nav>

                <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
                    <div
                        onClick={() => setView('profile')}
                        style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', padding: '0 0.5rem', cursor: 'pointer' }}
                    >
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#007AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                            {initials}
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <p style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>Dr. {user?.name}</p>
                            <p style={{ fontSize: '0.7rem', opacity: 0.5, fontWeight: 500 }}>Medical Staff</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#FF453A', fontWeight: 600, padding: '0.85rem 1rem', borderRadius: '1rem', border: 'none', backgroundColor: 'rgba(255, 69, 58, 0.1)', cursor: 'pointer', transition: 'all 0.2s' }}
                    >
                        <LogOut size={18} /> Exit Session
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto' }}>
                {view === 'find-patient' ? (
                    <FindPatient onBack={() => setView('overview')} />
                ) : view === 'patient-list' ? (
                    <PatientList onBack={() => setView('overview')} />
                ) : view === 'alerts' ? (
                    <DoctorAlerts onBack={() => setView('overview')} />
                ) : view === 'profile' ? (
                    <DoctorProfile onBack={() => setView('overview')} />
                ) : view === 'help-support' ? (
                    <HelpSupport onBack={() => setView('overview')} />
                ) : view === 'patient-details' ? (
                    <PatientDetails
                        isDoctor={true}
                        patient={selectedPatient}
                        vitals={null}
                        onBack={() => setView('overview')}
                        onIssueInstruction={() => setView('issue-instruction')}
                        onViewHistory={() => setView('patient-history')}
                    />
                ) : view === 'issue-instruction' ? (
                    <IssueInstruction
                        patient={selectedPatient}
                        onBack={() => setView('patient-details')}
                        onSubmit={() => setView('instruction-success')}
                    />
                ) : view === 'instruction-success' ? (
                    <InstructionSuccess
                        patient={selectedPatient}
                        onViewAll={() => setView('overview')}
                        onIssueAnother={() => setView('issue-instruction')}
                        onBackToPatient={() => setView('patient-details')}
                    />
                ) : view === 'patient-history' ? (
                    <PatientHistory
                        patient={selectedPatient}
                        onBack={() => setView('patient-details')}
                    />
                ) : (
                    <>
                        {/* Header Aligning to Figma 900 weight */}
                        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#E5F1FF', color: '#007AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem', border: '2px solid white', boxShadow: 'var(--shadow-premium)' }}>
                                    {initials}
                                </div>
                                <div>
                                    <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.25rem', letterSpacing: '-0.03em' }}>
                                        Welcome, Dr. {user?.name?.split(' ')[1] || user?.name}
                                    </h1>
                                    <p style={{ color: '#8E8E93', fontSize: '1rem', fontWeight: 600 }}>Doctor • PACU Unit</p>
                                </div>
                            </div>
                            <div style={{ position: 'relative', cursor: 'pointer' }}>
                                <div style={{ padding: '0.85rem', backgroundColor: 'white', borderRadius: '1.25rem', border: '1px solid #E5E5EA', boxShadow: 'var(--shadow-premium)' }} className="btn-hover">
                                    <Bell size={24} color="#8E8E93" />
                                </div>
                                <span style={{ position: 'absolute', top: '-5px', right: '-5px', backgroundColor: '#FF3B30', color: 'white', fontSize: '0.7rem', fontWeight: 700, width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2.5px solid white' }}>
                                    1
                                </span>
                            </div>
                        </header>

                        {/* Quick Actions Section */}
                        <section style={{ marginBottom: '4rem' }}>
                            <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.5rem' }}>Quick Actions</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                                <ActionCard
                                    onClick={() => setView('find-patient')}
                                    icon={<Search size={22} />}
                                    title="Find Patient"
                                    desc="Search by name or ID"
                                    color="#E5F1FF"
                                    iconColor="#007AFF"
                                />
                                <ActionCard
                                    onClick={() => setView('alerts')}
                                    icon={<AlertTriangle size={22} />}
                                    title="Recent Alerts"
                                    desc="1 priority alerts"
                                    color="#FFF2F2"
                                    iconColor="#FF3B30"
                                />
                                <ActionCard
                                    onClick={() => setView('find-patient')}
                                    icon={<ClipboardList size={22} />}
                                    title="Instructions"
                                    desc="Manage care orders"
                                    color="#F5F3FF"
                                    iconColor="#7C3AED"
                                />
                            </div>
                        </section>

                        {/* Vitals Monitor Section - Premium Dark Frame from Figma */}
                        <section style={{ marginBottom: '4rem' }}>
                            <VitalsMonitor />
                        </section>

                        {/* Recent Patients Section */}
                        <section>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h2 style={{ fontSize: '1rem', fontWeight: 800, color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Recent Patients</h2>
                                <button style={{ fontSize: '0.85rem', fontWeight: 700, color: '#007AFF', border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>View All Registry</button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div onClick={() => handlePatientClick({ name: 'bb', id: 'PAT-8789', diagnosis: 'Monitoring', age: '22', gender: 'Female' })} style={{ cursor: 'pointer' }}>
                                    <PatientRow name="bb" id="PAT-8789" diagnosis="General Recovery" status="Monitoring" statusColor="#FFECB3" textColor="#856404" />
                                </div>
                                <div onClick={() => handlePatientClick({ name: 'James Wilson', id: 'PAT-1002', diagnosis: 'Total Knee Replacement', age: '68', gender: 'Male' })} style={{ cursor: 'pointer' }}>
                                    <PatientRow name="James Wilson" id="PAT-1002" diagnosis="Post-Op Recovery" status="Stable" statusColor="#D4F7E7" textColor="#0D9488" />
                                </div>
                                <div onClick={() => handlePatientClick({ name: 'Emily Chen', id: 'PAT-1003', diagnosis: 'Appendectomy', age: '29', gender: 'Female' })} style={{ cursor: 'pointer' }}>
                                    <PatientRow name="Emily Chen" id="PAT-1003" diagnosis="Critical Care" status="Critical" statusColor="#FFE5E5" textColor="#E11D48" />
                                </div>
                                <div onClick={() => handlePatientClick({ name: 'Robert Johnson', id: 'PAT-1004', diagnosis: 'Cardiac Catheterization', age: '54', gender: 'Male' })} style={{ cursor: 'pointer' }}>
                                    <PatientRow name="Robert Johnson" id="PAT-1004" diagnosis="Regular Monitoring" status="Monitoring" statusColor="#FFECB3" textColor="#856404" />
                                </div>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
};

const ActionCard = ({ icon, title, desc, color, iconColor, onClick }: any) => (
    <div
        onClick={onClick}
        style={{
            padding: '2rem',
            backgroundColor: 'white',
            borderRadius: '1.75rem',
            boxShadow: 'var(--shadow-premium)',
            border: '1px solid #F2F2F7',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            cursor: 'pointer',
            transition: 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        className="btn-hover"
    >
        <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '1rem',
            backgroundColor: color,
            color: iconColor,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.03)'
        }}>
            {icon}
        </div>
        <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1C1E', marginBottom: '0.35rem', letterSpacing: '-0.01em' }}>{title}</h3>
            <p style={{ fontSize: '0.85rem', color: '#8E8E93', fontWeight: 600 }}>{desc}</p>
        </div>
    </div>
);

const PatientRow = ({ name, id, diagnosis, status, statusColor, textColor }: any) => {
    const initials = name.split(' ').map((n: any) => n[0]).join('').toUpperCase();
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem 1.75rem',
            backgroundColor: 'white',
            borderRadius: '1.25rem',
            border: '1px solid #F2F2F7',
            boxShadow: '0 2px 8px rgba(0,0,0,0.01)'
        }} className="btn-hover">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '50%', backgroundColor: '#F2F2F7', color: '#007AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.95rem', border: '2px solid white', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
                    {initials}
                </div>
                <div>
                    <h4 style={{ fontWeight: 800, color: '#1C1C1E', fontSize: '1.05rem', marginBottom: '0.15rem' }}>{name}</h4>
                    <p style={{ fontSize: '0.8rem', color: '#8E8E93', fontWeight: 600 }}>{id}  •  {diagnosis}</p>
                </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span style={{
                    backgroundColor: statusColor,
                    color: textColor,
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    padding: '8px 16px',
                    borderRadius: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase'
                }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: textColor }}></span>
                    {status}
                </span>
                <ChevronRight size={20} color="#AEAEB2" />
            </div>
        </div>
    );
};

export default DoctorDashboard;
