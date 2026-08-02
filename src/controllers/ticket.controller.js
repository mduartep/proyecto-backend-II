import { ticketService } from '../services/ticket.service.js';

const objTicketService = new ticketService();

export const createTicket = async (req, res) => {
    try {
        const ticket = await objTicketService.createTicket(req.params.eid, req.user, req.body.quantity);
        res.status(201).json({ status: 'success', payload: ticket });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};

export const getMyTickets = async (req, res) => {
    try {
        const tickets = await objTicketService.getMyTickets(req.user);
        res.status(200).json({ status: 'success', payload: tickets });
    } catch (error) { res.status(500).json({ status: 'error', message: error.message }); }
};

export const cancelTicket = async (req, res) => {
    try {
        const ticket = await objTicketService.cancelTicket(req.params.tid, req.user);
        res.status(200).json({ status: 'success', payload: ticket });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
}
};

export const getTicketsByEvent = async (req, res) => {
    try {
        const tickets = await objTicketService.getTicketsByEvent(req.params.eid, req.user);
        res.status(200).json({ status: 'success', payload: tickets });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};