
// Import jsonwebtoken
import jwt from 'jsonwebtoken';

// Import the application configuration
import { config } from '../../config/config.js';

// Import the User model
import { User } from '../../db/models/User.js';

/**
 * Middleware to verify a user's JWT
 * and confirm that the user's account is still active.
 */
export const authTokenHandler = async (req, res, next) => {
  let decoded;

  try {
    // Get the authorization header
    const authHeader = req.headers.authorization;

    // Check whether the token was provided
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Authentication token required.',
      });
    }

    // Extract the token
    const token = authHeader.split(' ')[1];

    // Verify the token
    decoded = jwt.verify(token, config.authAppJwtKey);

  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired authentication token.',
    });
  }

  try {
    // Retrieve the user from the database
    const user = await User.findByPk(decoded.id);

    // Check whether the user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'User account not found.',
      });
    }

    // Check whether the account is active
    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        error: 'Your account has been deactivated. Please contact the administrator.',
      });
    }

    // Attach authenticated user information to the request
    req.user = {
      id: user.id,
      email: user.email,
      role: decoded.role,
    };

    return next();

  } catch (error) {
    // Pass database or unexpected errors to Express error handling
    return next(error);
  }
};
