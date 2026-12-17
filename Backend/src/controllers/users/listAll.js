// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to retrieve all users.
 *
 * Delegates the retrieval operation to UserService
 * and sends the returned user records in the response.
 *
 * @param {Object} req - The Express request object.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response containing all users.
 */
export const listAll = async (req, res, next) => {

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate the retrieval operation to the service
    const response = await userManager.listAll();

    // Send a successful response with all users
    return res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to retrieve the users.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};