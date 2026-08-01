import userModel from "../models/user.model.js";
import { createHash, normalizeEmail } from "../utils/utils.js";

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
        const { password } = req.body;

        if ( await isValidPassword(password, user.password)) {
            const sessionData = {
                email: user.email,
                role: user.role
            }

            //TODO: secret -> guardar en variables de entorno 
            //TODO: expiresIn -> guardar en variables de entorno 

            const token = jwt.sign(sessionData,'123456',{expiresIn:'1h'});

            res.status(200).json(token);
        } else {
            res.status(401).json({ message: "Credenciales inválidas" });

        }
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
}
