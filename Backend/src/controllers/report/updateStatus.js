
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for updating a report's status
export const updateStatus = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.updateStatus(
      req.params.id,
      req.body,
      req.user.id,
      req.user.role
    );

    return res.status(200).json({
      success: true,
      message: 'Report status updated successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to update the report status.',
    });

    return next(boomError);
  }
};
