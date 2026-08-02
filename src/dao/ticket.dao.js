import ticketModel from '../models/ticket.model.js';
import mongoose from 'mongoose';

export class ticketDAO {
    async create(data) { return await ticketModel.create(data); }
    
    async findById(id) { return await ticketModel.findById(id).populate('event'); }
    
    // Busca los tickets de un usuario con los datos principales del evento
    async findByUser(userId) { 
        return await ticketModel.find({ user: userId }).populate('event', 'title date location'); 
    }
    
    // Busca los tickets de un evento (Para organizadores)
    async findByEvent(eventId) { 
        return await ticketModel.find({ event: eventId }).populate('user', 'first_name last_name email'); 
    }
    
    async findActiveByUserAndEvent(userId, eventId) { 
        return await ticketModel.findOne({ user: userId, event: eventId, status: 'confirmed' }); 
    }
    
    // Suma la cantidad de cupos ocupados de tickets confirmados
    async getReservedQuantityByEvent(eventId) {
        const result = await ticketModel.aggregate([
            { $match: { event: new mongoose.Types.ObjectId(eventId), status: 'confirmed' } },
            { $group: { _id: '$event', totalReserved: { $sum: '$quantity' } } }
        ]);
        return result?.totalReserved || 0;
    }
    
    async update(id, data) { return await ticketModel.findByIdAndUpdate(id, data, { returnDocument: 'after' }); }
}
