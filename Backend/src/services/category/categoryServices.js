
import Boom from '@hapi/boom';

import { Category } from '../../db/models/Category.js';
import { Department } from '../../db/models/Department.js';
import { Report } from '../../db/models/Report.js';

/**
 * Service class for managing infrastructure report categories.
 */
export class CategoryService {

  /**
   * Retrieve all categories with their departments.
   */
  async listAll() {
    try {
      return await Category.findAll({
        include: [
          {
            model: Department,
            as: 'department',
            attributes: ['id', 'name'],
          },
        ],
        order: [['name', 'ASC']],
      });
    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to retrieve categories');
    }
  }

  /**
   * Create a new category.
   */
  async createOne(categoryData) {
    try {
      const name = categoryData.name?.trim();

      if (!name) {
        throw Boom.badRequest('Category name is required');
      }

      if (name.length > 50) {
        throw Boom.badRequest('Category name cannot exceed 50 characters');
      }

      if (
        categoryData.description !== undefined &&
        categoryData.description !== null &&
        typeof categoryData.description !== 'string'
      ) {
        throw Boom.badRequest('Category description must be text');
      }

      if (categoryData.description?.length > 255) {
        throw Boom.badRequest('Category description cannot exceed 255 characters');
      }

      const departmentId = Number(categoryData.departmentId);

      if (!Number.isInteger(departmentId) || departmentId <= 0) {
        throw Boom.badRequest('A valid department is required');
      }

      const department = await Department.findByPk(departmentId);

      if (!department) {
        throw Boom.badRequest('Selected department does not exist');
      }

      const existingCategory = await Category.findOne({
        where: { name },
      });

      if (existingCategory) {
        throw Boom.conflict('A category with this name already exists');
      }

      return await Category.create({
        name,
        description: categoryData.description?.trim() || null,
        departmentId,
      });
    } catch (error) {
      if (error.isBoom) throw error;

      if (error.name === 'SequelizeUniqueConstraintError') {
        throw Boom.conflict('A category with this name already exists');
      }

      throw Boom.badImplementation('Unable to create category');
    }
  }

  /**
   * Update an existing category.
   */
  async updateOne(id, updatedData) {
    try {
      const category = await Category.findByPk(id);

      if (!category) {
        throw Boom.notFound('Category not found');
      }

      const dataToUpdate = {};

      if (updatedData.name !== undefined) {
        if (typeof updatedData.name !== 'string' || !updatedData.name.trim()) {
          throw Boom.badRequest('Category name is required');
        }

        const name = updatedData.name.trim();

        if (name.length > 50) {
          throw Boom.badRequest('Category name cannot exceed 50 characters');
        }

        dataToUpdate.name = name;
      }

      if (updatedData.description !== undefined) {
        if (
          updatedData.description !== null &&
          typeof updatedData.description !== 'string'
        ) {
          throw Boom.badRequest('Category description must be text');
        }

        if (updatedData.description?.length > 255) {
          throw Boom.badRequest('Category description cannot exceed 255 characters');
        }

        dataToUpdate.description = updatedData.description?.trim() || null;
      }

      if (updatedData.departmentId !== undefined) {
        const departmentId = Number(updatedData.departmentId);

        if (!Number.isInteger(departmentId) || departmentId <= 0) {
          throw Boom.badRequest('A valid department is required');
        }

        const department = await Department.findByPk(departmentId);

        if (!department) {
          throw Boom.badRequest('Selected department does not exist');
        }

        dataToUpdate.departmentId = departmentId;
      }

      if (Object.keys(dataToUpdate).length === 0) {
        throw Boom.badRequest('No valid category fields provided for update');
      }

      await category.update(dataToUpdate);

      return category;
    } catch (error) {
      if (error.isBoom) throw error;

      if (error.name === 'SequelizeUniqueConstraintError') {
        throw Boom.conflict('A category with this name already exists');
      }

      throw Boom.badImplementation('Unable to update category');
    }
  }

  /**
   * Delete a category if no reports use it.
   */
  async deleteOne(id) {
    try {
      const category = await Category.findByPk(id);

      if (!category) {
        throw Boom.notFound('Category not found');
      }

      const existingReports = await Report.count({
        where: { categoryId: id },
      });

      if (existingReports > 0) {
        throw Boom.conflict(
          'This category cannot be deleted because reports are using it'
        );
      }

      await category.destroy();

      return { id: category.id };
    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to delete category');
    }
  }
}
