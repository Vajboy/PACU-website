import axios from 'axios';

// High-fidelity Mock Data for Demo Mode
export const MOCK_DATA: any = {
    '/auth/me': {
        user: { id: 'demo-1', name: 'Dr. Sarah Smith', email: 'sarah.smith@hospital.com', role: 'DOCTOR' }
    },
    '/dashboard/stats': {
        activeEpisodes: 12,
        dailyEpisodes: 45,
        totalPatients: 850,
        pendingTasks: 8,
        criticalAlerts: 2
    },
    '/episodes/active': {
        episodes: [
            {
                id: 'ep-1',
                patient: { name: 'James Wilson' },
                bedNumber: 'A-102',
                lastVitals: { heartRate: 72, oxygenSaturation: 98, bloodPressure: '120/80' }
            },
            {
                id: 'ep-2',
                patient: { name: 'Maria Garcia' },
                bedNumber: 'B-205',
                lastVitals: { heartRate: 88, oxygenSaturation: 94, bloodPressure: '135/85' }
            },
            {
                id: 'ep-3',
                patient: { name: 'Robert Chen' },
                bedNumber: 'C-301',
                lastVitals: { heartRate: 115, oxygenSaturation: 89, bloodPressure: '150/95' }
            },
            {
                id: 'ep-4',
                patient: { name: 'Emma Thompson' },
                bedNumber: 'A-105',
                lastVitals: { heartRate: 65, oxygenSaturation: 99, bloodPressure: '110/70' }
            }
        ]
    },
    '/users': {
        users: [
            { id: 'u1', name: 'Dr. Sarah Smith', email: 'sarah.smith@hospital.com', role: 'DOCTOR', _count: { episodes: 12, assignedEpisodes: 5 } },
            { id: 'u2', name: 'Nurse John Doe', email: 'john.doe@hospital.com', role: 'NURSE', _count: { episodes: 45, assignedEpisodes: 20 } }
        ]
    },
    '/audit-logs': {
        logs: [
            { id: 'l1', action: 'PATIENT_ADMITTED', resource: 'Episode', details: 'Patient James Wilson admitted to Bed A-102', createdAt: new Date().toISOString(), user: { name: 'Dr. Sarah Smith' } },
            { id: 'l2', action: 'VITAL_ALERT', resource: 'Vitals', details: 'Critical SpO2 (89%) detected for Robert Chen', createdAt: new Date(Date.now() - 3600000).toISOString(), user: { name: 'System' } }
        ]
    }
};

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Use Mock interceptor if backend is unavailable
api.interceptors.response.use(
    (response) => response.data,
    async (error) => {
        const { config } = error;
        // If connection refused (backend down), check for mock data
        if (!error.response || error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
            const path = config.url?.replace(config.baseURL || '', '');
            if (path && MOCK_DATA[path]) {
                console.warn(`[Demo Mode] Backend unreachable. Using mock data for: ${path}`);
                // Simulate network delay
                await new Promise(resolve => setTimeout(resolve, 300));
                return MOCK_DATA[path];
            }
        }

        const message = error.response?.data?.error || 'Something went wrong';
        return Promise.reject(message);
    }
);

export default api;
