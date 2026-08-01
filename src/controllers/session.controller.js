import userModel from "../models/user.model.js";
import { normalizeEmail } from "../utils/utils.js";
import { createHash, isValidPassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";
import { env } from "../config/env.js";

export async function register(req, res, next) {

    try {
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

        // Hashear la contraseña antes de guardarla
        const hashedPassword = await createHash(password);

        // Guardar el usuario
        const newUser = await userModel.create({ first_name, last_name, email: normalizedEmail, password: hashedPassword });

        // retornar respuesta exitosa sin enviar password
        res.status(201).json( { status: "success", 
                                message: "Usuario registrado exitosamente", 
                                payload: { 
                                    id: newUser._id,
                                    first_name: newUser.first_name,
                                    last_name: newUser.last_name,
                                    email: newUser.email,
                                    role: newUser.role
                            }
        });    
    } catch (error) {
        res.status(406).json({ status: "error", error: error.message });
    }
}

export async function login(req, res, next) {
    try {
        const { user } = req;
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: 'error', message: 'Faltan datos obligatorios' });
        }

        if ( await isValidPassword(password, user.password)) {
            const sessionData = {
                id: user._id,
                email: user.email,
                role: user.role
            }
            // generar token JWT
            const token = await generateToken(sessionData);

            // guardar la cookie
           res.cookie('currentUser', token, {
                        httpOnly: true,
                        maxAge: 3600000, // 1 hora
                        sameSite: 'lax',
                        secure: env.NODE_ENV === 'production' // true solo en producción
                    }
            );
            res.cookie("currentUser", token, { signed: true, httpOnly: true, maxAge: 3600000 })
            res.status(200).json({status: "success", message: "Login exitoso", token: token});
        } else {
            res.status(401).json({ status: "error", message: "Credenciales inválidas" });
        }
    } catch (error) {
        res.status(401).json({ status: "error", message: error.message });
    }
}

export async function currentUser(req,res,next){
    try{
        res.status(200).json({
                            status: 'success',
                            payload: {
                                id: req.user.id || req.user._id,
                                email: req.user.email,
                                role: req.user.role
                            }
        });
    }catch( error ){
        res.status(500).json({ status: "error", message: error.message });
    }
}

export const logout = (req, res) => {
    // Borrar la cookie
    res.clearCookie('currentUser');
    res.status(200).json({ status: 'success', message: 'Sesión cerrada' });
};
