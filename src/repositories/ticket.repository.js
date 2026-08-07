import { TicketDAO } from '../dao/ticket.dao.js';

const ticketDAO = new TicketDAO();

export class TicketRepository {
    async createTicket(data) {
        return await ticketDAO.create(data);
    }

    async getTicketById(id) {
        return await ticketDAO.findById(id);
    }

    async getTicketsByUser(userId) {
        return await ticketDAO.findByUser(userId);
    }

    async getActiveTicket(userId, eventId) {
        return await ticketDAO.findActiveByUserAndEvent(userId, eventId);
    }

    async getReservedQuantity(eventId) {
        return await ticketDAO.getReservedQuantityByEvent(eventId);
    }

    async updateTicket(id, data) {
        return await ticketDAO.update(id, data);
    }
}
