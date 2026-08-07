import { CategoryService } from '../services/category.service.js';
import { CategoryResponseDTO } from '../dto/category.dto.js';

const categoryService = new CategoryService();

export const getCategories = async (req, res, next) => {
    try {
        const rawCategories = await categoryService.getAllCategories();
        // Transformar el array de documentos a DTO
        const payload = rawCategories.map(cat => new CategoryResponseDTO(cat));
        res.status(200).json({ status: 'success', payload });
    } catch (error) {
        next(error);
    }
};

export const createCategory = async (req, res, next) => {
    try {
        const rawCategory = await categoryService.createCategory(req.body);
        const payload = new CategoryResponseDTO(rawCategory);
        res.status(201).json({ status: 'success', payload });
    } catch (error) {
        next(error);
    }
};

export const updateCategory = async (req, res, next) => {
    try {
        const rawCategory = await categoryService.updateCategory(req.params.id, req.body);
        const payload = new CategoryResponseDTO(rawCategory);
        res.status(200).json({ status: 'success', payload });
    } catch (error) {
        next(error);
    }
};