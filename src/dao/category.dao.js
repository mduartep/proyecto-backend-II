import categoryModel from '../models/category.model.js';

export class CategoryDAO {
    async findAll() {
        return await categoryModel.find({});
    }

    async findById(id) {
        return await categoryModel.findById(id);
    }

    async findByName(name) {
        // Buscamos con una expresión regular insensible a mayúsculas/minúsculas
        return await categoryModel.findOne({ 
            name: { $regex: new RegExp(`^${name}$`, 'i') } 
        });
    }

    async create(data) {
        return await categoryModel.create(data);
    }

    async update(id, data) {
        return await categoryModel.findByIdAndUpdate(id, data, { returnDocument: 'after' });
    }

    async delete(id) {
        return await categoryModel.findByIdAndDelete(id);
    }
}