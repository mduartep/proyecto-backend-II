import userModel from "../models/user.model.js";
import { normalizeEmail } from "../utils/utils.js";
import { verifyToken } from "../utils/jwt.js";
import { env } from "../config/env.js";

export async function userExists(req, res, next) {
    const { email } = req.body;
    // Normalización del email
    const normalizedEmail = await normalizeEmail(email);

    const user = await userModel.findOne({ email: normalizedEmail });
    if (user == null) res.status(401).json({ status: "error", message: "el usuario no existe" });
    req.user = user;
    next();
}

export async function validateUser(req, res, next) {
    const { first_name, last_name, email, password } = req.body;

    // se validan campos requeridos
    if (!first_name || !last_name || !email || !password) {
        return res.status(400).json({ status: "error", message: "Faltan campos obligatorios" });
    }

    // Validar largo mínimo de la contraseña
    if (password.length < 8) {
        return res.status(400).json({ status: "error", message: "La contraseña debe tener al menos 8 caracteres" });
    }

    // Normalización del email
    const normalizedEmail = await normalizeEmail(email);

    const user = await userModel.findOne({ email: normalizedEmail });
    if (user != null) res.status(409).json({ status: "error", message: "El email ya está registrado" });
    req.user = user;
    next();
}


export async function validToken(req, res, next ) {
    try{
       // Leer el token desde las cookies
        const tokenCookie = req.query.token || req.cookies.currentUser || req.signedCookies.currentUser;
        if (!tokenCookie) {
            return res.status(401).json({status: 'error', message: 'No autenticado'});
        }
        const token = await verifyToken(tokenCookie);
        req.user = token;
        next();
    }catch( error ){
        res.status(500).json({status: "error", message: error.message});
    }
}