
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {

  // UP: Add CHECK constraints
  async up(queryInterface, Sequelize) {

    // 1. Latitude must be between -90 and 90
    await queryInterface.addConstraint('reports', {
      fields: ['latitude'],
      type: 'check',
      name: 'chk_reports_latitude_range',
      where: {
        latitude: {
          [Sequelize.Op.between]: [-90, 90],
        },
      },
    });

    // 2. Longitude must be between -180 and 180
    await queryInterface.addConstraint('reports', {
      fields: ['longitude'],
      type: 'check',
      name: 'chk_reports_longitude_range',
      where: {
        longitude: {
          [Sequelize.Op.between]: [-180, 180],
        },
      },
    });

    // 3. Latitude and longitude must both be provided
    // or both be NULL
    await queryInterface.addConstraint('reports', {
      fields: ['latitude', 'longitude'],
      type: 'check',
      name: 'chk_reports_coordinates_together',
      where: Sequelize.literal(
        '(latitude IS NULL AND longitude IS NULL) OR ' +
        '(latitude IS NOT NULL AND longitude IS NOT NULL)'
      ),
    });

  },

  // DOWN: Remove CHECK constraints
  async down(queryInterface) {

    await queryInterface.removeConstraint(
      'reports',
      'chk_reports_coordinates_together'
    );

    await queryInterface.removeConstraint(
      'reports',
      'chk_reports_longitude_range'
    );

    await queryInterface.removeConstraint(
      'reports',
      'chk_reports_latitude_range'
    );

  },

};
