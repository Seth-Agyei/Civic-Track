import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

export const listAssignedToPersonnel = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.listAssignedToPersonnel(req.user.id);

    return res.status(200).json({
      success: true,
      message: 'Assigned reports retrieved successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'Unable to retrieve assigned reports.',
    });

    return next(boomError);
  }
};
