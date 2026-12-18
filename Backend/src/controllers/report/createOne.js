
import Boom from '@hapi/boom';
import { ReportService } from '../../services/report/reportServices.js';

// Controller for submitting a new report
export const createOne = async (req, res, next) => {
  const reportManager = new ReportService();

  try {
    const response = await reportManager.createOne(
      req.body,
      req.user.id
    );

    return res.status(201).json({
      success: true,
      message: 'Report submitted successfully',
      data: response,
    });
  } catch (err) {
    const boomError = Boom.boomify(err, {
      message: 'It is not possible to submit the report.',
    });

    return next(boomError);
  }
};
