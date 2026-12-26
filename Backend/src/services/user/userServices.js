
import Boom from '@hapi/boom';

import { User } from '../../db/models/User.js';
import { Role } from '../../db/models/Role.js';
import { DepartmentPersonnel } from '../../db/models/DepartmentPersonnel.js';
import { Department } from '../../db/models/Department.js';

import { sequelize } from '../../libraries/DBConnections.js';
import { hashPassword } from '../../utils/auth/passwordHash.js';

export class UserService {

  // Format user data and prevent password hashes from being exposed
  _formatUser(user, includePassword = false) {
    if (!user) return null;

    const userData = user.get({ plain: true });

    if (!includePassword) {
      delete userData.passwordHash;
    }

    return userData;
  }

  // Register a new Citizen
  async createOne(newUser) {
    const transaction = await sequelize.transaction();

    try {
      const existingUser = await User.findOne({
        where: { email: newUser.email },
        transaction,
      });

      if (existingUser) {
        throw Boom.conflict('Email address already exists');
      }

      const citizenRole = await Role.findOne({
        where: { name: 'Citizen' },
        transaction,
      });

      if (!citizenRole) {
        throw Boom.badImplementation('Citizen role not found');
      }

      const passwordHash = await hashPassword(newUser.password);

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

      await transaction.commit();

      return this._formatUser(createdUser);

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation(error.message);
    }
  }

  // Create a Responsible Department Personnel account through administrator access
  async addOne(newUser) {
    const transaction = await sequelize.transaction();

    try {
      // Check whether email already exists
      const existingUser = await User.findOne({
        where: { email: newUser.email },
        transaction,
      });

      if (existingUser) {
        throw Boom.conflict('Email address already exists');
      }

      // Find the personnel role directly from the database
      // The frontend does not need to supply a role ID.
      const role = await Role.findOne({
        where: { name: 'Responsible Department Personnel' },
        transaction,
      });

      if (!role) {
        throw Boom.badImplementation(
          'Responsible Department Personnel role not found'
        );
      }

      // Department is compulsory for department personnel
      if (!newUser.departmentId) {
        throw Boom.badRequest(
          'Department is required for department personnel'
        );
      }

      // Validate selected department
      const department = await Department.findByPk(
        newUser.departmentId,
        { transaction }
      );

      if (!department) {
        throw Boom.badRequest('Invalid department ID');
      }

      // Hash password
      const passwordHash = await hashPassword(newUser.password);

      // Create user account
      const createdUser = await User.create(
        {
          roleId: role.id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          passwordHash,
          phoneNumber: newUser.phoneNumber,
        },
        { transaction }
      );

      // Create linked department personnel record
      await DepartmentPersonnel.create(
        {
          userId: createdUser.id,
          departmentId: newUser.departmentId,
        },
        { transaction }
      );

      // Commit both records together
      await transaction.commit();

      return this._formatUser(createdUser);

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation(error.message);
    }
  }

  // Update an existing user
  async updateOne(id, updatedData) {
    const transaction = await sequelize.transaction();

    try {
      if (!updatedData || Object.keys(updatedData).length === 0) {
        throw Boom.badRequest('No data provided');
      }

      const user = await User.findByPk(id, { transaction });

      if (!user) {
        throw Boom.notFound('User not found');
      }

      if (updatedData.email && updatedData.email !== user.email) {
        const existingUser = await User.findOne({
          where: { email: updatedData.email },
          transaction,
        });

        if (existingUser) {
          throw Boom.conflict('Email address already exists');
        }
      }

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

      if (Object.keys(dataToUpdate).length === 0) {
        throw Boom.badRequest('No valid fields provided for update');
      }

      await user.update(dataToUpdate, { transaction });

      await transaction.commit();

      return this._formatUser(user);

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation(error.message);
    }
  }

  // Deactivate a user account
  async deactivateOne(id) {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        throw Boom.notFound('User not found');
      }

      if (user.status === 'inactive') {
        throw Boom.badRequest('Account is already inactive');
      }

      await user.update({ status: 'inactive' });

      return this._formatUser(user);

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to deactivate user');
    }
  }

  // Activate a user account
  async activateOne(id) {
    try {
      const user = await User.findByPk(id);

      if (!user) {
        throw Boom.notFound('User not found');
      }

      if (user.status === 'active') {
        throw Boom.badRequest('Account is already active');
      }

      await user.update({ status: 'active' });

      return this._formatUser(user);

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to activate user');
    }
  }

  // Retrieve one user by ID
  async listOne(id) {
    const user = await User.findByPk(id);

    if (!user) {
      throw Boom.notFound('User not found');
    }

    return this._formatUser(user);
  }

  // Find a user by email
  async findByEmail(email) {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      throw Boom.notFound('User not found');
    }

    return this._formatUser(user);
  }

  // Retrieve all users with roles and department information
  async listAll() {
    const users = await User.findAll({
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['id', 'name'],
        },
        {
          model: DepartmentPersonnel,
          as: 'departmentPersonnel',
          required: false,
          include: [
            {
              model: Department,
              as: 'department',
              attributes: ['id', 'name'],
            },
          ],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return users.map((user) => this._formatUser(user));
  }
}
