
// Import the Router class from Express
import { Router } from 'express';

//import routes 
import authRoutes from './auth.routes.js';
import categoriesRoutes from './categories.routes.js';
import departmentRoutes from './departments.routes.js';
import userRoutes from './users.routes.js';
import reportRoutes from './reports.routes.js';



// Function to set up API routes
const routerAPI = (api) => {

  // Create a new router instance
  const router = Router();

  // Mount the router under the API version 1 prefix
  api.use('/api/v1', router);

  // We will register module routes here


  // Register authentication routes
  router.use('/auth', authRoutes);

  // Register users routes
  router.use('/users', userRoutes);

  // Register reports routes
  router.use('/reports', reportRoutes);

  // Register categories routes
  router.use('/categories', categoriesRoutes);

  // Register departments routes
  router.use('/departments', departmentRoutes);

};

// Export the routerAPI function
export default routerAPI;
