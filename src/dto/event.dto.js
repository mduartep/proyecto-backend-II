import { UserResponseDTO } from './user.dto.js';
import { CategoryResponseDTO } from './category.dto.js';

export class EventResponseDTO {
    constructor(event) {
        this.id = event._id || event.id;
        this.title = event.title;
        this.description = event.description;
        this.category = event.category && typeof event.category === 'object'
            ? new CategoryResponseDTO(event.category)
            : event.category;
        this.date = event.date;
        this.location = event.location;
        this.capacity = event.capacity;
        this.price = event.price;
        this.status = event.status;
       
        // Si organizer está con populate, aplicamos DTO para limpiar campos que no se desea
        this.organizer = event.organizer && typeof event.organizer === 'object'
            ? new UserResponseDTO(event.organizer)
            : event.organizer;
    }
}