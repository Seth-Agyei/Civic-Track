
import Boom from '@hapi/boom';
import { Department } from '../../db/models/Department.js';

export const listAllDepartments = async (req, res, next) => {
  try {
    const departments = await Department.findAll({
      order: [['name', 'ASC']],
    });

    return res.status(200).json({
      status: 'success',
      message: 'Departments retrieved successfully',
      data: departments,
    });
  } catch (error) {
    return next(Boom.internal('Unable to retrieve departments', error));
  }
};
