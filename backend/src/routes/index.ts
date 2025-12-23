import { Router, Request, Response } from 'express';
import authRoutes from './authRoutes';
import serviceRoutes from './serviceRoutes';
import applicationRoutes from './applicationRoutes';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/services', serviceRoutes);
router.use('/applications', applicationRoutes);

export default router;
