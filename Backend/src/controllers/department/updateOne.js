
import Boom from '@hapi/boom';
import { DepartmentService } from '../../services/department/departmentServices.js';

// Controller for updating an existing department
export const updateOne = async (req, res, next) => {
  const departmentManager = new DepartmentService();

  try {
    const response = await departmentManager.updateOne(
      req.params.id,
      req.body,
    );

    return res.status(200).json({
      success: true,
      message: 'Department updated successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to update department.',
      }),
    );
  }
};
