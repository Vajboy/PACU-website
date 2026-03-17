import React, { useState } from 'react';
import {
  Bell,
  UserPlus,
  Activity,
  ClipboardList,
  Share2,
  ChevronRight,
  Users,
  LogOut,
  Search,
  Plus,
  Clock,
  LayoutDashboard,
  LifeBuoy
} from 'lucide-react';
import { useAuth } from '../services/authContext';
import RegisterPatient from './RegisterPatient';
import RegistrationSuccess from './RegistrationSuccess';
import EnterVitals from './EnterVitals';
import VitalsSuccess from './VitalsSuccess';
import PatientDetails from './PatientDetails';
import HelpCenter from './HelpSupport';
import PatientList from './PatientList';
import DoctorAlerts from './DoctorAlerts';
import PatientHistory from './PatientHistory';

// --- Sub-components ---

const SidebarItem = ({ icon, label, active = false, badge, onClick }: any) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1rem',
      borderRadius: '0.75rem',
      backgroundColor: active ? 'rgba(0, 122, 255, 0.15)' : 'transparent',
      color: active ? '#007AFF' : '#94A3B8',
      fontWeight: active ? 800 : 500,
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
    className="btn-hover"
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      {icon}
      <span style={{ fontSize: '0.95rem' }}>{label}</span>
    </div>
    {badge && (
      <span style={{ backgroundColor: '#FF3B30', color: 'white', fontSize: '0.7rem', fontWeight: 900, padding: '2px 8px', borderRadius: '6px' }}>{badge}</span>
    )}
  </div>
);

const DashboardLayout = ({ children, view, setView, user, logout, initials }: any) => (
  <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#F2F2F7' }}>
    <aside style={{ width: '280px', backgroundColor: '#1C1C1E', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', color: 'white', boxShadow: '4px 0 10px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3.5rem', padding: '0 0.5rem' }}>
        <div style={{ backgroundColor: '#007AFF', color: 'white', padding: '8px', borderRadius: '0.75rem' }}>
          <Activity size={24} />
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em', color: 'white' }}>PACU Monitor</span>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={view === 'overview'} onClick={() => setView('overview')} />
        <SidebarItem icon={<Users size={20} />} label="My Patients" active={view === 'patient-list'} onClick={() => setView('patient-list')} />
        <SidebarItem icon={<ClipboardList size={20} />} label="Instructions" active={view === 'alerts'} badge="3" onClick={() => setView('alerts')} />
        <SidebarItem icon={<Bell size={20} />} label="Critical Alerts" active={view === 'alerts'} badge="1" onClick={() => setView('alerts')} />
        <SidebarItem icon={<Activity size={20} />} label="Vitals Log" active={view === 'vitals-log'} onClick={() => setView('vitals-log')} />
        <SidebarItem icon={<LifeBuoy size={20} />} label="Help & Support" active={view === 'help-support'} onClick={() => setView('help-support')} />
      </nav>

      <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', padding: '0 0.5rem', cursor: 'pointer' }} onClick={() => setView('help-support')}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#007AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
            {initials}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{user?.name}</p>
            <p style={{ fontSize: '0.7rem', opacity: 0.6 }}>Nursing Staff</p>
          </div>
        </div>
        <button
          onClick={logout}
          style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#FF3B30', fontWeight: 700, padding: '0.75rem 1rem', borderRadius: '1rem', border: 'none', backgroundColor: 'rgba(255, 59, 48, 0.1)', cursor: 'pointer', transition: 'all 0.2s' }}
        >
          <LogOut size={18} /> Exit Session
        </button>
      </div>
    </aside>
    <main style={{ flex: 1, padding: '3rem 4rem', overflowY: 'auto' }}>
      {children}
    </main>
  </div>
);

const ActionCardWeb = ({ icon, title, desc, color, iconColor, onClick }: any) => (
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
      alignItems: 'flex-start',
      cursor: 'pointer'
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
      marginBottom: '1.5rem'
    }}>
      {icon}
    </div>
    <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1C1E', marginBottom: '0.5rem', letterSpacing: '-0.01em' }}>{title}</h3>
    <p style={{ fontSize: '0.85rem', color: '#8E8E93', fontWeight: 600, lineHeight: 1.5 }}>{desc}</p>
  </div>
);

const PatientRowWeb = ({ name, id, diagnosis, status, statusColor, textColor, bed }: any) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 0', borderBottom: '1px solid #F2F2F7' }} className="btn-hover">
    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: 1 }}>
      <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F2F2F7', color: '#007AFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.9rem' }}>
        {name.split(' ').map((n: any) => n[0]).join('')}
      </div>
      <div>
        <h4 style={{ fontWeight: 800, color: '#1C1C1E', fontSize: '1rem' }}>{name}</h4>
        <p style={{ fontSize: '0.8rem', color: '#8E8E93', fontWeight: 500 }}>{id} • {diagnosis}</p>
      </div>
    </div>
    <div style={{ flex: '0.5', textAlign: 'center' }}>
      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#007AFF', backgroundColor: 'rgba(0, 122, 255, 0.1)', padding: '4px 12px', borderRadius: '8px' }}>Bed {bed}</span>
    </div>
    <div style={{ flex: '0.5', textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem' }}>
      <span style={{
        backgroundColor: statusColor,
        color: textColor,
        fontSize: '0.725rem',
        fontWeight: 800,
        padding: '6px 12px',
        borderRadius: '2rem',
        textTransform: 'uppercase',
        letterSpacing: '0.02em',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: textColor }}></span>{status}
      </span>
      <ChevronRight size={20} color="#AEAEB2" />
    </div>
  </div>
);

const InstructionCardWeb = ({ name, text, time, priority }: any) => (
  <div style={{
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '1.5rem',
    border: `1px solid ${priority === 'HIGH' ? '#FFE5E5' : '#F2F2F7'}`,
    borderLeft: `5px solid ${priority === 'HIGH' ? '#FF3B30' : '#FFCC00'}`,
    boxShadow: 'var(--shadow-premium)'
  }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
      <h4 style={{ fontWeight: 800, fontSize: '0.95rem', color: '#1C1C1E' }}>{name}</h4>
      <div style={{ color: priority === 'HIGH' ? '#FF3B30' : '#FF9500', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 800 }}>
        <Clock size={14} /> {time}
      </div>
    </div>
    <p style={{ fontSize: '0.85rem', color: '#8E8E93', fontWeight: 600, lineHeight: 1.5 }}>{text}</p>
  </div>
);

// --- Main component ---

const NurseDashboard = () => {
  const { user, logout } = useAuth();
  const [view, setView] = useState('overview'); // 'overview' | 'register' | 'success' | 'vitals' | 'vitals_success' | 'patient_details' | 'help-support' | 'patient-list' | 'alerts' | 'vitals-log'
  const [currentPatient, setCurrentPatient] = useState<any>(null);
  const [currentVitals, setCurrentVitals] = useState<any>(null);
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'NA';

  const handleRegisterComplete = (data: any) => {
    setCurrentPatient(data);
    setView('success');
  };

  const handleVitalsSave = (data: any) => {
    setCurrentVitals(data);
    setView('vitals_success');
  };

  const handlePatientClick = (patient: any) => {
    setCurrentPatient(patient);
    setView('patient_details');
  };

  return (
    <DashboardLayout view={view} setView={setView} user={user} logout={logout} initials={initials}>
      {view === 'register' ? (
        <RegisterPatient onBack={() => setView('overview')} onSubmit={handleRegisterComplete} />
      ) : view === 'success' ? (
        <RegistrationSuccess
          patientData={currentPatient}
          onEnterVitals={() => setView('vitals')}
          onViewDetails={() => setView('overview')}
          onRegisterAnother={() => setView('register')}
        />
      ) : view === 'vitals' ? (
        <EnterVitals
          patientName={currentPatient?.name || 'Patient'}
          patientId="PAT-7497"
          onBack={() => (currentPatient ? setView('success') : setView('overview'))}
          onSave={handleVitalsSave}
        />
      ) : view === 'vitals_success' ? (
        <VitalsSuccess
          patientName={currentPatient?.name || 'Patient'}
          onViewPatient={() => setView('patient_details')}
          onRecordNew={() => setView('vitals')}
        />
      ) : view === 'patient_details' ? (
        <PatientDetails
          patient={currentPatient}
          vitals={currentVitals}
          onBack={() => setView('overview')}
          onEnterVitals={() => setView('vitals')}
        />
      ) : view === 'help-support' ? (
        <HelpCenter onBack={() => setView('overview')} />
      ) : view === 'patient-list' ? (
        <PatientList onBack={() => setView('overview')} />
      ) : view === 'alerts' ? (
        <DoctorAlerts onBack={() => setView('overview')} />
      ) : view === 'vitals-log' ? (
        <PatientHistory patient={currentPatient || { name: 'Select Patient' }} onBack={() => setView('overview')} />
      ) : (
        <>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
            <div>
              <h1 style={{ fontSize: '2.25rem', fontWeight: 900, color: '#1C1C1E', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>Workplace Overview</h1>
              <p style={{ color: '#8E8E93', fontSize: '1.1rem', fontWeight: 600 }}>Signed in as <span style={{ color: '#007AFF', fontWeight: 800 }}>{user?.name}</span></p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#8E8E93' }} />
                <input
                  type="text"
                  placeholder="Search patients..."
                  style={{ padding: '1rem 1rem 1rem 3rem', borderRadius: '1.25rem', border: '1px solid #E5E5EA', width: '320px', outlineColor: '#007AFF', fontSize: '0.95rem', fontWeight: 500, boxShadow: 'var(--shadow-premium)' }}
                />
              </div>
              <button
                onClick={() => setView('register')}
                style={{ backgroundColor: '#007AFF', color: 'white', padding: '0.75rem 1.75rem', borderRadius: '1.25rem', border: 'none', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem', boxShadow: '0 8px 16px rgba(0, 122, 255, 0.25)', cursor: 'pointer' }}
                className="btn-hover"
              >
                <Plus size={22} /> Register Patient
              </button>
            </div>
          </header>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3.5rem' }}>
            <ActionCardWeb
              onClick={() => setView('register')}
              icon={<UserPlus size={24} />}
              title="New Registration"
              desc="Admit new patient to unit"
              color="rgba(52, 199, 89, 0.1)"
              iconColor="#34C759"
            />
            <ActionCardWeb onClick={() => setView('vitals')} icon={<Activity size={24} />} title="Enter Vitals" desc="Record real-time signs" color="rgba(0, 122, 255, 0.1)" iconColor="#007AFF" />
            <ActionCardWeb onClick={() => setView('alerts')} icon={<ClipboardList size={24} />} title="Clinical Orders" desc="Review doctor instructions" color="rgba(175, 82, 222, 0.1)" iconColor="#AF52DE" />
            <ActionCardWeb onClick={() => setView('help-support')} icon={<Share2 size={24} />} title="Nurse Handover" desc="Transfer ward responsibilities" color="rgba(255, 149, 0, 0.1)" iconColor="#FF9500" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '3rem' }}>
            {/* Left Panel: Recent Patients */}
            <section>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Active Ward Patients</h2>
                <button onClick={() => setView('patient-list')} style={{ fontSize: '0.9rem', fontWeight: 700, color: '#007AFF', border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}>View Full Patient List</button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', backgroundColor: 'white', padding: '2rem', borderRadius: '2.5rem', boxShadow: 'var(--shadow-premium)', border: '1px solid #E5E5EA' }}>
                <div onClick={() => handlePatientClick({ name: 'Maria Santos', id: 'PAT-1001', diagnosis: 'Laparoscopic Cholecystectomy', status: 'Monitoring', statusColor: '#FFF8E1', textColor: '#FF9500', bed: 'B-201' })} style={{ cursor: 'pointer' }}>
                  <PatientRowWeb name="Maria Santos" id="PAT-1001" diagnosis="Laparoscopic Cholecystectomy" status="Monitoring" statusColor="#FFF8E1" textColor="#FF9500" bed="B-201" />
                </div>
                <div onClick={() => handlePatientClick({ name: 'James Wilson', id: 'PAT-1002', diagnosis: 'Total Knee Replacement', status: 'Stable', statusColor: '#E8F5E9', textColor: '#34C759', bed: 'A-105' })} style={{ cursor: 'pointer' }}>
                  <PatientRowWeb name="James Wilson" id="PAT-1002" diagnosis="Total Knee Replacement" status="Stable" statusColor="#E8F5E9" textColor="#34C759" bed="A-105" />
                </div>
                <div onClick={() => handlePatientClick({ name: 'Emily Chen', id: 'PAT-1003', diagnosis: 'Appendectomy', status: 'Critical', statusColor: '#FFE5E5', textColor: '#FF3B30', bed: 'C-302' })} style={{ cursor: 'pointer' }}>
                  <PatientRowWeb name="Emily Chen" id="PAT-1003" diagnosis="Appendectomy" status="Critical" statusColor="#FFE5E5" textColor="#FF3B30" bed="C-302" />
                </div>
                <div onClick={() => handlePatientClick({ name: 'Robert Johnson', id: 'PAT-1004', diagnosis: 'Cardiac Catheterization', status: 'Monitoring', statusColor: '#FFF8E1', textColor: '#FF9500', bed: 'B-205' })} style={{ cursor: 'pointer' }}>
                  <PatientRowWeb name="Robert Johnson" id="PAT-1004" diagnosis="Cardiac Catheterization" status="Monitoring" statusColor="#FFF8E1" textColor="#FF9500" bed="B-205" />
                </div>
              </div>
            </section>

            {/* Right Panel: Pending Instructions */}
            <aside>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#8E8E93', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.75rem' }}>Awaiting Actions</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <InstructionCardWeb name="James Wilson" text="Administer Acetaminophen 1000mg IV" time="Due: 10m" priority="HIGH" />
                <InstructionCardWeb name="Maria Santos" text="Check vitals every 15 minutes" time="Next: 5m" priority="MED" />
                <div onClick={() => setView('alerts')} style={{ padding: '1.75rem', textAlign: 'center', borderRadius: '1.75rem', border: '2px dashed #E5E5EA', color: '#AEAEB2', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', backgroundColor: '#F2F2F7' }} className="btn-hover">
                  + View All Alerts
                </div>
              </div>
            </aside>
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default NurseDashboard;
