
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for assigning a report to department personnel
export const assignOne = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.assignOne(
      req.params.id,
      req.body,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: 'Report assigned successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to assign the report.',
    });

    return next(boomError);
  }
};
