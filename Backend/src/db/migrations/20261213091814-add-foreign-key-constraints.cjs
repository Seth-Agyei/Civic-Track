
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

  // UP: Add foreign-key constraints
  async up(queryInterface, Sequelize) {

    // 1. Users and Roles
    await queryInterface.addConstraint('users', {
      fields: ['role_id'],
      type: 'foreign key',
      name: 'fk_users_role_id',
      references: {
        table: 'roles',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 2. Department Personnel and Users
    await queryInterface.addConstraint('department_personnels', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_department_personnels_user_id',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 3. Department Personnel and Departments
    await queryInterface.addConstraint('department_personnels', {
      fields: ['department_id'],
      type: 'foreign key',
      name: 'fk_department_personnels_department_id',
      references: {
        table: 'departments',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 4. Categories and Departments
    await queryInterface.addConstraint('categories', {
      fields: ['department_id'],
      type: 'foreign key',
      name: 'fk_categories_department_id',
      references: {
        table: 'departments',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 5. Reports and Users
    await queryInterface.addConstraint('reports', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_reports_user_id',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 6. Reports and Categories
    await queryInterface.addConstraint('reports', {
      fields: ['category_id'],
      type: 'foreign key',
      name: 'fk_reports_category_id',
      references: {
        table: 'categories',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 7. Report Assignments and Reports
    await queryInterface.addConstraint('report_assignments', {
      fields: ['report_id'],
      type: 'foreign key',
      name: 'fk_report_assignments_report_id',
      references: {
        table: 'reports',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 8. Report Assignments and Department Personnel
    await queryInterface.addConstraint('report_assignments', {
      fields: ['assign_to'],
      type: 'foreign key',
      name: 'fk_report_assignments_assign_to',
      references: {
        table: 'department_personnels',
        field: 'user_id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 9. Report Assignments and Users (person who assigns)
    await queryInterface.addConstraint('report_assignments', {
      fields: ['assign_by'],
      type: 'foreign key',
      name: 'fk_report_assignments_assign_by',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 10. Report Status Histories and Reports
    await queryInterface.addConstraint('report_status_histories', {
      fields: ['report_id'],
      type: 'foreign key',
      name: 'fk_report_status_histories_report_id',
      references: {
        table: 'reports',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 11. Report Status Histories and Users
    await queryInterface.addConstraint('report_status_histories', {
      fields: ['change_by'],
      type: 'foreign key',
      name: 'fk_report_status_histories_change_by',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 12. Report Images and Reports
    await queryInterface.addConstraint('report_images', {
      fields: ['report_id'],
      type: 'foreign key',
      name: 'fk_report_images_report_id',
      references: {
        table: 'reports',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 13. Comments and Reports
    await queryInterface.addConstraint('comments', {
      fields: ['report_id'],
      type: 'foreign key',
      name: 'fk_comments_report_id',
      references: {
        table: 'reports',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 14. Comments and Users
    await queryInterface.addConstraint('comments', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_comments_user_id',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 15. Notifications and Users
    await queryInterface.addConstraint('notifications', {
      fields: ['user_id'],
      type: 'foreign key',
      name: 'fk_notifications_user_id',
      references: {
        table: 'users',
        field: 'id',
      },
      onDelete: 'RESTRICT',
      onUpdate: 'CASCADE',
    });

    // 16. Notifications and Reports
    // report_id is nullable, so SET NULL is allowed
    await queryInterface.addConstraint('notifications', {
      fields: ['report_id'],
      type: 'foreign key',
      name: 'fk_notifications_report_id',
      references: {
        table: 'reports',
        field: 'id',
      },
      onDelete: 'SET NULL',
      onUpdate: 'CASCADE',
    });

  },

  // DOWN: Remove foreign-key constraints
  async down(queryInterface, Sequelize) {

    await queryInterface.removeConstraint(
      'notifications',
      'fk_notifications_report_id'
    );

    await queryInterface.removeConstraint(
      'notifications',
      'fk_notifications_user_id'
    );

    await queryInterface.removeConstraint(
      'comments',
      'fk_comments_user_id'
    );

    await queryInterface.removeConstraint(
      'comments',
      'fk_comments_report_id'
    );

    await queryInterface.removeConstraint(
      'report_images',
      'fk_report_images_report_id'
    );

    await queryInterface.removeConstraint(
      'report_status_histories',
      'fk_report_status_histories_change_by'
    );

    await queryInterface.removeConstraint(
      'report_status_histories',
      'fk_report_status_histories_report_id'
    );

    await queryInterface.removeConstraint(
      'report_assignments',
      'fk_report_assignments_assign_by'
    );

    await queryInterface.removeConstraint(
      'report_assignments',
      'fk_report_assignments_assign_to'
    );

    await queryInterface.removeConstraint(
      'report_assignments',
      'fk_report_assignments_report_id'
    );

    await queryInterface.removeConstraint(
      'reports',
      'fk_reports_category_id'
    );

    await queryInterface.removeConstraint(
      'reports',
      'fk_reports_user_id'
    );

    await queryInterface.removeConstraint(
      'categories',
      'fk_categories_department_id'
    );

    await queryInterface.removeConstraint(
      'department_personnels',
      'fk_department_personnels_department_id'
    );

    await queryInterface.removeConstraint(
      'department_personnels',
      'fk_department_personnels_user_id'
    );

    await queryInterface.removeConstraint(
      'users',
      'fk_users_role_id'
    );

  },

};
