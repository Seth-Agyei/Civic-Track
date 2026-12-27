
import Boom from '@hapi/boom';
import { CategoryService } from '../../services/category/categoryServices.js';

export const updateOne = async (req, res, next) => {
  const categoryManager = new CategoryService();

  try {
    const response = await categoryManager.updateOne(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to update category.',
      })
    );
  }
};
