import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '../utils/response';
import { getIO } from '../realtime/socket';
import prisma from '../lib/prisma';

export const addVitalsSchema = z.object({
    body: z.object({
        recordedAt: z.string().datetime(),
        systolicBP: z.number().int().optional(),
        diastolicBP: z.number().int().optional(),
        heartRate: z.number().int().optional(),
        spo2: z.number().int().optional(),
        respRate: z.number().int().optional(),
        temperature: z.number().optional(),
        painScore: z.number().int().optional(),
        recoveryScore: z.number().int().optional(),
        remarks: z.string().optional(),
        clientUuid: z.string().optional(),
    }),
});

export const addVitals = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const {
            recordedAt, systolicBP, diastolicBP, heartRate, spo2,
            respRate, temperature, painScore, recoveryScore, remarks, clientUuid
        } = req.body;
        const userId = req.user!.id;
        const role = req.user!.role;

        // Only assigned nurse or any doctor can add vitals
        if (role === 'NURSE') {
            const activeAssignment = await prisma.assignment.findFirst({
                where: {
                    episodeId,
                    nurseId: userId,
                    toTime: null
                }
            });
            if (!activeAssignment) {
                return errorResponse(res, 'You must be assigned to this patient to record vitals', 403);
            }
        }

        // Idempotency check
        if (clientUuid) {
            const existing = await prisma.vitals.findFirst({
                where: { clientUuid }
            });
            if (existing) {
                return successResponse(res, { vitals: existing }, 'Vitals already recorded', 200);
            }
        }

        const vitals = await prisma.vitals.create({
            data: {
                episodeId,
                recordedAt,
                systolicBP,
                diastolicBP,
                heartRate,
                spo2,
                respRate,
                temperature,
                painScore,
                recoveryScore,
                remarks,
                enteredByUserId: userId,
                clientUuid
            },
            include: { enteredBy: { select: { name: true } } }
        });

        // Realtime Emit
        const io = getIO();
        io.to(`episode:${episodeId}`).emit('new_vitals', vitals);

        return successResponse(res, { vitals }, 'Vitals recorded', 201);
    } catch (error) {
        next(error);
    }
};

export const getVitals = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const { from, to } = req.query;

        const whereClause: any = { episodeId };
        if (from || to) {
            whereClause.recordedAt = {};
            if (from) whereClause.recordedAt.gte = new Date(from as string);
            if (to) whereClause.recordedAt.lte = new Date(to as string);
        }

        const vitals = await prisma.vitals.findMany({
            where: whereClause,
            orderBy: { recordedAt: 'asc' }, // Timeline order
            include: { enteredBy: { select: { name: true } } }
        });

        return successResponse(res, { vitals });
    } catch (error) {
        next(error);
    }
};

export const getLatestVitals = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const vitals = await prisma.vitals.findFirst({
            where: { episodeId },
            orderBy: { recordedAt: 'desc' },
            include: { enteredBy: { select: { name: true } } }
        });

        return successResponse(res, { vitals });
    } catch (error) {
        next(error);
    }
};

export const getAlerts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        // Simple logic for "Alerts": vitals where SPO2 < 90 or SBP > 180 (examples)
        const alerts = await prisma.vitals.findMany({
            where: {
                episodeId,
                OR: [
                    { spo2: { lt: 90 } },
                    { systolicBP: { gt: 180 } },
                    { temperature: { gt: 38.5 } }
                ]
            },
            orderBy: { recordedAt: 'desc' },
            include: { enteredBy: { select: { name: true } } }
        });

        return successResponse(res, { alerts });
    } catch (error) {
        next(error);
    }
};

export const getAllAlerts = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const alerts = await prisma.vitals.findMany({
            where: {
                OR: [
                    { spo2: { lt: 90 } },
                    { systolicBP: { gt: 180 } },
                    { temperature: { gt: 38.5 } }
                ]
            },
            take: 50,
            orderBy: { recordedAt: 'desc' },
            include: {
                episode: { include: { patient: true } },
                enteredBy: { select: { name: true } }
            }
        });

        return successResponse(res, { alerts });
    } catch (error) {
        next(error);
    }
};
