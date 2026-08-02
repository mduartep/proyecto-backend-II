import eventModel from "../models/event.model.js";

export async function getAllEvent(req, res, next){
    try {
        const events = await eventModel.find();
        res.status(200).json({ status: 'success', payload: events });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno del servidor' });
    }
};

export async function createEvent(req, res) {
    try {
        const { title, descripcion, category, date, location, capacity, price, status } = req.body;
        const eventData = { title, descripcion, category, date, location, capacity, price, status, organizer: req.user.id };
        const newEvent = await eventModel.create(eventData);
        res.status(201).json({ status: 'success', payload: newEvent });
    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno' });
    }
}

export async function updateEvent(req, res) {
    try {
        const { id } = req.params;
        const event = await eventModel.findById(id);

        if (!event) {
            return res.status(404).json({ status: 'error', message: 'Evento no encontrado' });
        }

        // Validar que usuario tenga rol "admin" o que sea el organizador del evento
        if (req.user.role !== 'admin' && event.organizer.toString() !== req.user.id.toString()) {
            return res.status(403).json({ 
                status: 'error', 
                message: 'No tiene permiso para modificar un evento que no creo' 
            });
        }

        const updatedEvent = await eventModel.findByIdAndUpdate(id, req.body, { returnDocument: 'after' });
        res.status(200).json({ status: 'success', payload: updatedEvent });

    } catch (error) {
        res.status(500).json({ status: 'error', message: 'Error interno' });
    }
};