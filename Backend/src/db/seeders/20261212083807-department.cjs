
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.sequelize.query(`
      INSERT INTO departments
        (name, description, email, phone_number, created_at, updated_at)
      VALUES
        (
          'Roads and Bridges Department',
          'Handles potholes, damaged roads and footbridges',
          'roads@department.com',
          '+233 (0) 302543775',
          NOW(),
          NOW()
        ),
        (
          'Street Lighting Department',
          'Handles broken and faulty streetlights',
          'lighting@department.com',
          '+233 (0) 302543776',
          NOW(),
          NOW()
        ),
        (
          'Water and Sewerage Department',
          'Handles water leaks and burst pipes',
          'water@department.com',
          '+233 (0) 302543777',
          NOW(),
          NOW()
        ),
        (
          'Waste Management Department',
          'Handles illegal dumping and waste management issues',
          'waste@department.com',
          '+233 (0) 302543778',
          NOW(),
          NOW()
        ),
        (
          'Drainage Department',
          'Handles drainage problems, open manholes and flooding',
          'drainage@department.com',
          '+233 (0) 302543779',
          NOW(),
          NOW()
        ),
        (
          'Municipal Works Department',
          'Reviews other public infrastructure issues',
          'works@department.com',
          '+233 (0) 302543780',
          NOW(),
          NOW()
        )
      ON CONFLICT (name) DO NOTHING;
    `);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('departments', {
      name: [
        'Roads and Bridges Department',
        'Street Lighting Department',
        'Water and Sewerage Department',
        'Waste Management Department',
        'Drainage Department',
        'Municipal Works Department',
      ],
    });
  },
};
