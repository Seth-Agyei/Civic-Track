
import Boom from '@hapi/boom';

// Import the Report model
import { Report } from '../../db/models/Report.js';

// Import the Category model
import { Category } from '../../db/models/Category.js';

// Import the User model
import { User } from '../../db/models/User.js';

// Import the ReportAssignment model
import { ReportAssignment } from '../../db/models/ReportAssignment.js';

// Import the ReportStatusHistory model
import { ReportStatusHistory } from '../../db/models/ReportStatusHistory.js';

// Import the DepartmentPersonnel model
import { DepartmentPersonnel } from '../../db/models/DepartmentPersonnel.js';

// Import the Sequelize instance
import { sequelize } from '../../libraries/DBConnections.js';

/**
 * Service class for managing public infrastructure reports.
 */
export class ReportService {

  /**
   * Submit a new infrastructure report.
   */
  async createOne(newReport, userId) {
    const transaction = await sequelize.transaction();

    try {
      const category = await Category.findByPk(newReport.categoryId, {
        transaction,
      });

      if (!category) {
        throw Boom.badRequest('Invalid report category');
      }

      const user = await User.findByPk(userId, { transaction });

      if (!user || user.status !== 'active') {
        throw Boom.forbidden('An active user account is required');
      }

      const createdReport = await Report.create(
        {
          userId,
          categoryId: newReport.categoryId,
          title: newReport.title,
          description: newReport.description,
          latitude: newReport.latitude ?? null,
          longitude: newReport.longitude ?? null,
          location: newReport.location,
          region: newReport.region,
          district: newReport.district,
          landmark: newReport.landmark ?? null,
          status: 'Submitted',
        },
        { transaction }
      );

      await ReportStatusHistory.create(
        {
          reportId: createdReport.id,
          changeBy: userId,
          previousStatus: 'None',
          newStatus: 'Submitted',
          comment: 'Report submitted',
        },
        { transaction }
      );

      await transaction.commit();

      return createdReport;

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to submit report');
    }
  }

  /**
   * Retrieve one report by its ID.
   */
  async listOne(id) {
    try {
      const report = await Report.findByPk(id, {
        include: [
          { model: User, as: 'reporter', attributes: { exclude: ['passwordHash'] } },
          { model: Category, as: 'category' },
          { model: ReportAssignment, as: 'assignments' },
          { model: ReportStatusHistory, as: 'statusHistory' },
        ],
      });

      if (!report) {
        throw Boom.notFound('Report not found');
      }

      return report;

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to retrieve report');
    }
  }

  /**
   * Retrieve reports submitted by one citizen.
   */
  async listByUser(userId) {
    try {
      const reports = await Report.findAll({
        where: { userId },
        include: [
          { model: Category, as: 'category' },
          { model: ReportAssignment, as: 'assignments' },
          { model: ReportStatusHistory, as: 'statusHistory' },
        ],
        order: [['createdAt', 'DESC']],
      });

      return reports;

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to retrieve your reports');
    }
  }

  /**
   * Retrieve all reports for administrative review.
   */
  async listAll() {
    try {
      const reports = await Report.findAll({
        include: [
          { model: User, as: 'reporter', attributes: { exclude: ['passwordHash'] } },
          { model: Category, as: 'category' },
          { model: ReportAssignment, as: 'assignments' },
          { model: ReportStatusHistory, as: 'statusHistory' },
        ],
        order: [['createdAt', 'DESC']],
      });

      return reports;

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to retrieve reports');
    }
  }

  /**
   * Retrieve reports assigned to one department personnel member.
   */
  async listAssignedToPersonnel(userId) {
    try {
      const reports = await Report.findAll({
        include: [
          {
            model: ReportAssignment,
            as: 'assignments',
            where: { assignTo: userId },
            required: true,
          },
          { model: Category, as: 'category' },
          { model: ReportStatusHistory, as: 'statusHistory' },
        ],
        order: [['createdAt', 'DESC']],
      });

      return reports;

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation(
        'Unable to retrieve your assigned reports'
      );
    }
  }

  /**
   * Update report details.
   */
  async updateOne(id, updatedData, userId, role) {
    try {
      const report = await Report.findByPk(id);

      if (!report) {
        throw Boom.notFound('Report not found');
      }

      // Citizens may update only their own reports
      if (role === 'Citizen' && Number(report.userId) !== Number(userId)) {
        throw Boom.forbidden('You can only update your own reports');
      }

      const allowedFields = [
        'categoryId',
        'title',
        'description',
        'latitude',
        'longitude',
        'location',
        'region',
        'district',
        'landmark',
      ];

      const dataToUpdate = {};

      allowedFields.forEach((field) => {
        if (updatedData[field] !== undefined) {
          dataToUpdate[field] = updatedData[field];
        }
      });

      if (Object.keys(dataToUpdate).length === 0) {
        throw Boom.badRequest('No valid report fields provided for update');
      }

      if (dataToUpdate.categoryId !== undefined) {
        const category = await Category.findByPk(dataToUpdate.categoryId);

        if (!category) {
          throw Boom.badRequest('Invalid report category');
        }
      }

      await report.update(dataToUpdate);

      return report;

    } catch (error) {
      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to update report');
    }
  }

  /**
   * Assign a report to responsible department personnel.
   */
  async assignOne(reportId, assignmentData, adminId) {
    const transaction = await sequelize.transaction();

    try {
      const report = await Report.findByPk(reportId, { transaction });

      if (!report) {
        throw Boom.notFound('Report not found');
      }

      const personnel = await DepartmentPersonnel.findByPk(
        assignmentData.assignTo,
        { transaction }
      );

      if (!personnel) {
        throw Boom.badRequest('Invalid department personnel ID');
      }

      const assignment = await ReportAssignment.create(
        {
          reportId,
          assignTo: assignmentData.assignTo,
          assignBy: adminId,
          assignAt: new Date(),
          note: assignmentData.note ?? null,
        },
        { transaction }
      );

      await transaction.commit();

      return assignment;

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to assign report');
    }
  }

  /**
   * Update a report's status and record its history.
   *
   * Administrators can update any report.
   * Department Personnel can update only reports assigned to them.
   */
  async updateStatus(id, statusData, userId, role) {
    const transaction = await sequelize.transaction();

    try {
      const report = await Report.findByPk(id, { transaction });

      if (!report) {
        throw Boom.notFound('Report not found');
      }

      // Check whether the user is assigned to this report
      if (role === 'Responsible Department Personnel') {
        const assignment = await ReportAssignment.findOne({
          where: {
            reportId: id,
            assignTo: userId,
          },
          transaction,
        });

        if (!assignment) {
          throw Boom.forbidden(
            'You can only update the status of reports assigned to you'
          );
        }
      } else if (role !== 'Administrator') {
        throw Boom.forbidden(
          'You are not authorized to update report status'
        );
      }

      const allowedStatuses = [
        'Submitted',
        'Under Review',
        'Assigned',
        'In Progress',
        'Resolved',
        'Rejected',
      ];

      if (!allowedStatuses.includes(statusData.status)) {
        throw Boom.badRequest('Invalid report status');
      }

      const previousStatus = report.status;

      if (previousStatus === statusData.status) {
        throw Boom.badRequest('Report already has this status');
      }

      await report.update(
        { status: statusData.status },
        { transaction }
      );

      await ReportStatusHistory.create(
        {
          reportId: report.id,
          changeBy: userId,
          previousStatus,
          newStatus: statusData.status,
          comment: statusData.comment ?? null,
        },
        { transaction }
      );

      await transaction.commit();

      return report;

    } catch (error) {
      if (!transaction.finished) {
        await transaction.rollback();
      }

      if (error.isBoom) throw error;

      throw Boom.badImplementation('Unable to update report status');
    }
  }
}
