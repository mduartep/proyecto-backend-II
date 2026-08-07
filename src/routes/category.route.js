import { Router } from 'express';
import { getCategories, createCategory, updateCategory } from '../controllers/category.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';
import { authorizeRoles } from '../middlewares/authorize.middleware.js';

const router = Router();

// cualquiera puede ver las categorías de las obras
router.get('/', getCategories);

// solo los Administradores pueden crear y modificar categorías
router.post('/', authenticateJWT, authorizeRoles('admin'), createCategory);
router.put('/:id', authenticateJWT, authorizeRoles('admin'), updateCategory);

export default router;