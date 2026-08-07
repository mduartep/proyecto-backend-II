import eventModel from '../models/event.model.js';

export class EventDAO {
    async getPaginated(filter, options) {
        const data = await eventModel.find(filter)
            .sort(options.sort)
            .skip(options.skip)
            .limit(options.limit)
            .populate('category')
            .populate('organizer');
        const total = await eventModel.countDocuments(filter);
        return { data, total };
    }

    async findById(id) {
        return await eventModel.findById(id).populate('category').populate('organizer');
    }

    async create(data) {
        return await eventModel.create(data);
    }

    async update(id, data) {
        return await eventModel.findByIdAndUpdate(id, data, { returnDocument: 'after' }).populate('category').populate('organizer');
    }
}