import { eventService } from '../services/event.service.js';

const objEventService = new eventService();

export const getEvents = async (req, res) => {
    try {
        const result = await objEventService.getEvents(req.query);
        res.status(200).json({ status: 'success', ...result });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

export const getEventById = async (req, res) => {
    try {
        const event = await objEventService.getEventById(req.params.id);
        res.status(200).json({ status: 'success', payload: event });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};

export const createEvent = async (req, res) => {
    try {
        const newEvent = await objEventService.createEvent(req.body, req.user);
        res.status(201).json({ status: 'success', payload: newEvent });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};

export const updateEvent = async (req, res) => {
    try {
        const updatedEvent = await objEventService.updateEvent(req.params.id, req.body, req.user);
        res.status(200).json({ status: 'success', payload: updatedEvent });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};

export const cancelEvent = async (req, res) => {
    try {
        // Ejecutamos la acción de cancelar
        const cancelledEvent = await objEventService.cancelEvent(req.params.id, req.user);
        res.status(200).json({ status: 'success', payload: cancelledEvent });
    } catch (error) {
        const [code, msg] = error.message.split('|');
        res.status(code ? parseInt(code) : 500).json({ status: 'error', message: msg || error.message });
    }
};