import { useEffect, useState } from 'react';
import api from '../services/api';
import { History, User, Clock, Terminal, Loader2 } from 'lucide-react';

interface AuditLog {
    id: string;
    action: string;
    resource: string;
    resourceId: string | null;
    details: string | null;
    createdAt: string;
    user: { name: string; email: string };
}

const AuditLogs = () => {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const data: any = await api.get('/audit-logs?limit=50');
                setLogs(data.logs || []);
            } catch (err) {
                console.error('Failed to fetch logs', err);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    if (loading) return (
        <div className="flex-center" style={{ height: '400px' }}>
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div style={{ padding: '2.5rem' }}>
            <header style={{ marginBottom: '2.5rem' }}>
                <h1 style={{ fontSize: '1.8rem', fontWeight: 700 }}>System Audit Logs</h1>
                <p style={{ color: 'var(--text-muted)' }}>Detailed trail of all clinical and administrative actions</p>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {logs.map(log => (
                    <div key={log.id} style={{
                        backgroundColor: 'white',
                        borderRadius: 'var(--radius-md)',
                        padding: '1.25rem',
                        border: '1px solid #E5E7EB',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1.5rem'
                    }}>
                        <div style={{ backgroundColor: '#F3F4F6', color: '#4B5563', padding: '10px', borderRadius: '0.75rem' }}>
                            <Terminal size={20} />
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                                    {log.action.replace(/_/g, ' ')}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <Clock size={12} /> {new Date(log.createdAt).toLocaleString()}
                                </div>
                            </div>

                            <div style={{ fontSize: '0.9rem', color: '#4B5563', marginBottom: '0.75rem' }}>
                                {log.details || `Performed ${log.action} on ${log.resource}`}
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                                    <User size={14} /> {log.user.name}
                                </div>
                                <div style={{ fontSize: '0.8rem', color: '#9CA3AF' }}>
                                    Resource: {log.resource} {log.resourceId && `(${log.resourceId.slice(0, 8)})`}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {logs.length === 0 && (
                    <div style={{ padding: '4rem', textAlign: 'center', backgroundColor: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid #E5E7EB', color: 'var(--text-muted)' }}>
                        No audit logs recorded yet.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuditLogs;
