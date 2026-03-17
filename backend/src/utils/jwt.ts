import jwt from 'jsonwebtoken';
import { config } from '../config/env';

interface TokenPayload {
    userId: string;
    role: string;
}

export const generateToken = (payload: TokenPayload): string => {
    return jwt.sign(payload, config.JWT_SECRET, { expiresIn: '7d' });
};

export const verifyToken = (token: string): TokenPayload | null => {
    try {
        return jwt.verify(token, config.JWT_SECRET) as TokenPayload;
    } catch (error) {
        return null;
    }
};
