import { HealthRepository } from '../repositories/health.repository.js';

const healthRepository = new HealthRepository();

export class HealthService {
    async getSystemStatus() {
        const dbStatus = await healthRepository.getDatabaseStatus();
        
        return {
            uptime: process.uptime(),
            database: dbStatus
        };
    }
}
