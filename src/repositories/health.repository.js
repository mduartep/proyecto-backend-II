import { HealthDAO } from '../dao/health.dao.js';

const healthDAO = new HealthDAO();

export class HealthRepository {
    async getDatabaseStatus() {
        return await healthDAO.checkDatabaseConnection();
    }
}