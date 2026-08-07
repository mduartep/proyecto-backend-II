import { EventDAO } from '../dao/event.dao.js';

const eventDAO = new EventDAO();

export class EventRepository {
    async getEvents(filter, options) {
        return await eventDAO.getPaginated(filter, options);
    }

    async getEventById(id) {
        return await eventDAO.findById(id);
    }

    async createEvent(data) {
        return await eventDAO.create(data);
    }

    async updateEvent(id, data) {
        return await eventDAO.update(id, data);
    }
}