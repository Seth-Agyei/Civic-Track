// Import Router from Express
import { Router } from 'express';

// Import the login controller
import { login } from '../controllers/auth/login.js';

// Create the authentication router
const authRoutes = Router();

// Register the login route
authRoutes.post('/login', login);

// Export the authentication router
export default authRoutes;