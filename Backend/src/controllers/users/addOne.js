
import Boom from '@hapi/boom';

import { UserService } from '../../services/user/userServices.js';

/**
 * Create a user through administrator access.
 *
 * For Responsible Department Personnel, departmentId
 * is required and is used to create the department link.
 */
export const addOne = async (req, res, next) => {
  const newUser = {
    roleId: req.body.roleId,
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: req.body.password,
    phoneNumber: req.body.phoneNumber,
    departmentId: req.body.departmentId,
  };

  const userManager = new UserService();

  try {
    const response = await userManager.addOne(newUser);

    return res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to create the user in the database.',
    });

    return next(boomError);
  }
};
