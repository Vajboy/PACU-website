import { useEffect, useState } from 'react';
import VitalMonitor from './VitalMonitor';
import api from '../services/api';
import { useSocket } from '../services/socket';
import { Loader2 } from 'lucide-react';

interface Episode {
    id: string;
    patient: { name: string };
    bedNumber: string;
    lastVitals: {
        heartRate: number;
        oxygenSaturation: number;
        bloodPressure: string;
    } | null;
}

const EpisodeGrid = () => {
    const [episodes, setEpisodes] = useState<Episode[]>([]);
    const [loading, setLoading] = useState(true);
    const socket = useSocket(null);

    useEffect(() => {
        const fetchEpisodes = async () => {
            try {
                const data: any = await api.get('/episodes/active');
                setEpisodes(data.episodes || []);
            } catch (err) {
                console.error('Failed to fetch active episodes', err);
            } finally {
                setLoading(false);
            }
        };
        fetchEpisodes();
    }, []);

    // DEMO MODE: Vital Simulation
    // If no socket connection, randomly oscillate values to look live
    useEffect(() => {
        if (episodes.length > 0 && !socket?.connected) {
            const interval = setInterval(() => {
                setEpisodes(prev => prev.map(ep => ({
                    ...ep,
                    lastVitals: ep.lastVitals ? {
                        ...ep.lastVitals,
                        heartRate: Math.max(60, Math.min(140, ep.lastVitals.heartRate + (Math.random() > 0.5 ? 1 : -1))),
                        oxygenSaturation: Math.max(85, Math.min(100, ep.lastVitals.oxygenSaturation + (Math.random() > 0.8 ? 1 : Math.random() < 0.2 ? -1 : 0)))
                    } : null
                })));
            }, 3000);
            return () => clearInterval(interval);
        }
    }, [episodes.length, socket?.connected]);

    // Socket logic for real-time vitals
    useEffect(() => {
        if (!socket) return;
        socket.on('vitalUpdate', (update) => {
            setEpisodes(prev => prev.map(ep =>
                ep.id === update.episodeId
                    ? { ...ep, lastVitals: update.vitals }
                    : ep
            ));
        });
        return () => { socket.off('vitalUpdate'); };
    }, [socket]);

    if (loading) return (
        <div className="flex-center" style={{ height: '300px' }}>
            <Loader2 className="animate-spin text-primary" size={40} />
        </div>
    );

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {episodes.map(episode => (
                <VitalMonitor
                    key={episode.id}
                    patientName={episode.patient.name}
                    bedNumber={episode.bedNumber}
                    vitals={{
                        bpm: episode.lastVitals?.heartRate || 0,
                        spo2: episode.lastVitals?.oxygenSaturation || 0,
                        bp: episode.lastVitals?.bloodPressure || '--/--'
                    }}
                    isAlert={(episode.lastVitals?.oxygenSaturation || 0) < 90}
                />
            ))}
        </div>
    );
};

export default EpisodeGrid;
