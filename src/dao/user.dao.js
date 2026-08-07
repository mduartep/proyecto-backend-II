import userModel from '../models/user.model.js';

export class UserDAO {
    async findById(id) {
        const buscado = await userModel.findById(id);
        console.log('UserDAO.findById:', id, ' y respondiendo con userModel.findById(id)', buscado);
        return buscado; 
    }

    async findOne(filter) {
        const encontrado = await userModel.findOne(filter);
        console.log('UserDAO.findOne:', filter, ' y respondiendo con userModel.findOne(filter)', encontrado);
        return encontrado;
    }

    async create(data) {
        const creado = await userModel.create(data);
        console.log('UserDAO.create:', data, ' y respondiendo con userModel.create(data)', creado);
        return creado;
    }
}