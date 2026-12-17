
// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the User model
import { User } from '../db/models/user.js';

// Import the Sequelize instance
import { sequelize } from '../libraries/DBConnections.js';

// Import the password hashing utility
import { hashPassword } from '../utils/auth/passwordHash.js';

/**
 * Service class for managing user operations.
 */
export class UserService {

  /**
   * Format user data before returning it.
   * Prevents password hashes from being exposed.
   *
   * @param {Object} user - User database record
   * @param {Boolean} includePassword - Whether to include password hash
   * @returns {Object} Formatted user data
   */

  _formatUser(user, includePassword = false) {
    if (!user) return null;

    const userData = user.get({ plain: true });

    if (!includePassword) {
      delete userData.passwordHash;
    }

    return userData;
  }

  /**
   * Create a new user.
   *
   * @param {Object} newUser - New user information
   * @returns {Object} Created user
   */
  
  async createOne(newUser) {
    const transaction = await sequelize.transaction();

    try {
      // Check whether the email already exists
      const existingUser = await User.findOne({
        where: { email: newUser.email },
        transaction,
      });

      if (existingUser) {
        throw Boom.conflict('Email address already exists');
      }

      // Hash the user's password before saving
      const passwordHash = await hashPassword(newUser.password);

      // Create the user record
      const createdUser = await User.create(
        {
          roleId: newUser.roleId,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          passwordHash,
          phoneNumber: newUser.phoneNumber,
        },
        { transaction }
      );

      // Commit the transaction
      await transaction.commit();

      // Return user information without the password hash
      return this._formatUser(createdUser);

    } catch (error) {
      // Roll back the transaction if something goes wrong
      await transaction.rollback();

      if (error.isBoom) throw error;

      throw Boom.badImplementation(error.message);
    }
  }

  /**
   * Update an existing user.
   *
   * @param {Number} id - User ID
   * @param {Object} updatedData - Updated user information
   * @returns {Object} Updated user
   */
  async updateOne(id, updatedData) {
    const transaction = await sequelize.transaction();

    try {
      // Find the user by ID
      const user = await User.findByPk(id, { transaction });

      if (!user) {
        throw Boom.notFound('User not found');
      }

      // Check whether the new email belongs to another user
      if (updatedData.email && updatedData.email !== user.email) {
        const existingUser = await User.findOne({
          where: { email: updatedData.email },
          transaction,
        });

        if (existingUser) {
          throw Boom.conflict('Email address already exists');
        }
      }

      // Prepare the fields that can be updated
      const allowedFields = [
        'roleId',
        'firstName',
        'lastName',
        'email',
        'phoneNumber',
      ];

      const dataToUpdate = {};

      allowedFields.forEach((field) => {
        if (updatedData[field] !== undefined) {
          dataToUpdate[field] = updatedData[field];
        }
      });

      // Hash a new password if one was provided
      if (updatedData.password) {
        dataToUpdate.passwordHash = await hashPassword(
          updatedData.password
        );
      }

      // Update the user record
      await user.update(dataToUpdate, { transaction });

      // Commit the transaction
      await transaction.commit();

      return this._formatUser(user);

    } catch (error) {
      await transaction.rollback();

      if (error.isBoom) throw error;

      throw Boom.badImplementation(error.message);
    }
  }

  /**
   * Update a user's phone number.
   *
   * @param {Number} id - User ID
   * @param {String} phoneNumber - New phone number
   * @returns {Object} Updated user
   */
  async updatePhones(id, phoneNumber) {
    const user = await User.findByPk(id);

    if (!user) {
      throw Boom.notFound('User not found');
    }

    await user.update({ phoneNumber });

    return this._formatUser(user);
  }

  /**
   * Delete a user.
   *
   * @param {Number} id - User ID
   * @returns {Boolean} Deletion result
   */
  async deleteOne(id) {
    const user = await User.findByPk(id);

    if (!user) {
      throw Boom.notFound('User not found');
    }

    await user.destroy();

    return true;
  }

  /**
   * Find one user using their ID.
   *
   * @param {Number} id - User ID
   * @returns {Object} User information
   */
  async listOne(id) {
    const user = await User.findByPk(id);

    if (!user) {
      throw Boom.notFound('User not found');
    }

    return this._formatUser(user);
  }

  /**
   * Find a user using their email address.
   *
   * @param {String} email - User email
   * @param {Boolean} includePassword - Include password hash for authentication
   * @returns {Object} User information
   */
  async findByEmail(email, includePassword = false) {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      throw Boom.notFound('User not found');
    }

    return this._formatUser(user, includePassword);
  }

  /**
   * Retrieve all users.
   *
   * @returns {Array} List of users
   */
  async listAll() {
    const users = await User.findAll({
      order: [['createdAt', 'DESC']],
    });

    return users.map((user) => this._formatUser(user));
  }
}

