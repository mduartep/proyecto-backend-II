import eventModel from '../models/event.model.js';

export class eventDAO {
    async getPaginated(filter, options) {
        const data = await eventModel.find(filter)
            .sort(options.sort)
            .skip(options.skip)
            .limit(options.limit);
        const total = await eventModel.countDocuments(filter);
        return { data, total };
    }
    
    async getById(id) {
        return await eventModel.findById(id);
    }
    
    async create(data) {
        return await eventModel.create(data);
    }
    
    async update(id, data) {
        return await eventModel.findByIdAndUpdate(id, data, { returnDocument: 'after' });
    }
}