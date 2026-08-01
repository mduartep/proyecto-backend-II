import { env } from '../config/env.js';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy } from 'passport-jwt';
import userModel from '../models/user.model.js';
import { createHash, isValidPassword } from '../utils/hash.js';
import { normalizeEmail } from '../utils/utils.js';

// Recuperar token desde la cookie
function cookieExtractor(req) {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies.currentUser;
    }
    return token;
};

// Estrategia de register
passport.use('register', new LocalStrategy(
    { usernameField: 'email', passReqToCallback: true },
    async (req, email, password, done) => {
        try {
            const { first_name, last_name } = req.body;

            // Validar campos obligatorios
            if (!first_name || !last_name || !email || !password) {
                return done(null, false, { status: "error", message: 'Todos los campos son obligatorios' });
            }

            // Validar largo mínimo de la contraseña
            if (password.length < 8) {
                return res.status(400).json({ status: "error", error: "La contraseña debe tener al menos 8 caracteres" });
            }
           
            const normalizedEmail = await normalizeEmail(email);
            const userExists = await userModel.findOne({ email: normalizedEmail });
            if (userExists) {
                return done(null, false, { message: 'Ya existe un usuario registrado con ese email' });
            }
            
            const hashedPassword = await createHash(password);
            const newUser = await userModel.create({
                first_name,
                last_name,
                email: normalizedEmail,
                password: hashedPassword,
                role: 'user'
            });

            return done(null, newUser);
        } catch (error) {
            return done(error);
        }
    }
));

// Estrategia de login
passport.use('login', new LocalStrategy(
    { usernameField: 'email' },
    async (email, password, done) => {
        try {
            if (!email || !password) {
                return done(null, false, { status: 'error', message: 'Faltan datos obligatorios' });
            }
            
            const normalizedEmail = await normalizeEmail(email);
            const user = await userModel.findOne({ email: normalizedEmail });
            
            if (!user) return done(null, false, {  status: 'error', message: 'Credenciales inválidas' });
            
            const validPassword = await isValidPassword(password, user.password);
            if (!validPassword) return done(null, false, { status: "error", message: "Credenciales inválidas" });
            
            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }
));

// Estrategia de current
passport.use('current', new JwtStrategy(
    {
        jwtFromRequest: cookieExtractor,
        secretOrKey: env.JWT_SECRET
    },
    async (jwtPayload, done) => {
        try {
            if (jwtPayload === null ||!jwtPayload|| !jwtPayload.id) {
                return done(null, false, { status: "error", message: 'Usuario no autenticado' });
            }
            const user = await userModel.findById(jwtPayload.id);
            if (!user) return done(null, false, { status: "error", message: 'Usuario no encontrado' });
            return done(null, user);
        } catch (error) {
            return done(error);
        }
    }
));