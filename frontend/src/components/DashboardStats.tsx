import { useEffect, useState } from 'react';
import api from '../services/api';
import { Users, ClipboardList, Bell, Activity, Loader2 } from 'lucide-react';

interface Stats {
    activeEpisodes: number;
    newEpisodesToday: number;
    totalPatients: number;
    pendingTasks: number;
    criticalAlerts: number;
}

const DashboardStats = () => {
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data: any = await api.get('/dashboard/stats');
                setStats(data.stats);
            } catch (err) {
                console.error('Failed to fetch stats', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="flex-center" style={{ height: '200px' }}>
            <Loader2 className="animate-spin text-primary" size={32} />
        </div>
    );

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            <StatCard label="Active Patients" value={stats?.activeEpisodes.toString() || '0'} icon={<Users size={20} />} />
            <StatCard label="Pending Tasks" value={stats?.pendingTasks.toString() || '0'} icon={<ClipboardList size={20} />} color="#EAB308" />
            <StatCard label="Critical Alerts" value={stats?.criticalAlerts.toString() || '0'} icon={<Bell size={20} />} color="#EF4444" />
            <StatCard label="Total Patients" value={stats?.totalPatients.toString() || '0'} icon={<Activity size={20} />} color="#10B981" />
        </div>
    );
};

const StatCard = ({ label, value, icon, color = 'var(--primary)' }: { label: string, value: string, icon: any, color?: string }) => (
    <div className="glass-card btn-hover" style={{ padding: '1.5rem', borderRadius: 'var(--radius-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ padding: '8px', borderRadius: '0.5rem', backgroundColor: `${color}10`, color: color }}>
                {icon}
            </div>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.25rem' }}>{value}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
    </div>
);

export default DashboardStats;
