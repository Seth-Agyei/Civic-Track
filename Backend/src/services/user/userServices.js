// Import Boom for HTTP-friendly error handling
import Boom from '@hapi/boom';

// Import the User model
import { User } from '../../db/models/User.js';

// Import the Role model
import { Role } from '../../db/models/Role.js';

// Import the Sequelize instance
import { sequelize } from '../../libraries/DBConnections.js';

// Import the password hashing utility
import { hashPassword } from '../../utils/auth/passwordHash.js';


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
 * Create a new user through public registration.
 *
 * @param {Object} newUser - New user registration details
 * @returns {Object} Created user information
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

    // Find the Citizen role
    const citizenRole = await Role.findOne({
      where: { name: 'Citizen' },
      transaction,
    });

    if (!citizenRole) {
      throw Boom.badImplementation('Citizen role not found');
    }

    // Hash the user's password before saving
    const passwordHash = await hashPassword(newUser.password);

    // Create the user record with the Citizen role
    const createdUser = await User.create(
      {
        roleId: citizenRole.id,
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
    // Roll back the transaction if it has not already finished
    if (!transaction.finished) {
      await transaction.rollback();
    }

    if (error.isBoom) throw error;

    throw Boom.badImplementation(error.message);
  }
}

/**
 * Create a new user through administrator access.
 *
 * @param {Object} newUser - New user details
 * @returns {Object} Created user information
 */
async addOne(newUser) {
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

    // Check whether the specified role exists
    const role = await Role.findByPk(newUser.roleId, {
      transaction,
    });

    if (!role) {
      throw Boom.badRequest('Invalid role ID');
    }

    // Hash the user's password before saving
    const passwordHash = await hashPassword(newUser.password);

    // Create the user record with the administrator-selected role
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
    // Roll back the transaction if it has not already finished
    if (!transaction.finished) {
      await transaction.rollback();
    }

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
    // Check whether update data was provided
    if (!updatedData || Object.keys(updatedData).length === 0) {
      throw Boom.badRequest('No data provided');
    }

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

    // Check whether any permitted fields were provided
    if (Object.keys(dataToUpdate).length === 0) {
      throw Boom.badRequest('No valid fields provided for update');
    }

    // Update the user record
    await user.update(dataToUpdate, { transaction });

    // Commit the transaction
    await transaction.commit();

    // Return updated user information without the password hash
    return this._formatUser(user);

  } catch (error) {
    // Roll back the transaction if something goes wrong
    if (!transaction.finished) {
      await transaction.rollback();
    }

    if (error.isBoom) throw error;

    throw Boom.badImplementation(error.message);
  }
}


/**
 * Deactivate an existing user account.
 *
 * @param {Number} id - User ID
 * @returns {Object} Updated user information
 */
async deactivateOne(id) {
  try {
    // Find the user by ID
    const user = await User.findByPk(id);

    // Check whether the user exists
    if (!user) {
      throw Boom.notFound('User not found');
    }

    // Check whether the account is already inactive
    if (user.status === 'inactive') {
      throw Boom.badRequest('Account is already inactive');
    }

    // Change the account status to inactive
    await user.update({ status: 'inactive' });

    // Return updated user information without the password hash
    return this._formatUser(user);

  } catch (error) {
    // Preserve existing Boom errors
    if (error.isBoom) throw error;

    // Handle unexpected errors
    throw Boom.badImplementation('Unable to deactivate user');
  }
}

/**
 * Activate an existing user account.
 *
 * @param {Number} id - User ID
 * @returns {Object} Updated user information
 */
async activateOne(id) {
  try {
    // Find the user by ID
    const user = await User.findByPk(id);

    // Check whether the user exists
    if (!user) {
      throw Boom.notFound('User not found');
    }

    // Check whether the account is already active
    if (user.status === 'active') {
      throw Boom.badRequest('Account is already active');
    }

    // Change the account status to active
    await user.update({ status: 'active' });

    // Return updated user information without the password hash
    return this._formatUser(user);

  } catch (error) {
    // Preserve existing Boom errors
    if (error.isBoom) throw error;

    // Handle unexpected errors
    throw Boom.badImplementation('Unable to activate user');
  }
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
   * find by email
   * @param {*} email 
   * @returns 
   */
async findByEmail(email) {
  const user = await User.findOne({
    where: { email },
  });

  if (!user) {
    throw Boom.notFound('User not found');
  }

  return this._formatUser(user);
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

