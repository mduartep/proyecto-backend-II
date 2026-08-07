import { CategoryDAO } from '../dao/category.dao.js';

const categoryDAO = new CategoryDAO();

export class CategoryRepository {
    async getAllCategories() {
        return await categoryDAO.findAll();
    }

    async getCategoryById(id) {
        return await categoryDAO.findById(id);
    }

    async getCategoryByName(name) {
        return await categoryDAO.findByName(name);
    }

    async createCategory(data) {
        return await categoryDAO.create(data);
    }

    async updateCategory(id, data) {
        return await categoryDAO.update(id, data);
    }

    async deleteCategory(id) {
        return await categoryDAO.delete(id);
    }
}