import { Router } from 'express';
import { authTokenHandler } from '../middlewares/tokenHandlers/authTokenHandler.js';
import { checkRole } from '../middlewares/checkRole.js';

import { createOne } from '../controllers/report/createOne.js';
import { listOne } from '../controllers/report/listOne.js';
import { listByUser } from '../controllers/report/listByUser.js';
import { listAll } from '../controllers/report/listAll.js';
import { updateOne } from '../controllers/report/updateOne.js';
import { assignOne } from '../controllers/report/assignOne.js';
import { updateStatus } from '../controllers/report/updateStatus.js';
import { listAssignedToPersonnel } from '../controllers/report/listAssignedToPersonnel.js';

const reportRoutes = Router();

reportRoutes.use(authTokenHandler);

reportRoutes.post('/', checkRole(['Citizen']), createOne);

reportRoutes.get('/my-reports', checkRole(['Citizen']), listByUser);

reportRoutes.get('/', checkRole(['Administrator']), listAll);

reportRoutes.get(
  '/assigned-to-me',
  checkRole(['Responsible Department Personnel']),
  listAssignedToPersonnel
);

reportRoutes.get(
  '/:id',
  checkRole(['Citizen', 'Administrator', 'Responsible Department Personnel']),
  listOne
);

reportRoutes.patch('/:id', checkRole(['Citizen', 'Administrator']), updateOne);

reportRoutes.post('/:id/assign', checkRole(['Administrator']), assignOne);

reportRoutes.patch(
  '/:id/status',
  checkRole(['Administrator', 'Responsible Department Personnel']),
  updateStatus
);

export default reportRoutes;
