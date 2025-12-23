import { Router } from 'express';
import { serviceController } from '../controllers/serviceController';

const router = Router();

router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

export default router;
