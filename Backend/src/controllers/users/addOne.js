// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to create a new user through administrator access.
 *
 * @param {Object} req - The Express request object.
 * @param {Object} req.body - The new user's details.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the operation result.
 */
export const addOne = async (req, res, next) => {

  // Collect the new user's details from the request body
  const newUser = {
    roleId: req.body.roleId,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    phoneNumber: req.body.phoneNumber,
  };

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate user creation to the service
    const response = await userManager.addOne(newUser);

    // Send a successful response
    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to create the user in the database.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};