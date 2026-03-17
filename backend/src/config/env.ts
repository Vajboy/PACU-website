import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const getEnv = (key: string, defaultValue?: string): string => {
    const value = process.env[key] || defaultValue;
    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }
    return value;
};

export const config = {
    NODE_ENV: getEnv('NODE_ENV', 'development'),
    PORT: parseInt(getEnv('PORT', '5000'), 10),
    DATABASE_URL: getEnv('DATABASE_URL'),
    JWT_SECRET: getEnv('JWT_SECRET'),
    JWT_EXPIRY: getEnv('JWT_EXPIRY', '8h'),
    COOKIE_SECRET: getEnv('COOKIE_SECRET', 'change_me_in_production_32chars'),
    CORS_ORIGIN: getEnv('CORS_ORIGIN', '*'),
    ADMIN_SECRET: getEnv('ADMIN_SECRET'),
    EMAIL_USER: getEnv('EMAIL_USER', ''),
    EMAIL_PASS: getEnv('EMAIL_PASS', ''),
};
