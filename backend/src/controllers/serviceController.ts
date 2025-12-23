import { Request, Response, NextFunction } from 'express';
import { serviceService } from '../services/serviceService';

export const serviceController = {
  async getAllServices(req: Request, res: Response, next: NextFunction) {
    try {
      const { category } = req.query;

      let services;
      if (category && typeof category === 'string') {
        services = await serviceService.getServicesByCategory(category);
      } else {
        services = await serviceService.getAllServices();
      }

      res.status(200).json({
        status: 'success',
        data: { services },
      });
    } catch (error) {
      next(error);
    }
  },

  async getServiceById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid service ID',
        });
        return;
      }

      const service = await serviceService.getServiceById(id);

      res.status(200).json({
        status: 'success',
        data: { service },
      });
    } catch (error) {
      next(error);
    }
  },
};
