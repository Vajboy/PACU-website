import { Request, Response, NextFunction } from 'express';
import { successResponse, errorResponse } from '../utils/response';
import prisma from '../lib/prisma';
import { hashPassword } from '../utils/hash';
import { z } from 'zod';

// ─── Schemas ──────────────────────────────────────────────────────────────────

export const updateUserSchema = z.object({
    body: z.object({
        name: z.string().min(2).optional(),
        role: z.enum(['NURSE', 'DOCTOR', 'ADMIN']).optional(),
        phone: z.string().optional(),
    }),
});

// ─── Controllers ──────────────────────────────────────────────────────────────

/**
 * GET /api/users
 * Admin-only: list all registered users for the user management panel.
 */
export const listUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                phone: true,
                createdAt: true,
                _count: {
                    select: {
                        enteredVitals: true,
                        sentMessages: true,
                        assignments: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return successResponse(res, { users });
    } catch (error) {
        next(error);
    }
};

/**
 * GET /api/users/:userId
 * Admin-only: get a single user's profile.
 */
export const getUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.params;

        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                phone: true,
                createdAt: true,
            },
        });

        if (!user) return errorResponse(res, 'User not found', 404);
        return successResponse(res, { user });
    } catch (error) {
        next(error);
    }
};

/**
 * PATCH /api/users/:userId
 * Admin-only: update user's name, role, or phone number.
 */
export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.params;
        const { name, role, phone } = req.body;

        const user = await prisma.user.update({
            where: { id: userId },
            data: { ...(name && { name }), ...(role && { role }), ...(phone && { phone }) },
            select: { id: true, name: true, email: true, role: true, phone: true },
        });

        return successResponse(res, { user }, 'User updated');
    } catch (error) {
        next(error);
    }
};

/**
 * DELETE /api/users/:userId
 * Admin-only: deactivate (soft-delete not yet implemented — returns a clear error).
 * For now, this blocks deletion to protect audit log integrity.
 */
export const deleteUser = async (req: Request, res: Response) => {
    return errorResponse(
        res,
        'User deletion is not supported to preserve audit log integrity. Disable the account by updating their role instead.',
        405
    );
};
