
import { Router } from 'express';
import { listAllCategories } from '../controllers/category/listAll.js';

const categoriesRoutes = Router();

// Get all categories
categoriesRoutes.get('/', listAllCategories);

export default categoriesRoutes;
