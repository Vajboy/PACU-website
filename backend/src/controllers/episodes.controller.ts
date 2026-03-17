import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '../utils/response';
import prisma from '../lib/prisma';

// Schemas
export const createEpisodeSchema = z.object({
    body: z.object({
        patientId: z.string().optional(),
        hospitalPatientId: z.string().optional(),
        bedNo: z.string().optional(),
    }).refine(data => data.patientId || data.hospitalPatientId, {
        message: "Either patientId or hospitalPatientId is required"
    }),
});

export const assignNurseSchema = z.object({
    body: z.object({
        nurseId: z.string().uuid(),
    }),
});

export const handoverSchema = z.object({
    body: z.object({
        toNurseId: z.string().uuid(),
        handoverNote: z.string().optional(),
    }),
});

export const dischargeSchema = z.object({
    body: z.object({
        endTime: z.string().datetime().optional()
    })
});

// Controllers
export const createEpisode = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { patientId, hospitalPatientId, bedNo } = req.body;
        const userId = req.user!.id;

        let targetPatientId = patientId;

        if (!targetPatientId && hospitalPatientId) {
            const patient = await prisma.patient.findUnique({ where: { hospitalPatientId } });
            if (!patient) return errorResponse(res, 'Patient not found', 404);
            targetPatientId = patient.id;
        }

        // Check if active episode exists
        const activeExists = await prisma.episode.findFirst({
            where: {
                patientId: targetPatientId,
                status: 'ACTIVE',
            },
        });

        if (activeExists) {
            return errorResponse(res, 'Patient already has an active episode', 409);
        }

        const episode = await prisma.episode.create({
            data: {
                patientId: targetPatientId,
                bedNo,
                status: 'ACTIVE',
                createdByUserId: userId,
            },
        });

        // Auto-assign creator? Maybe not, stick to explicit assign or separate logic.
        // The prompt says "create patient ... start episode ... add vitals (if assigned OR ...)".
        // Let's create an assignment for the creator to facilitate smooth flow if they are a nurse.
        if (req.user!.role === 'NURSE') {
            await prisma.assignment.create({
                data: {
                    episodeId: episode.id,
                    nurseId: userId,
                }
            });
        }

        return successResponse(res, { episode }, 'Episode started', 201);
    } catch (error) {
        next(error);
    }
};

export const getActiveEpisodes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const episodes = await prisma.episode.findMany({
            where: { status: 'ACTIVE' },
            include: {
                patient: true,
                assignments: {
                    where: { toTime: null },
                    include: { nurse: { select: { name: true, id: true } } }
                },
                vitals: {
                    orderBy: { recordedAt: 'desc' },
                    take: 1
                }
            },
            orderBy: { startTime: 'desc' },
        });
        return successResponse(res, { episodes });
    } catch (error) {
        next(error);
    }
};

export const getEpisode = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const episode = await prisma.episode.findUnique({
            where: { id: episodeId },
            include: {
                patient: true,
                assignments: {
                    orderBy: { fromTime: 'desc' },
                    include: { nurse: { select: { name: true, id: true } } }
                },
                // We might not want ALL vitals here if the list is huge, separate endpoint preferred.
                // But for "getEpisode", let's return basic info.
            },
        });

        if (!episode) return errorResponse(res, 'Episode not found', 404);

        return successResponse(res, { episode });
    } catch (error) {
        next(error);
    }
};

export const dischargeEpisode = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const { endTime } = req.body;

        const episode = await prisma.episode.update({
            where: { id: episodeId },
            data: {
                status: 'DISCHARGED',
                endTime: endTime || new Date(),
            },
        });

        // Close any active assignments?
        await prisma.assignment.updateMany({
            where: { episodeId, toTime: null },
            data: { toTime: new Date() }
        });

        return successResponse(res, { episode }, 'Episode discharged');
    } catch (error) {
        next(error);
    }
};

export const assignNurse = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const { nurseId } = req.body;

        // Close existing active assignment for this nurse if any? Or allows multiple nurses?
        // "Nurse assignment per episode". Usually one primary nurse.
        // The schema allows many assignments.
        // Let's just create a new one.

        const assignment = await prisma.assignment.create({
            data: {
                episodeId,
                nurseId,
            },
        });

        return successResponse(res, { assignment }, 'Nurse assigned');
    } catch (error) {
        next(error);
    }
};

export const handover = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const { toNurseId, handoverNote } = req.body;
        const fromNurseId = req.user!.id;

        // Find active assignment for current nurse
        const currentAssignment = await prisma.assignment.findFirst({
            where: {
                episodeId,
                nurseId: fromNurseId,
                toTime: null,
            },
        });

        if (!currentAssignment) {
            return errorResponse(res, 'You are not currently assigned to this episode or assignment is closed', 400);
        }

        // Transaction to update old and create new
        const [updated, newAssignment] = await prisma.$transaction([
            prisma.assignment.update({
                where: { id: currentAssignment.id },
                data: {
                    toTime: new Date(),
                    handedOverToNurseId: toNurseId,
                    handoverNote,
                },
            }),
            prisma.assignment.create({
                data: {
                    episodeId,
                    nurseId: toNurseId,
                    fromTime: new Date(),
                },
            }),
        ]);

        return successResponse(res, { old: updated, new: newAssignment }, 'Handover complete');
    } catch (error) {
        next(error);
    }
};

export const unassignNurse = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const fromNurseId = req.user!.id;

        const currentAssignment = await prisma.assignment.findFirst({
            where: {
                episodeId,
                nurseId: fromNurseId,
                toTime: null,
            },
        });

        if (!currentAssignment) {
            return errorResponse(res, 'You are not currently assigned to this episode or assignment is closed', 400);
        }

        const updated = await prisma.assignment.update({
            where: { id: currentAssignment.id },
            data: { toTime: new Date() },
        });

        return successResponse(res, { assignment: updated }, 'Successfully unassigned from patient');
    } catch (error) {
        next(error);
    }
};

export const claimEpisode = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const nurseId = req.user!.id;

        // Check if there's already an active assignment
        const activeAssignment = await prisma.assignment.findFirst({
            where: {
                episodeId,
                toTime: null,
            },
        });

        if (activeAssignment) {
            if (activeAssignment.nurseId === nurseId) {
                return errorResponse(res, 'You are already assigned to this patient', 400);
            }
            return errorResponse(res, 'This patient is already assigned to another nurse', 409);
        }

        const assignment = await prisma.assignment.create({
            data: {
                episodeId,
                nurseId,
                fromTime: new Date(),
            },
        });

        return successResponse(res, { assignment }, 'Patient claimed successfully');
    } catch (error) {
        next(error);
    }
};

export const getAssignments = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { episodeId } = req.params;
        const assignments = await prisma.assignment.findMany({
            where: { episodeId },
            include: {
                nurse: { select: { id: true, name: true } },
                handedOverTo: { select: { id: true, name: true } }
            },
            orderBy: { fromTime: 'desc' }
        });
        return successResponse(res, { assignments });
    } catch (error) {
        next(error);
    }
}
