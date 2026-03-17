import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth';
import { getAuditLogs } from '../controllers/auditlog.controller';

const router = Router();

// Audit logs are admin-only
router.use(authenticate, authorize(['ADMIN']));

// GET /api/audit-logs?page=1&limit=50
router.get('/', getAuditLogs);

export default router;
