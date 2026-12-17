// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the UserService class
import { UserService } from '../../services/user/userServices.js';

/**
 * Controller function to register a new citizen.
 *
 * Extracts the user's registration details from the request body,
 * delegates user creation to UserService, and sends the response.
 *
 * @param {Object} req - The Express request object.
 * @param {string} req.body.firstName - The user's first name.
 * @param {string} req.body.lastName - The user's last name.
 * @param {string} req.body.email - The user's email address.
 * @param {string} req.body.password - The user's password.
 * @param {string} req.body.phoneNumber - The user's phone number.
 * @param {Object} res - The Express response object.
 * @param {Function} next - The next middleware function.
 * @returns {Promise<void>} Sends a JSON response with the registration result.
 */
export const createOne = async (req, res, next) => {

  // Collect the registration details from the request body
  const newUser = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    phoneNumber: req.body.phoneNumber,
  };

  // Create an instance of the UserService class
  const userManager = new UserService();

  try {
    // Delegate user registration to the service
    const response = await userManager.createOne(newUser);

    // Send a successful registration response
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: response,
    });

  } catch (err) {

    // Convert the error into a Boom-compatible error
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to register the user.',
    });

    // Pass the error to the next middleware
    next(boomError);
  }
};