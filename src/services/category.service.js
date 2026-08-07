import { CategoryRepository } from '../repositories/category.repository.js';

const categoryRepository = new CategoryRepository();

export class CategoryService {
    async getAllCategories() {
        return await categoryRepository.getAllCategories();
    }

    async createCategory(categoryData) {
        const { name, description } = categoryData;

        // 1. Validación de entrada
        if (!name || name.trim() === '') {
            throw new Error('400|El nombre de la categoría es obligatorio');
        }

        const normalizedName = name.trim();

        // 2. Regla de negocio: Evitar nombres de categorías duplicados
        const existingCategory = await categoryRepository.getCategoryByName(normalizedName);
        if (existingCategory) {
            throw new Error('409|La categoría teatral ya se encuentra registrada');
        }

        // 3. Persistencia mediante el repositorio
        return await categoryRepository.createCategory({
            name: normalizedName,
            description: description ? description.trim() : ''
        });
    }

    async updateCategory(id, categoryData) {
        const { name, description } = categoryData;

        const category = await categoryRepository.getCategoryById(id);
        if (!category) {
            throw new Error('404|Categoría no encontrada');
        }

        let updateFields = {};

        if (name) {
            const normalizedName = name.trim();
            if (normalizedName === '') throw new Error('400|El nombre no puede estar vacío');

            // Validamos si el nuevo nombre existe
            const existing = await categoryRepository.getCategoryByName(normalizedName);
            if (existing && existing._id.toString() !== id) {
                throw new Error('409|Ya existe otra categoría con ese nombre');
            }
            updateFields.name = normalizedName;
        }

        if (description !== undefined) {
            updateFields.description = description.trim();
        }

        return await categoryRepository.updateCategory(id, updateFields);
    }
}
