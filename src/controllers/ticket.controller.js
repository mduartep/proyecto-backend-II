import { TicketService } from '../services/ticket.service.js';
import { TicketResponseDTO } from '../dto/ticket.dto.js';

const ticketService = new TicketService();

export const createTicket = async (req, res, next) => {
    try {
        const newTicket = await ticketService.createTicket(req.params.eid, req.user, req.body.quantity);
        // Toda respuesta pasa por el filtro DTO
        const payload = new TicketResponseDTO(newTicket);
        res.status(201).json({ status: 'success', payload });
    } 
    catch (err) { next(err); }
};

export const getMyTickets = async (req, res, next) => {
    try {
        const tickets = await ticketService.getMyTickets(req.user);
        const payload = tickets.map(ticket => new TicketResponseDTO(ticket));
        res.status(200).json({ status: 'success', payload });
     } 
     catch (err) { next(err); }
};

export const cancelTicket = async (req, res, next) => {
    try {
        const ticket = await ticketService.cancelTicket(req.params.tid, req.user);
        const payload = new TicketResponseDTO(ticket);
        res.status(200).json({ status: 'success', payload });
    } 
    catch (err) { next(err); }
};

export const getTicketsByEvent = async (req, res) => {
    try {
        const tickets = await ticketService.getTicketsByEvent(req.params.eid, req.user);
        const payload = tickets.map(ticket => new TicketResponseDTO(ticket));
        res.status(200).json({ status: 'success', payload: payload });
    } 
    catch (err) { next(err); }
};