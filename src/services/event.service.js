import { EventRepository } from '../repositories/event.repository.js';

const eventRepository = new EventRepository();

export class EventService {
    async createEvent(data, user) {
        const { title, description, category, date, location, capacity, price } = data;
        // Validar campos obligatorios
        if (!title || !description || !category || !date || !location || capacity === undefined) {
            throw new Error('400|Faltan campos obligatorios para el evento');
        }
        // Regla: No permitir fecha pasada al crear
        if (new Date(date) <= new Date()) throw new Error('400|No se puede crear un evento con fecha pasada');
        // Regla: la capacidad debe ser mayor que
        if (capacity <= 0) throw new Error('400|La capacidad debe ser mayor a cero');
        // Regla: precio debe ser mayor o igual a 0
        if (price !== undefined && price < 0) throw new Error('400|El precio no puede ser negativo');

        return await eventRepository.createEvent({
            title,
            description,
            category,
            date,
            location,
            capacity,
            price: price || 0,
            status: 'draft',
            organizer: user._id || user.id
        });

    }

    async getEvents(query) {
        const { status, category, location, page = 1, limit = 10, sort = 'date'} = query;
        
        // Construcción de filtros
        const filter = {};
        if (status) filter.status = status;
        if (category) filter.category = category;
        if (location) filter.location = location;

        // Paginación y ordenamiento
        const limitNumber = parseInt(limit);
        const pageNumber = parseInt(page);
        const skip = (pageNumber - 1) * limitNumber;
        let sortOption = {};
        if (sort === 'date') sortOption = { date: 1 }; 

        const { data, total } = await eventRepository.getEvents(filter, { limit: limitNumber, skip, sort: sortOption });
        const totalPages = Math.ceil(total / limitNumber);

        // Estructura de respuesta obligatoria
        return { data, page: pageNumber, limit: limitNumber, total, totalPages };
    }

    async getEventById(id) {
        const event = await eventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');
        return event;
    }

    async updateEvent(id, data, user) {
        const event = await eventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');
        
        // Regla: Eventos cancelados no pueden modificarse
        if (event.status === 'cancelled') {
            throw new Error('400|No se pueden modificar eventos cancelados');
        }

        // Regla de Propiedad: Solo dueño o admin
        if (user.role !== 'admin' && event.organizer.toString() !== (user.id || user._id).toString()) {
            throw new Error('403|No tienes permiso para modificar eventos ajenos');
        }

        // Regla: No permitir fecha pasada al crear
        if (data.date && new Date(data.date) <= new Date()) throw new Error('400|No puede ser una fecha pasada');
        // Regla: la capacidad debe ser mayor que
        if (data.capacity !== undefined && data.capacity <= 0) throw new Error('400|La capacidad debe ser mayor a cero');
        // Regla: precio debe ser mayor o igual a 0
        if (data.price !== undefined && data.price < 0) throw new Error('400|El precio no puede ser negativo');

        return await eventRepository.updateEvent(id, data);
    }

    async cancelEvent(id, user) {
        const event = await eventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');

        if (user.role !== 'admin' && event.organizer.toString() !== (user.id || user._id).toString()) {
            throw new Error('403|No tienes permiso para cancelar este evento');
        }

        // Regla: Cancelar significa cambiar el status, no eliminar
        return await eventRepository.updateEvent(id, { status: 'cancelled' });
    }
}