
import Boom from '@hapi/boom';
import { CategoryService } from '../../services/category/categoryServices.js';

export const createOne = async (req, res, next) => {
  const categoryManager = new CategoryService();

  try {
    const response = await categoryManager.createOne(req.body);

    return res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to create category.',
      })
    );
  }
};
