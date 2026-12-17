// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to find a user by email address.
 *
 * Extracts the user's email from the request parameters,
 * delegates the lookup operation to UserService, and sends the response.
 *
 * @param {Object} req - The Express request object.
 * @param {string} req.params.email - The email address to search for.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the user information.
 */
export const findByEmail = async (req, res, next) => {

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate the email lookup operation to the service
    const response = await userManager.findByEmail(req.params.email);

    // Send a successful response with the user's information
    return res.status(200).json({
      success: true,
      message: 'User found successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to find the user.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};