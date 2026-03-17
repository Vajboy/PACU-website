import { Request, Response, NextFunction } from 'express';
import { successResponse } from '../utils/response';
import prisma from '../lib/prisma';

/**
 * GET /api/dashboard/stats
 *
 * Returns summary statistics for the website dashboard home page.
 * Used by the web frontend; the Android app doesn't have a dashboard screen.
 */
export const getDashboardStats = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const [
            activeEpisodeCount,
            episodesToday,
            totalPatients,
            pendingTaskCount,
            criticalAlertCount,
            recentEpisodes,
        ] = await Promise.all([
            // Active episodes right now
            prisma.episode.count({ where: { status: 'ACTIVE' } }),

            // Episodes started today
            prisma.episode.count({ where: { startTime: { gte: today } } }),

            // Total registered patients
            prisma.patient.count(),

            // Pending tasks across all active episodes
            prisma.taskStatus.count({ where: { status: 'PENDING' } }),

            // Critical vital alerts (SPO2 < 90 or SBP > 180 or Temp > 38.5) in active episodes
            prisma.vitals.count({
                where: {
                    episode: { status: 'ACTIVE' },
                    OR: [
                        { spo2: { lt: 90 } },
                        { systolicBP: { gt: 180 } },
                        { temperature: { gt: 38.5 } },
                    ],
                },
            }),

            // 5 most recent episodes with patient + latest vitals
            prisma.episode.findMany({
                take: 5,
                orderBy: { startTime: 'desc' },
                include: {
                    patient: { select: { name: true, hospitalPatientId: true } },
                    vitals: {
                        orderBy: { recordedAt: 'desc' },
                        take: 1,
                        select: { spo2: true, systolicBP: true, heartRate: true, recordedAt: true },
                    },
                    assignments: {
                        where: { toTime: null },
                        include: { nurse: { select: { name: true } } },
                    },
                },
            }),
        ]);

        return successResponse(res, {
            stats: {
                activeEpisodes: activeEpisodeCount,
                episodesToday,
                totalPatients,
                pendingTasks: pendingTaskCount,
                criticalAlerts: criticalAlertCount,
            },
            recentEpisodes,
        });
    } catch (error) {
        next(error);
    }
};
