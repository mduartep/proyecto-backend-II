import ticketModel from '../models/ticket.model.js';
import mongoose from 'mongoose';

export class TicketDAO {
    async create(data) {
        return await ticketModel.create(data);
    }

    async findById(id) {
        return await ticketModel.findById(id).populate('user').populate('event');
    }

    async findByUser(userId) {
        return await ticketModel.find({ user: userId }).populate('event');
    }

    async findActiveByUserAndEvent(userId, eventId) {
        return await ticketModel.findOne({ user: userId, event: eventId, status: 'confirmed' });
    }

    async getReservedQuantityByEvent(eventId) {
        const result = await ticketModel.aggregate([
            { $match: { event: new mongoose.Types.ObjectId(eventId), status: 'confirmed' } },
            { $group: { _id: '$event', totalReserved: { $sum: '$quantity' } } }
        ]);
        const suma = result.length > 0 ? result[0].totalReserved : 0;
        console.log('Total reserved tickets for event', eventId, ':', result, suma);
        return suma;
    }

    async update(id, data) {
        return await ticketModel.findByIdAndUpdate(id, data, { returnDocument: 'after' }).populate('user').populate('event');
    }
}