import { Request, Response, NextFunction } from 'express';
import { successResponse, errorResponse } from '../utils/response';
import prisma from '../lib/prisma';

/**
 * GET /api/audit-logs
 *
 * Admin-only: paginated audit log list for the web admin panel.
 * Supports ?page=1&limit=50 query params.
 */
export const getAuditLogs = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = Math.max(1, parseInt(req.query.page as string) || 1);
        const limit = Math.min(100, parseInt(req.query.limit as string) || 50);
        const skip = (page - 1) * limit;

        const [logs, total] = await Promise.all([
            prisma.auditLog.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    actor: { select: { name: true, role: true, email: true } },
                },
            }),
            prisma.auditLog.count(),
        ]);

        return successResponse(res, {
            logs,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error) {
        next(error);
    }
};
