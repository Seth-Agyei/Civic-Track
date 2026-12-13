
// Import all Sequelize models
import { Role } from './Role.js';
import { User } from './User.js';
import { Department } from './Department.js';
import { DepartmentPersonnel } from './DepartmentPersonnel.js';
import { Category } from './Category.js';
import { Report } from './Report.js';
import { ReportAssignment } from './ReportAssignment.js';
import { ReportStatusHistory } from './ReportStatusHistory.js';
import { ReportImage } from './ReportImage.js';
import { Comment } from './Comment.js';
import { Notification } from './Notification.js';


export function setAssociations() {
    
// 1. Role and User
Role.hasMany(User, {
  foreignKey: 'roleId',
  as: 'users',
});

User.belongsTo(Role, {
  foreignKey: 'roleId',
  as: 'role',
});

// 2. User and Department Personnel
User.hasOne(DepartmentPersonnel, {
  foreignKey: 'userId',
  as: 'departmentPersonnel',
});

DepartmentPersonnel.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// 3. Department and Department Personnel
Department.hasMany(DepartmentPersonnel, {
  foreignKey: 'departmentId',
  as: 'personnel',
});

DepartmentPersonnel.belongsTo(Department, {
  foreignKey: 'departmentId',
  as: 'department',
});

// 4. Department and Category
Department.hasMany(Category, {
  foreignKey: 'departmentId',
  as: 'categories',
});

Category.belongsTo(Department, {
  foreignKey: 'departmentId',
  as: 'department',
});

// 5. User and Report
User.hasMany(Report, {
  foreignKey: 'userId',
  as: 'reports',
});

Report.belongsTo(User, {
  foreignKey: 'userId',
  as: 'reporter',
});

// 6. Category and Report
Category.hasMany(Report, {
  foreignKey: 'categoryId',
  as: 'reports',
});

Report.belongsTo(Category, {
  foreignKey: 'categoryId',
  as: 'category',
});

// 7. Report and Report Assignment
Report.hasMany(ReportAssignment, {
  foreignKey: 'reportId',
  as: 'assignments',
});

ReportAssignment.belongsTo(Report, {
  foreignKey: 'reportId',
  as: 'report',
});

// 8. Department Personnel and Report Assignment
DepartmentPersonnel.hasMany(ReportAssignment, {
  foreignKey: 'assignTo',
  sourceKey: 'userId',
  as: 'receivedAssignments',
});

ReportAssignment.belongsTo(DepartmentPersonnel, {
  foreignKey: 'assignTo',
  targetKey: 'userId',
  as: 'assignedPersonnel',
});

// 9. User and Report Assignment (person who assigns)
User.hasMany(ReportAssignment, {
  foreignKey: 'assignBy',
  as: 'assignmentsMade',
});

ReportAssignment.belongsTo(User, {
  foreignKey: 'assignBy',
  as: 'assignedBy',
});

// 10. Report and Report Status History
Report.hasMany(ReportStatusHistory, {
  foreignKey: 'reportId',
  as: 'statusHistory',
});

ReportStatusHistory.belongsTo(Report, {
  foreignKey: 'reportId',
  as: 'report',
});

// 11. User and Report Status History (person who changes status)
User.hasMany(ReportStatusHistory, {
  foreignKey: 'changeBy',
  as: 'statusChanges',
});

ReportStatusHistory.belongsTo(User, {
  foreignKey: 'changeBy',
  as: 'changedBy',
});

// 12. Report and Report Image
Report.hasMany(ReportImage, {
  foreignKey: 'reportId',
  as: 'images',
});

ReportImage.belongsTo(Report, {
  foreignKey: 'reportId',
  as: 'report',
});

// 13. Report and Comment
Report.hasMany(Comment, {
  foreignKey: 'reportId',
  as: 'comments',
});

Comment.belongsTo(Report, {
  foreignKey: 'reportId',
  as: 'report',
});

// 14. User and Comment
User.hasMany(Comment, {
  foreignKey: 'userId',
  as: 'comments',
});

Comment.belongsTo(User, {
  foreignKey: 'userId',
  as: 'author',
});

// 15. User and Notification
User.hasMany(Notification, {
  foreignKey: 'userId',
  as: 'notifications',
});

Notification.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

// 16. Report and Notification
Report.hasMany(Notification, {
  foreignKey: 'reportId',
  as: 'notifications',
});

Notification.belongsTo(Report, {
  foreignKey: 'reportId',
  as: 'report',
});

}