import { Router } from 'express';
import passport from 'passport';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';
import { getMyTickets, cancelTicket } from '../controllers/ticket.controller.js';

const router = Router();
const authenticate = passport.authenticate('current', { session: false });

router.get('/my-tickets', authenticate, getMyTickets);
router.patch('/:tid/cancel', authenticate, cancelTicket);

export default router;