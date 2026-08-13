import { env } from "../config/env.js";
import { generateToken } from '../utils/jwt.js'; // Tu helper de JWT
import { UserResponseDTO } from '../dto/user.dto.js';

export const registerResponse = async (req, res) => {
    // Passport dejó al usuario creado en req.user
    const payload = new UserResponseDTO(req.user);
    res.status(201).json({
        status: 'success',
        message: 'Usuario registrado correctamente',
        payload
    });
};

export const loginResponse = async (req, res,next) => {
    try {
        // Preparamos payload seguro para guardar en el JWT
        const tokenUser = {
            id: req.user._id,
            email: req.user.email,
            role: req.user.role
        };

        const token = await generateToken(tokenUser);

        // Guardamos el token en la cookie HTTP Only segura
        res.cookie('currentUser', token, {
            httpOnly: true,
            maxAge: 3600000, // 1 hora
            sameSite: 'lax',
            secure: env.NODE_ENV === 'production'
        });

        res.status(200).json({
            status: 'success',
            message: 'Login correcto'
        });
    }
    catch (error) {
        console.error('Error en loginResponse:', error);
        next(error);
    }
};

export const getCurrentUser = async (req, res) => {
    // req.user viene de la estrategia 'current' de Passport.
    // Lo filtramos usando el DTO antes de enviarlo
    const payload = new UserResponseDTO(req.user);
    res.status(200).json({
        status: 'success',
        payload
    });
};

export const logout = async (req, res) => {
    res.clearCookie('currentUser');
    res.status(200).json({
        status: 'success',
        message: 'Sesión cerrada correctamente'
    });
};
