import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

// Generar token
export async function generateToken(user) {
    return jwt.sign(user, env.JWT_SECRET, {expiresIn: env.JWT_EXPIRES_IN});
};

// Validar token
export async function validateToken(token) {
    return jwt.verify(token, env.JWT_SECRET);
};

