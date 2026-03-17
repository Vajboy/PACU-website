import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { successResponse, errorResponse } from '../utils/response';
import prisma from '../lib/prisma';

export const createPatientSchema = z.object({
    body: z.object({
        hospitalPatientId: z.string(),
        name: z.string(),
        age: z.number().int().optional(),
        gender: z.string().optional(),
        procedure: z.string().optional(),
        allergies: z.string().optional(),
    }),
});

export const createPatient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { hospitalPatientId, name, age, gender, procedure, allergies } = req.body;

        const existing = await prisma.patient.findUnique({ where: { hospitalPatientId } });
        if (existing) {
            return errorResponse(res, 'Patient with this ID already exists', 409);
        }

        const patient = await prisma.patient.create({
            data: {
                hospitalPatientId,
                name,
                age,
                gender,
                procedure,
                allergies,
            },
        });

        return successResponse(res, { patient }, 'Patient created', 201);
    } catch (error) {
        next(error);
    }
};

export const searchPatients = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { q } = req.query;

        if (typeof q !== 'string' || q.length < 1) {
            // Return all if no query, or Limit? Let's return recent 20
            const patients = await prisma.patient.findMany({
                take: 20,
                orderBy: { createdAt: 'desc' }
            });
            return successResponse(res, { patients });
        }

        const patients = await prisma.patient.findMany({
            where: {
                OR: [
                    { name: { contains: q } },
                    { hospitalPatientId: { contains: q } },
                ],
            },
            take: 20,
        });

        return successResponse(res, { patients });
    } catch (error) {
        next(error);
    }
};

export const getPatient = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { patientId } = req.params;

        // Remove the colon if the user accidentally typed ":OP-001" instead of "OP-001"
        const cleanPatientId = patientId.startsWith(':') ? patientId.slice(1) : patientId;

        const patient = await prisma.patient.findFirst({
            where: {
                OR: [
                    { id: cleanPatientId },
                    { hospitalPatientId: cleanPatientId }
                ]
            },
            include: {
                episodes: {
                    orderBy: { createdAt: 'desc' },
                    take: 5, // Last 5 episodes
                },
            },
        });

        if (!patient) {
            return errorResponse(res, 'Patient not found', 404);
        }

        return successResponse(res, { patient });
    } catch (error) {
        next(error);
    }
};
