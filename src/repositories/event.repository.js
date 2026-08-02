import { eventDAO } from '../dao/event.dao.js';


const objEventDAO = new eventDAO();

export class eventRepository {
    async getEvents(filter, options) {
        return await objEventDAO.getPaginated(filter, options);
    }
    async getEventById(id) {
        return await objEventDAO.getById(id);
    }
    async createEvent(data) {
        return await objEventDAO.create(data);
    }
    async updateEvent(id, data) {
        return await objEventDAO.update(id, data);
    }
}