import { Router } from 'express';
import passport from 'passport';
import { registerResponse, loginResponse, getCurrentUser, logout } from '../controllers/session.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', passport.authenticate('register', { session: false }), registerResponse);

router.post('/login',  (req, res, next) => {
    passport.authenticate('login', { session: false }, (err, user, info) => {
        // 1. Si ocurre un error técnico se envía al errorHandler
        if (err) {
            return next(err);
        }
        
        // 2. Si las credenciales fallan (el usuario no existe o la contraseña es incorrecta)
        if (!user) {
            const errorMessage = info?.message || '401|Credenciales inválidas';
            
            // Se envía Error al errorHandler.js
            return next(new Error(errorMessage));
        }
        
        req.user = user;
        next();
    })(req, res, next);
}, loginResponse);

router.get('/current', authenticateJWT, getCurrentUser);
router.post('/logout', logout);

export default router;
