import { Router } from 'express';
import { getEvents, getEventById, createEvent, updateEvent, cancelEvent } from '../controllers/event.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';
import { createTicket, getTicketsByEvent } from '../controllers/ticket.controller.js';

const router = Router();



// **** Rutas Públicas

// ver todos los eventos
router.get("/", getEvents);

// ver un evento específico
router.get("/:id", getEventById);

// Inscripción a un evento (Cualquier autenticado)
router.post('/:eid/tickets', authenticateJWT, createTicket);



// ****Rutas Privadas

// Crear un evento (solo organizadores y administradores)
router.post('/', authenticateJWT, authorizeRoles('organizer', 'admin'), createEvent);

// Actualizar un evento (solo organizadores y administradores)
router.put('/:id', authenticateJWT, authorizeRoles('organizer', 'admin'), updateEvent);

// Cancelar un evento (solo organizadores y administradores)
router.patch('/:id/status', authenticateJWT, authorizeRoles('organizer', 'admin'), cancelEvent);

// Ver tickets de un evento (solo organizadores y administradores)
router.get('/:eid/tickets', authenticateJWT, authorizeRoles('organizer', 'admin'), getTicketsByEvent);

export default router;