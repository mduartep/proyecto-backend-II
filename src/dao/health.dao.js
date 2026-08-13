import mongoose from 'mongoose';

export class HealthDAO {
    async checkDatabaseConnection() {
        // Chequeo para saber si la conexión a la base de datos está activa
        return mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    }
}