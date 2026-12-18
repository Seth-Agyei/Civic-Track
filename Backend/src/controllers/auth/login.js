// Import the authentication service
import { AuthService } from '../../services/auth/authServices.js';

// Create an instance of the authentication service
const authService = new AuthService();

/**
 * Controller to authenticate a user.
 */
export const login = async (req, res, next) => {
  try {
    // Get login credentials from the request body
    const credentials = req.body;

    // Authenticate the user
    const result = await authService.login(credentials);

    // Return the authentication token and user information
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });

  } catch (error) {
    // Pass errors to the centralized error handler
    return next(error);
  }
};