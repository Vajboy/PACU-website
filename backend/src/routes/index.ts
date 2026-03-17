import { Router } from 'express';
import authRoutes from './auth.routes';
import patientRoutes from './patients.routes';
import episodeRoutes from './episodes.routes';
import vitalsRoutes from './vitals.routes';
import { episodeMessagesRouter, taskRouter } from './messages.routes';
import dashboardRoutes from './dashboard.routes';
import usersRoutes from './users.routes';
import auditLogRoutes from './auditlog.routes';
import { getAllAlerts } from '../controllers/vitals.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// ─── Health Check ─────────────────────────────────────────────────────────────
router.get('/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ─── Authentication ───────────────────────────────────────────────────────────
// Includes: /login, /logout, /register, /me, /forgot-password, /verify-otp, /reset-password
router.use('/auth', authRoutes);

// ─── Website Dashboard ────────────────────────────────────────────────────────
// GET /api/dashboard/stats
router.use('/dashboard', dashboardRoutes);

// ─── Admin: User Management ───────────────────────────────────────────────────
// GET/PATCH /api/users — admin only
router.use('/users', usersRoutes);

// ─── Admin: Audit Logs ────────────────────────────────────────────────────────
// GET /api/audit-logs — admin only
router.use('/audit-logs', auditLogRoutes);

// ─── Clinical Data ─────────────────────────────────────────────────────────────
// Patients
router.use('/patients', patientRoutes);

// Episodes
router.use('/episodes', episodeRoutes);

// Vitals — episode-scoped: /api/episodes/:episodeId/vitals
router.use('/episodes/:episodeId/vitals', vitalsRoutes);

// Messages — episode-scoped: /api/episodes/:episodeId/messages
router.use('/episodes/:episodeId/messages', episodeMessagesRouter);

// Tasks — /api/messages/:messageId/task
router.use('/messages', taskRouter);

// Global Alerts — /api/alerts
router.get('/alerts', authenticate, getAllAlerts);

export default router;
