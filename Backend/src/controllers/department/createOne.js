
import Boom from '@hapi/boom';
import { DepartmentService } from '../../services/department/departmentServices.js';

// Controller for creating a department
export const createOne = async (req, res, next) => {
  const departmentManager = new DepartmentService();

  try {
    const response = await departmentManager.createOne(req.body);

    return res.status(201).json({
      success: true,
      message: 'Department created successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to create department.',
      }),
    );
  }
};
