
import Boom from '@hapi/boom';
import { Op } from 'sequelize';
import { Department } from '../../db/models/Department.js';
import { Category } from '../../db/models/Category.js';
import { DepartmentPersonnel } from '../../db/models/DepartmentPersonnel.js';

export class DepartmentService {
  async listAll() {
    return Department.findAll({
      order: [['name', 'ASC']],
    });
  }

  async createOne(departmentData) {
    const { name, description, email, phoneNumber } = departmentData;

    if (!name || !name.trim()) {
      throw Boom.badRequest('Department name is required');
    }

    if (!email || !email.trim()) {
      throw Boom.badRequest('Department email is required');
    }

    if (name.trim().length > 100) {
      throw Boom.badRequest('Department name cannot exceed 100 characters');
    }

    if (description && description.length > 255) {
      throw Boom.badRequest('Description cannot exceed 255 characters');
    }

    if (phoneNumber && phoneNumber.length > 20) {
      throw Boom.badRequest('Phone number cannot exceed 20 characters');
    }

    const existingDepartment = await Department.findOne({
      where: {
        [Op.or]: [
          { name: name.trim() },
          { email: email.trim() },
        ],
      },
    });

    if (existingDepartment) {
      throw Boom.conflict('A department with this name or email already exists');
    }

    return Department.create({
      name: name.trim(),
      description: description?.trim() || null,
      email: email.trim(),
      phoneNumber: phoneNumber?.trim() || null,
    });
  }

  async updateOne(id, updatedData) {
    const department = await Department.findByPk(id);

    if (!department) {
      throw Boom.notFound('Department not found');
    }

    const { name, description, email, phoneNumber } = updatedData;

    if (
      name !== undefined &&
      (!name.trim() || name.trim().length > 100)
    ) {
      throw Boom.badRequest('Department name must be between 1 and 100 characters');
    }

    if (
      email !== undefined &&
      (!email.trim() || email.trim().length > 254)
    ) {
      throw Boom.badRequest('A valid department email is required');
    }

    if (description !== undefined && description.length > 255) {
      throw Boom.badRequest('Description cannot exceed 255 characters');
    }

    if (phoneNumber !== undefined && phoneNumber.length > 20) {
      throw Boom.badRequest('Phone number cannot exceed 20 characters');
    }

    const duplicate = await Department.findOne({
      where: {
        id: { [Op.ne]: id },
        [Op.or]: [
          ...(name !== undefined ? [{ name: name.trim() }] : []),
          ...(email !== undefined ? [{ email: email.trim() }] : []),
        ],
      },
    });

    if (duplicate) {
      throw Boom.conflict('Another department already uses this name or email');
    }

    const changes = {};

    if (name !== undefined) changes.name = name.trim();
    if (description !== undefined) changes.description = description.trim() || null;
    if (email !== undefined) changes.email = email.trim();
    if (phoneNumber !== undefined) changes.phoneNumber = phoneNumber.trim() || null;

    if (Object.keys(changes).length === 0) {
      throw Boom.badRequest('No department details were provided to update');
    }

    await department.update(changes);
    return department;
  }

  async deleteOne(id) {
    const department = await Department.findByPk(id);

    if (!department) {
      throw Boom.notFound('Department not found');
    }

    const [categoryCount, personnelCount] = await Promise.all([
      Category.count({ where: { departmentId: id } }),
      DepartmentPersonnel.count({ where: { departmentId: id } }),
    ]);

    if (categoryCount > 0 || personnelCount > 0) {
      throw Boom.conflict(
        'This department cannot be deleted because it has categories or personnel assigned to it',
      );
    }

    await department.destroy();
    return { message: 'Department deleted successfully' };
  }
}
