
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for retrieving a single report
export const listOne = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.listOne(req.params.id);

    // Citizens can only view their own reports
    if (
      req.user.role === 'Citizen' &&
      Number(response.userId) !== Number(req.user.id)
    ) {
      throw Boom.forbidden('You are not allowed to view this report.');
    }

    return res.status(200).json({
      success: true,
      message: 'Report retrieved successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to retrieve the report.',
    });

    return next(boomError);
  }
};
