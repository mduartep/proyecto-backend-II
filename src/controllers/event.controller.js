import { EventService } from '../services/event.service.js';
import { EventResponseDTO } from '../dto/event.dto.js';

const eventService = new EventService();

export const getEvents = async (req, res, next) => {
    try {
        const { data, total } = await eventService.getEvents(req.query);
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        res.status(200).json({
            status: 'success',
            data: data.map(e => new EventResponseDTO(e)),
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        });
    } catch (err) { next(err); }
};

export const getEventById = async (req, res, next) => {
    try {
        const event = await eventService.getEventById(req.params.id);
        const payload = new EventResponseDTO(event);
        res.status(200).json({ status: 'success', payload: payload });
     } catch (err) { next(err); }
};

export const createEvent = async (req, res, next) => {
    try {
        const newEvent = await eventService.createEvent(req.body, req.user);
        const payload = new EventResponseDTO(newEvent);
        res.status(201).json({ status: 'success', payload: payload });
    } catch (err) { next(err); }
};

export const updateEvent = async (req, res, next) => {
    try {
        const updatedEvent = await eventService.updateEvent(req.params.id, req.body, req.user);
        const payload = new EventResponseDTO(updatedEvent);
        res.status(200).json({ status: 'success', payload: payload });
    } catch (err) { next(err); }
};

export const cancelEvent = async (req, res, next) => {
    try {
        // Ejecutamos la acción de cancelar
        const cancelledEvent = await eventService.cancelEvent(req.params.id, req.user);
        const payload = new EventResponseDTO(cancelledEvent);
        res.status(200).json({ status: 'success', payload: payload });
    } catch (err) { next(err); }
};
