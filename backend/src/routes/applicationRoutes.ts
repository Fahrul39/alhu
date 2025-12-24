import { Router } from 'express';
import { applicationController } from '../controllers/applicationController';
import { authenticate } from '../middleware/auth';
import { validate, createApplicationSchema } from '../middleware/validation';

const router = Router();

router.use(authenticate);

router.get('/', applicationController.getUserApplications);
router.get('/:id', applicationController.getApplicationById);
router.post('/', validate(createApplicationSchema), applicationController.createApplication);

export default router;
