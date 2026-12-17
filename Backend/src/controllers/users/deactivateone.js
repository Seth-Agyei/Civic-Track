// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to deactivate an existing user account.
 *
 * Extracts the user's ID from the request parameters
 * and delegates the deactivation operation to UserService.
 *
 * @param {Object} req - The Express request object.
 * @param {string} req.params.id - The ID of the user to deactivate.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the operation result.
 */
export const deactivateOne = async (req, res, next) => {

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate the deactivation operation to the service
    const response = await userManager.deactivateOne(req.params.id);

    // Send a successful deactivation response
    return res.status(200).json({
      success: true,
      message: 'User account deactivated successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to deactivate the user account.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};