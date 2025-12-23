import pool from '../config/database';
import { Service } from '../types';
import { AppError } from '../middleware/errorHandler';

export const serviceService = {
  async getAllServices(): Promise<Service[]> {
    const result = await pool.query(
      'SELECT * FROM services ORDER BY name ASC'
    );

    return result.rows;
  },

  async getServiceById(id: number): Promise<Service> {
    const result = await pool.query(
      'SELECT * FROM services WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Service not found', 404);
    }

    return result.rows[0];
  },

  async getServicesByCategory(category: string): Promise<Service[]> {
    const result = await pool.query(
      'SELECT * FROM services WHERE category = $1 ORDER BY name ASC',
      [category]
    );

    return result.rows;
  },
};
