// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to retrieve one user by ID.
 *
 * Extracts the user's ID from the request parameters
 * and delegates the retrieval operation to UserService.
 *
 * @param {Object} req - The Express request object.
 * @param {string} req.params.id - The ID of the user to retrieve.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the user information.
 */
export const listOne = async (req, res, next) => {

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate the user retrieval operation to the service
    const response = await userManager.listOne(req.params.id);

    // Send a successful response with the user's information
    return res.status(200).json({
      success: true,
      message: 'User retrieved successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to retrieve the user.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};