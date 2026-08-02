import { Router } from 'express';
import passport from 'passport';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';
import { getEvents, createEvent, updateEvent, getEventById, cancelEvent } from '../controllers/event.controller.js';
import { createTicket, getTicketsByEvent } from '../controllers/ticket.controller.js';

const router = Router();

// Middleware parael uso de passport
const authenticate = passport.authenticate('current', { session: false });



// **** Rutas Públicas

// ver todos los eventos
router.get("/", getEvents);

// ver un evento específico
router.get("/:id", getEventById);

// Inscripción a un evento (Cualquier autenticado)
router.post('/:eid/tickets', authenticate, createTicket);



// ****Rutas Privadas

// Crear un evento (solo organizadores y administradores)
router.post('/', authenticate, authorizeRoles('organizer', 'admin'), createEvent);

// Actualizar un evento (solo organizadores y administradores)
router.put('/:id', authenticate, authorizeRoles('organizer', 'admin'), updateEvent);

// Cancelar un evento (solo organizadores y administradores)
router.patch('/:id/status', authenticate, authorizeRoles('organizer', 'admin'), cancelEvent);

// Ver tickets de un evento (solo organizadores y administradores)
router.get('/:eid/tickets', authenticate, authorizeRoles('organizer', 'admin'), getTicketsByEvent);

export default router;