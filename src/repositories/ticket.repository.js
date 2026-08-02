import { ticketDAO } from '../dao/ticket.dao.js';

const objTicketDAO = new ticketDAO();

export class ticketRepository {
    async createTicket(data) { return await objTicketDAO.create(data); }
    async getTicketById(id) { return await objTicketDAO.findById(id); }
    async getTicketsByUser(userId) { return await objTicketDAO.findByUser(userId); }
    async getTicketsByEvent(eventId) { return await objTicketDAO.findByEvent(eventId); }
    async getActiveTicket(userId, eventId) { return await objTicketDAO.findActiveByUserAndEvent(userId, eventId); }
    async getReservedQuantity(eventId) { return await objTicketDAO.getReservedQuantityByEvent(eventId); }
    async updateTicket(id, data) { return await objTicketDAO.update(id, data); }
}
