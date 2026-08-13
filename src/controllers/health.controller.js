import { HealthService } from '../services/health.service.js';

const healthService = new HealthService();

export const getHealthStatus = async (req, res, next) => {
    try {
        const status = await healthService.getSystemStatus();
        
        res.status(200).json({
            status: 'success',
            payload: status
        });
    } catch (error) {
        next(error); // Si algo falla, va al errorHandler
    }
};