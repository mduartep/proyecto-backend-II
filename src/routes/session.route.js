import { Router } from 'express';
import passport from 'passport';
import { registerResponse, loginResponse, getCurrentUser, logout } from '../controllers/session.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', passport.authenticate('register', { session: false }), registerResponse);
router.post('/login', passport.authenticate('login', { session: false }), loginResponse);
router.get('/current', authenticateJWT, getCurrentUser);
router.post('/logout', logout);

export default router;
