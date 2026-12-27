
import Boom from '@hapi/boom';
import { CategoryService } from '../../services/category/categoryServices.js';

export const deleteOne = async (req, res, next) => {
  const categoryManager = new CategoryService();

  try {
    const response = await categoryManager.deleteOne(req.params.id);

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
      data: response,
    });
  } catch (err) {
    return next(
      Boom.boomify(err, {
        message: 'Unable to delete category.',
      })
    );
  }
};
