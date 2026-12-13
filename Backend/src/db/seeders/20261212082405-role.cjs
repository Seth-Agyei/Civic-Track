
// Use strict mode
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      INSERT INTO roles (name, description, created_at, updated_at) VALUES
        ('Administrator', 'Manages the CivicTrack platform', NOW(), NOW()),
        ('Citizen', 'Registers and submits civic reports', NOW(), NOW()),
        ('Responsible Department Personnel', 'Handles and updates assigned civic reports', NOW(), NOW())
      ON CONFLICT (name) DO NOTHING;
    `);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('roles', {
      name: [
        'Administrator',
        'Citizen',
        'Responsible Department Personnel',
      ],
    });
  },
};
