import { UserResponseDTO } from './user.dto.js';
import { EventResponseDTO } from './event.dto.js';

export class TicketResponseDTO {
    constructor(ticket) {
        this.id = ticket._id || ticket.id;
        this.quantity = ticket.quantity;
        this.reservationCode = ticket.reservationCode || ticket.code;
        this.status = ticket.status;
        this.createdAt = ticket.createdAt;
        this.cancelledAt = ticket.cancelledAt;

        // se limpia referencias con populate para evitar datos no deseados
        this.user = ticket.user && typeof ticket.user === 'object'
            ? new UserResponseDTO(ticket.user)
            : ticket.user;

        this.event = ticket.event && typeof ticket.event === 'object'
            ? new EventResponseDTO(ticket.event)
            : ticket.event;
    }
}