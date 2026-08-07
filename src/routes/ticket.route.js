import { Router } from 'express';
import { createTicket, getMyTickets, cancelTicket } from '../controllers/ticket.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/:eid/tickets', authenticateJWT, createTicket);
router.get('/my-tickets', authenticateJWT, getMyTickets);
router.patch('/:tid/cancel', authenticateJWT, cancelTicket);

export default router;