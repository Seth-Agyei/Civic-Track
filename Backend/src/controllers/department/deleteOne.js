
import Boom from '@hapi/boom';
import { DepartmentService } from '../../services/department/departmentServices.js';

// Controller for deleting a department
export const deleteOne = async (req, res, next) => {
  const departmentManager = new DepartmentService();

  try {
    const response = await departmentManager.deleteOne(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Department deleted successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to delete department.',
      }),
    );
  }
};
