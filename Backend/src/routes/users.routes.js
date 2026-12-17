
// Import Express Router
import { Router } from 'express';

// Import user management controllers
import {
  addOne,
  createOne,
  updateOne,
  deactivateOne,
  activateOne,
  listOne,
  listAll,
  findByEmail
} from '../controllers/users/index.js';

// Create the user router
const userRoutes = Router();

// Register a new citizen account
userRoutes.post('/', createOne);

// Allow an administrator to create another user
userRoutes.post('/add', addOne);

// Retrieve all users
userRoutes.get('/', listAll);

// Find a user by email
userRoutes.get('/email/:email', findByEmail);

// Retrieve one user by ID
userRoutes.get('/:id', listOne);

// Update user details
userRoutes.patch('/:id', updateOne);

// Deactivate a user
userRoutes.patch('/:id/deactivate', deactivateOne);

// Activate a user
userRoutes.patch('/:id/activate', activateOne);

// Export the router
export default userRoutes;
