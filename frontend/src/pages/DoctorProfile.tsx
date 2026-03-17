import React from 'react';
import {
    Bell,
    Shield,
    HelpCircle,
    Settings,
    LogOut,
    ChevronRight,
    ArrowLeft,
    User
} from 'lucide-react';
import { useAuth } from '../services/authContext';

const DoctorProfile = ({ onBack }: { onBack: () => void }) => {
    const { user, logout } = useAuth();
    const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'DB';

    return (
        <div style={{
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '2.5rem'
        }}>
            {/* Header */}
            <header style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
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
                <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#1C1C1E', letterSpacing: '-0.03em' }}>Settings</h1>
            </header>

            {/* Profile Hero Card */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '2.5rem',
                padding: '4rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid #E5E5EA'
            }}>
                <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    backgroundColor: '#F2F2F7',
                    color: '#007AFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '2.5rem',
                    marginBottom: '1.5rem',
                    border: '4px solid white',
                    boxShadow: '0 8px 20px rgba(0, 122, 255, 0.15)'
                }}>
                    {initials}
                </div>

                <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>
                    Dr. {user?.name}
                </h2>

                <div style={{
                    backgroundColor: 'rgba(0, 122, 255, 0.1)',
                    color: '#007AFF',
                    padding: '8px 20px',
                    borderRadius: '2rem',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    marginBottom: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                }}>
                    Physician Specialist
                </div>

                <p style={{ color: '#8E8E93', fontSize: '1.1rem', fontWeight: 600 }}>Post-Anesthesia Care Unit (PACU)</p>
            </div>

            {/* Menu Sections */}
            <div style={{
                backgroundColor: 'white',
                borderRadius: '2.5rem',
                padding: '0.5rem',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid #E5E5EA',
                overflow: 'hidden'
            }}>
                <MenuItem
                    icon={<Bell size={22} />}
                    title="Alert Notifications"
                    desc="Push & visual telemetry preferences"
                    bgColor="#F2F2F7"
                    iconColor="#007AFF"
                />
                <MenuItem
                    icon={<Shield size={22} />}
                    title="Security Bio-Access"
                    desc="Authentication & privacy control"
                    bgColor="#F2F2F7"
                    iconColor="#007AFF"
                />
                <MenuItem
                    icon={<HelpCircle size={22} />}
                    title="Clinical Support"
                    desc="System documentation & protocols"
                    bgColor="#F2F2F7"
                    iconColor="#007AFF"
                />
                <MenuItem
                    icon={<Settings size={22} />}
                    title="Interface Preferences"
                    desc="Display mode & data density"
                    bgColor="#F2F2F7"
                    iconColor="#007AFF"
                    isLast
                />
            </div>

            {/* Logout Button */}
            <button
                onClick={logout}
                style={{
                    width: '100%',
                    padding: '1.5rem',
                    backgroundColor: '#FFE5E5',
                    color: '#FF3B30',
                    border: 'none',
                    borderRadius: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    marginTop: '1rem'
                }}
                className="btn-hover"
            >
                <LogOut size={22} />
                Terminate Session
            </button>

            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <p style={{ color: '#94A3B8', fontSize: '0.85rem', fontWeight: 600 }}>PACU Monitor v1.0.0</p>
            </div>
        </div>
    );
};

interface MenuItemProps {
    icon: React.ReactNode;
    title: string;
    desc: string;
    bgColor: string;
    iconColor: string;
    isLast?: boolean;
}

const MenuItem = ({ icon, title, desc, bgColor, iconColor, isLast }: MenuItemProps) => (
    <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '2rem',
        borderBottom: isLast ? 'none' : '1px solid #F2F2F7',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        borderRadius: isLast ? '0 0 2rem 2rem' : 'none'
    }} className="btn-hover">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '1.15rem',
                backgroundColor: bgColor,
                color: iconColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {icon}
            </div>
            <div>
                <h4 style={{ fontWeight: 800, color: '#1C1C1E', fontSize: '1.1rem', marginBottom: '0.25rem', letterSpacing: '-0.01em' }}>{title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#8E8E93', fontWeight: 600 }}>{desc}</p>
            </div>
        </div>
        <ChevronRight size={22} color="#AEAEB2" />
    </div>
);

export default DoctorProfile;
