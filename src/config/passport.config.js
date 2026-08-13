import { env } from '../config/env.js';
import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy } from 'passport-jwt';
import { SessionService } from '../services/session.service.js';
import { UserRepository } from '../repositories/user.repository.js';

const sessionService = new SessionService();
const userRepository = new UserRepository();

// Extractor de cookies para JWT
const cookieExtractor = (req) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies.currentUser;
    }
    return token;
};

export const initializePassport = () => {
    // 1. Estrategia de Registro
    passport.use('register', new LocalStrategy(
        { usernameField: 'email', passReqToCallback: true },
        async (req, email, password, done) => {
            try {
                // Delegamos el proceso al servicio
                const newUser = await sessionService.register(req.body);
                return done(null, newUser);
            } catch (error) {
                return done(error);
            }
        }
    ));

    // 2. Estrategia de Login
    passport.use('login', new LocalStrategy(
        { usernameField: 'email' },
        async (email, password, done) => {
            try {
                // Delegamos la autenticación de credenciales al servicio
                const user = await sessionService.login(email, password);
                return done(null, user);
            } catch (error) {
                // El servicio arrojará el error si las credenciales fallan
                return done(null, false, { message: error.message || '401|Credenciales inválidas' });
            }
        }
    ));

    // 3. Estrategia Current (JWT)
    passport.use('current', new JwtStrategy(
        {
            jwtFromRequest: cookieExtractor,
            secretOrKey: env.JWT_SECRET
        },
        async (jwtPayload, done) => {
            try {
                // Buscamos al usuario en la base de datos para asegurar que sigue activo
                const user = await userRepository.getUserById(jwtPayload.id);
                if (!user) {
                    return done(null, false, { message: 'Usuario no encontrado' });
                }
                return done(null, user);
            } catch (error) {
                return done(error);
            }
        }
    ));
};
