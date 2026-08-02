import { eventRepository } from '../repositories/event.repository.js';

const objEventRepository = new eventRepository();

export class eventService {
    async createEvent(data, user) {
        // Regla: No permitir fecha pasada al crear
        if (new Date(data.date) <= new Date()) {
            throw new Error('400|No se puede crear un evento con fecha pasada');
        }
        
        // Regla: Organizer se asigna automáticamente desde req.user
        data.organizer = user.id || user._id; 
        return await objEventRepository.createEvent(data);
    }

    async getEvents(query) {
        const { status, category, location, dateFrom, dateTo, page = 1, limit = 10, sort } = query;
        
        // Construcción dinámica de filtros
        let filter = {};
        if (status) filter.status = status;
        if (category) filter.category = category;
        if (location) filter.location = location;
        if (dateFrom || dateTo) {
            filter.date = {};
            if (dateFrom) filter.date.$gte = new Date(dateFrom);
            if (dateTo) filter.date.$lte = new Date(dateTo);
        }

        // Paginación y ordenamiento
        const limitNumber = parseInt(limit);
        const pageNumber = parseInt(page);
        const skip = (pageNumber - 1) * limitNumber;
        let sortOption = {};
        if (sort === 'date') sortOption = { date: 1 }; 

        const { data, total } = await objEventRepository.getEvents(filter, { limit: limitNumber, skip, sort: sortOption });
        const totalPages = Math.ceil(total / limitNumber);

        // Estructura de respuesta obligatoria
        return { data, page: pageNumber, limit: limitNumber, total, totalPages };
    }

    async getEventById(id) {
        const event = await objEventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');
        return event;
    }

    async updateEvent(id, data, user) {
        const event = await objEventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');
        
        // Regla: Eventos cancelados no pueden modificarse
        if (event.status === 'cancelled') {
            throw new Error('400|No se pueden modificar eventos cancelados');
        }

        // Regla de Propiedad: Solo dueño o admin
        if (user.role !== 'admin' && event.organizer.toString() !== (user.id || user._id).toString()) {
            throw new Error('403|No tienes permiso para modificar eventos ajenos');
        }

        return await objEventRepository.updateEvent(id, data);
    }

    async cancelEvent(id, user) {
        const event = await objEventRepository.getEventById(id);
        if (!event) throw new Error('404|Evento no encontrado');

        if (user.role !== 'admin' && event.organizer.toString() !== (user.id || user._id).toString()) {
            throw new Error('403|No tienes permiso para cancelar este evento');
        }

        // Regla: Cancelar significa cambiar el status, no eliminar
        return await objEventRepository.updateEvent(id, { status: 'cancelled' });
    }
}