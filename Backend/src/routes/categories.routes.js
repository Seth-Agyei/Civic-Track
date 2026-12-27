
import { Router } from 'express';

import { authTokenHandler } from '../middlewares/tokenHandlers/authTokenHandler.js';
import { checkRole } from '../middlewares/checkRole.js';

import { listAllCategories } from '../controllers/category/listAll.js';
import { createOne } from '../controllers/category/createOne.js';
import { updateOne } from '../controllers/category/updateOne.js';
import { deleteOne } from '../controllers/category/deleteOne.js';

const categoriesRoutes = Router();

// Retrieve categories (public access)
categoriesRoutes.get('/', listAllCategories);

// Require authentication and Administrator role for management
categoriesRoutes.use(authTokenHandler);
categoriesRoutes.use(checkRole(['Administrator']));

// Create a category
categoriesRoutes.post('/', createOne);

// Update a category
categoriesRoutes.patch('/:id', updateOne);

// Delete a category
categoriesRoutes.delete('/:id', deleteOne);

export default categoriesRoutes;
