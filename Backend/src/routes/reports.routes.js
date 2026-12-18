
import { Router } from 'express';

// Import authentication and role authorization middleware
import { authTokenHandler } from '../middlewares/tokenHandlers/authTokenHandler.js';
import { checkRole } from '../middlewares/checkRole.js';

// Import report controllers
import { createOne } from '../controllers/report/createOne.js';
import { listOne } from '../controllers/report/listOne.js';
import { listByUser } from '../controllers/report/listByUser.js';
import { listAll } from '../controllers/report/listAll.js';
import { updateOne } from '../controllers/report/updateOne.js';
import { assignOne } from '../controllers/report/assignOne.js';
import { updateStatus } from '../controllers/report/updateStatus.js';

// Create report router
const reportRoutes = Router();

// Require authentication for all report routes
reportRoutes.use(authTokenHandler);

// Submit a report (Citizen)
reportRoutes.post(
  '/',
  checkRole(['Citizen']),
  createOne
);

// Retrieve all reports submitted by the logged-in citizen
reportRoutes.get(
  '/my-reports',
  checkRole(['Citizen']),
  listByUser
);

// Retrieve all reports (Administrator)
reportRoutes.get(
  '/',
  checkRole(['Administrator']),
  listAll
);

// Retrieve one report
reportRoutes.get(
  '/:id',
  checkRole(['Citizen', 'Administrator', 'Responsible Department Personnel']),
  listOne
);

// Update a report
reportRoutes.patch(
  '/:id',
  checkRole(['Citizen', 'Administrator']),
  updateOne
);

// Assign a report (Administrator)
reportRoutes.post(
  '/:id/assign',
  checkRole(['Administrator']),
  assignOne
);

// Update report status (Administrator or Department Personnel)
reportRoutes.patch(
  '/:id/status',
  checkRole(['Administrator', 'Responsible Department Personnel']),
  updateStatus
);

export default reportRoutes;
