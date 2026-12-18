
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for retrieving reports submitted by a citizen
export const listByUser = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.listByUser(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Your reports were retrieved successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to retrieve your reports.',
    });

    return next(boomError);
  }
};
