// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';
/**
 * Controller function to update an existing user's information.
 *
 * Extracts the user's ID from the request parameters and
 * the updated details from the request body.
 *
 * @param {Object} req - The Express request object.
 * @param {string} req.params.id - The ID of the user to update.
 * @param {Object} req.body - The updated user details.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the update result.
 */
export const updateOne = async (req, res, next) => {

  // Collect the permitted user details from the request body
  const updatedUser = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    phoneNumber: req.body.phoneNumber,
  };

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate the update operation to the service
    const response = await userManager.updateOne(
      req.params.id,
      updatedUser
    );

    // Send a successful update response
    return res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to update the user.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};