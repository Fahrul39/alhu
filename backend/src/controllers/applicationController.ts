import { Request, Response, NextFunction } from 'express';
import { applicationService } from '../services/applicationService';

export const applicationController = {
  async getUserApplications(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          status: 'error',
          message: 'Unauthorized',
        });
        return;
      }

      const applications = await applicationService.getUserApplications(
        req.user.userId
      );

      res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      next(error);
    }
  },

  async getApplicationById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          status: 'error',
          message: 'Unauthorized',
        });
        return;
      }

      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid application ID',
        });
        return;
      }

      const application = await applicationService.getApplicationById(
        id,
        req.user.userId
      );

      res.status(200).json({
        status: 'success',
        data: { application },
      });
    } catch (error) {
      next(error);
    }
  },

  async createApplication(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      if (!req.user) {
        res.status(401).json({
          status: 'error',
          message: 'Unauthorized',
        });
        return;
      }

      const application = await applicationService.createApplication(
        req.user.userId,
        req.body
      );

      res.status(201).json({
        status: 'success',
        data: { application },
      });
    } catch (error) {
      next(error);
    }
  },
};
