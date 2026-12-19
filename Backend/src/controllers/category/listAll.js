
import Boom from '@hapi/boom';
import { Category } from '../../db/models/Category.js';
import { Department } from '../../db/models/Department.js';

export const listAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      include: [
        {
          model: Department,
          as: 'department',
          attributes: ['id', 'name'],
        },
      ],
      order: [['name', 'ASC']],
    });

    return res.status(200).json({
      status: 'success',
      message: 'Categories retrieved successfully',
      data: categories,
    });
  } catch (error) {
    return next(Boom.internal('Unable to retrieve categories', error));
  }
};
