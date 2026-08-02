import { ticketRepository } from '../repositories/ticket.repository.js';
import { eventRepository } from '../repositories/event.repository.js';
import { transporter } from '../config/mailer.config.js';
import crypto from 'crypto';

const objTicketRepository = new ticketRepository();
const objEventRepository = new eventRepository();

export class ticketService {
    async createTicket(eventId, user, quantity) {
        if (!quantity || quantity <= 0) throw new Error('400|La cantidad debe ser mayor a 0');

        // 1. Validar Evento
        const event = await objEventRepository.getEventById(eventId);
        if (!event) throw new Error('404|Evento no encontrado');
        if (event.status !== 'published') throw new Error('400|El evento no está disponible para inscripciones');
        if (event.date <= new Date()) throw new Error('400|No es posible inscribirse a un evento finalizado');

        // 2. Validar Duplicados
        const existingTicket = await objTicketRepository.getActiveTicket(user._id || user.id, eventId);
        if (existingTicket) throw new Error('409|Ya tienes una inscripción activa para este evento');

        // 3. Validar Cupos Disponibles
        const reserved = await objTicketRepository.getReservedQuantity(eventId);
        const available = event.capacity - reserved;
        if (quantity > available) throw new Error('400|No hay cupos suficientes disponibles');

        // 4. Crear Ticket
        const reservationCode = crypto.randomBytes(4).toString('hex').toUpperCase();
        const ticket = await objTicketRepository.createTicket({
            user: user._id || user.id,
            event: eventId,
            quantity,
            reservationCode,
            status: 'confirmed'
        });

        // 5. Enviar Email Asíncrono (No usamos await para no bloquear la respuesta)
        transporter.sendMail({
            from: process.env.MAIL_FROM,
            to: user.email,
            subject: `Inscripción Confirmada: ${event.title}`,
            html: `<h1>¡Hola ${user.first_name}!</h1>
                   <p>Tu inscripción para <b>${event.title}</b> ha sido confirmada.</p>
                   <p>Código de reserva: <strong>${reservationCode}</strong></p>`
        }).catch(err => console.error('Error enviando email:', err));

        return ticket;
    }

    async getMyTickets(user) {
        return await ticketRepository.getTicketsByUser(user._id || user.id);
    }

    async cancelTicket(ticketId, user) {
        const ticket = await ticketRepository.getTicketById(ticketId);
        if (!ticket) throw new Error('404|Ticket no encontrado');
        if (ticket.status === 'cancelled') throw new Error('400|El ticket ya está cancelado');

        // Regla: Solo el dueño o un admin pueden cancelarlo
        const isOwner = ticket.user.toString() === (user._id || user.id).toString();
        if (!isOwner && user.role !== 'admin') {
            throw new Error('403|No tienes permiso para cancelar este ticket');
        }

        return await ticketRepository.updateTicket(ticketId, { 
            status: 'cancelled', 
            cancelledAt: new Date() 
        });
    }

    // Para uso del organizador
    async getTicketsByEvent(eventId, user) {
        const event = await eventRepository.getEventById(eventId);
        if (!event) throw new Error('404|Evento no encontrado');

        const isOwner = event.organizer.toString() === (user._id || user.id).toString();
        if (!isOwner && user.role !== 'admin') {
            throw new Error('403|No tienes permiso para ver los inscriptos de este evento');
        }

        return await ticketRepository.getTicketsByEvent(eventId);
    }
}