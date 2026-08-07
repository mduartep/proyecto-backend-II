import { TicketRepository } from '../repositories/ticket.repository.js';
import { EventRepository } from '../repositories/event.repository.js';
import { transporter } from '../config/mailer.config.js';
import crypto from 'crypto';
import { env } from '../config/env.js';

const ticketRepository = new TicketRepository();
const eventRepository = new EventRepository();

export class TicketService {
    async createTicket(eventId, user, quantity) {
         if (!quantity || quantity <= 0) {
            throw new Error('400|La cantidad de tickets debe ser mayor a 0');
        }

        const event = await eventRepository.getEventById(eventId);
        if (!event) throw new Error('404|El evento no existe');
        if (event.status !== 'published') throw new Error('400|El evento no está publicado');
        if (new Date(event.date) <= new Date()) throw new Error('400|El evento ya ha finalizado');

        // Evitar duplicación de ticket activo para el mismo usuario y obra
        const existingTicket = await ticketRepository.getActiveTicket(user._id || user.id, eventId);
        if (existingTicket) throw new Error('409|Ya tiene una inscripción confirmada para este evento');

        // Chequeo de capacidad disponible
        const reserved = await ticketRepository.getReservedQuantity(eventId);
        const available = event.capacity - reserved;
        if (quantity > available) throw new Error('400|No hay suficientes cupos disponibles');

        const reservationCode = crypto.randomBytes(4).toString('hex').toUpperCase();
        const ticket = await ticketRepository.createTicket({
            user: user._id || user.id,
            event: eventId,
            quantity,
            reservationCode,
            status: 'confirmed'
        });

        // Envío de notificación por email
        transporter.sendMail({
            from: env.MAIL_FROM,
            to: user.email,
            subject: `Ticket Confirmado: ${event.title}`,
            html: `<p>Hola ${user.first_name}, tu ticket está confirmado.</p>
                   <p>Código: <strong>${reservationCode}</strong></p>`
        }).catch(err => console.error('Error enviando correo de confirmación:', err));

        return ticket;
    }

    async getMyTickets(user) {
        return await ticketRepository.getTicketsByUser(user._id || user.id);
    }

    async cancelTicket(ticketId, user) {
        const ticket = await ticketRepository.getTicketById(ticketId);
        if (!ticket) throw new Error('404|Ticket no encontrado');
        if (ticket.status === 'cancelled') throw new Error('400|El ticket ya se encuentra cancelado');

        const isOwner = ticket.user._id.toString() === (user._id || user.id).toString();
        if (!isOwner && user.role !== 'admin') {
            throw new Error('403|No tienes permisos para cancelar tickets ajenos');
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
            throw new Error('403|No tienes permiso para ver los inscritos de este evento');
        }

        return await ticketRepository.getTicketsByEvent(eventId);
    }
}