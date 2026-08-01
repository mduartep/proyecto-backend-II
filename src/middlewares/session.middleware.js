import userModel from "../models/user.model.js";
import { normalizeEmail } from "../utils/utils.js";
import {env} from "../config/env.js";
import jwt from "jsonwebtoken";
import { verifyToken } from "../utils.js";

export async function userExists(req, res, next) {
    const { email } = req.body;
    // Normalización del email
    const normalizedEmail = await normalizeEmail(email);

    const user = await userModel.findOne({ email: normalizedEmail });
    if (user == null) res.status(401).json({ status: "error", error: "el usuario no existe" });
    req.user = user;
    next();
}

export async function ValidateUser(req, res, next) {
    const { first_name, last_name, email, password } = req.body;

    // se validan campos requeridos
    if (!first_name || !last_name || !email || !password) {
        return res.status(400).json({ status: "error", error: "Faltan campos obligatorios" });
    }

    // Validar largo mínimo de la contraseña
    if (password.length < 8) {
        return res.status(400).json({ status: "error", error: "La contraseña debe tener al menos 8 caracteres" });
    }

    // Normalización del email
    const normalizedEmail = await normalizeEmail(email);

    const user = await userModel.findOne({ email: normalizedEmail });
    if (user != null) res.status(409).json({ status: "error", error: "El email ya está registrado" });
    req.user = user;
    next();
}


export async function validToken(req, res, next ) {
    try{
        const token = jwt.verify( req.query.token , env.JWT_SECRET );
        req.userJWT = token;
        next();
    }catch( error ){
        res.status(500).json({status: "error", error: error});
    }

}