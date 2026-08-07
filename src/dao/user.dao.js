import userModel from '../models/user.model.js';

export class UserDAO {
    async findById(id) {
        const buscado = await userModel.findById(id);
        return buscado; 
    }

    async findOne(filter) {
        const encontrado = await userModel.findOne(filter);
        return encontrado;
    }

    async create(data) {
        const creado = await userModel.create(data);
        return creado;
    }
}