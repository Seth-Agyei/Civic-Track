
import { Router } from 'express';

import { authTokenHandler } from '../middlewares/tokenHandlers/authTokenHandler.js';
import { checkRole } from '../middlewares/checkRole.js';

import { listAllDepartments } from '../controllers/department/listAll.js';
import { createOne } from '../controllers/department/createOne.js';
import { updateOne } from '../controllers/department/updateOne.js';
import { deleteOne } from '../controllers/department/deleteOne.js';

const departmentRoutes = Router();

// Retrieve departments (public access)
departmentRoutes.get('/', listAllDepartments);

// Require authentication and Administrator role for management
departmentRoutes.use(authTokenHandler);
departmentRoutes.use(checkRole(['Administrator']));

// Create a department
departmentRoutes.post('/', createOne);

// Update a department
departmentRoutes.patch('/:id', updateOne);

// Delete a department
departmentRoutes.delete('/:id', deleteOne);

export default departmentRoutes;
