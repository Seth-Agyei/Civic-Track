
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for retrieving all reports
export const listAll = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.listAll();

    return res.status(200).json({
      success: true,
      message: 'All reports retrieved successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to retrieve all reports.',
    });

    return next(boomError);
  }
};
