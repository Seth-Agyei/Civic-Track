
// Import JWT authentication middleware
import { authTokenHandler } from '../middlewares/tokenHandlers/authTokenHandler.js';

// Import role authorization middleware
import { checkRole } from '../middlewares/checkRole.js';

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

// Register a new citizen account (public)
userRoutes.post('/', createOne);

// Allow only administrators to create another user
userRoutes.post(
  '/add',
  authTokenHandler,
  checkRole(['Administrator']),
  addOne
);

// Retrieve all users (Administrator only)
userRoutes.get(
  '/',
  authTokenHandler,
  checkRole(['Administrator']),
  listAll
);

// Find a user by email (Administrator only)
userRoutes.get(
  '/email/:email',
  authTokenHandler,
  checkRole(['Administrator']),
  findByEmail
);

// Retrieve one user by ID (Administrator only)
userRoutes.get(
  '/:id',
  authTokenHandler,
  checkRole(['Administrator']),
  listOne
);

// Update user details (Administrator only)
userRoutes.patch(
  '/:id',
  authTokenHandler,
  checkRole(['Administrator']),
  updateOne
);

// Deactivate a user (Administrator only)
userRoutes.patch(
  '/:id/deactivate',
  authTokenHandler,
  checkRole(['Administrator']),
  deactivateOne
);

// Activate a user (Administrator only)
userRoutes.patch(
  '/:id/activate',
  authTokenHandler,
  checkRole(['Administrator']),
  activateOne
);

// Export the router
export default userRoutes;
