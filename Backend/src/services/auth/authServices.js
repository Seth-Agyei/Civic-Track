// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import bcrypt for password comparison
import bcrypt from 'bcrypt';

// Import jsonwebtoken for generating JWT tokens
import jwt from 'jsonwebtoken';

// Import the User model
import { User } from '../../db/models/User.js';

// Import the Role model
import { Role } from '../../db/models/Role.js';

// Import the application configuration
import { config } from '../../config/config.js';

/**
 * Service class for handling user authentication.
 */
export class AuthService {

  /**
   * Authenticate a user using email and password.
   *
   * @param {Object} credentials - User login details
   * @returns {Object} Authentication token and user information
   */
  async login(credentials) {
    try {

      // Find the user using their email address
      const user = await User.findOne({
        where: { email: credentials.email },
      });

      // Check whether the user exists
      if (!user) {
        throw Boom.unauthorized('Invalid email or password');
      }

      // Check whether the account is active
      if (user.status !== 'active') {
        throw Boom.forbidden('Your account is inactive');
      }

      // Compare the supplied password with the stored password hash
      const passwordMatch = await bcrypt.compare(
        credentials.password,
        user.passwordHash
      );

      // Reject incorrect passwords
      if (!passwordMatch) {
        throw Boom.unauthorized('Invalid email or password');
      }

      // Find the user's role
      const role = await Role.findByPk(user.roleId);

      // Check whether the role exists
      if (!role) {
        throw Boom.badImplementation('User role not found');
      }

      // Generate a JWT authentication token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: role.name,
        },
        config.authAppJwtKey,
        { expiresIn: '1d' }
      );

      // Return the token and safe user information
      return {
        token,
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: role.name,
        },
      };

    } catch (error) {

      // Preserve existing Boom errors
      if (error.isBoom) throw error;

      // Handle unexpected errors
      throw Boom.badImplementation(error.message);
    }
  }
}