
import Boom from '@hapi/boom';
import { CategoryService } from '../../services/category/categoryServices.js';

export const listAllCategories = async (req, res, next) => {
  const categoryManager = new CategoryService();

  try {
    const categories = await categoryManager.listAll();

    return res.status(200).json({
      status: 'success',
      message: 'Categories retrieved successfully',
      data: categories,
    });
  } catch (error) {
    return next(
      Boom.boomify(error, {
        message: 'Unable to retrieve categories.',
      })
    );
  }
};
