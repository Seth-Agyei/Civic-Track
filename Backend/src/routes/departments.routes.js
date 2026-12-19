
import { Router } from 'express';
import { listAllDepartments } from '../controllers/departments/listAll.js';

const departmentsRoutes = Router();

// Get all departments
departmentsRoutes.get('/', listAllDepartments);

export default departmentsRoutes;
