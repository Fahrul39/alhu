import pool from '../config/database';
import { Application, CreateApplicationRequest } from '../types';
import { AppError } from '../middleware/errorHandler';

export const applicationService = {
  async getUserApplications(userId: number): Promise<Application[]> {
    const result = await pool.query(
      `SELECT a.*, s.name as service_name, s.category as service_category
       FROM applications a
       JOIN services s ON a.service_id = s.id
       WHERE a.user_id = $1
       ORDER BY a.created_at DESC`,
      [userId]
    );

    return result.rows;
  },

  async getApplicationById(id: number, userId: number): Promise<Application> {
    const result = await pool.query(
      `SELECT a.*, s.name as service_name, s.category as service_category
       FROM applications a
       JOIN services s ON a.service_id = s.id
       WHERE a.id = $1 AND a.user_id = $2`,
      [id, userId]
    );

    if (result.rows.length === 0) {
      throw new AppError('Application not found', 404);
    }

    return result.rows[0];
  },

  async createApplication(
    userId: number,
    data: CreateApplicationRequest
  ): Promise<Application> {
    const { service_id, data: applicationData } = data;

    const serviceCheck = await pool.query(
      'SELECT id FROM services WHERE id = $1',
      [service_id]
    );

    if (serviceCheck.rows.length === 0) {
      throw new AppError('Service not found', 404);
    }

    const result = await pool.query(
      `INSERT INTO applications (user_id, service_id, status, data)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, service_id, 'pending', JSON.stringify(applicationData)]
    );

    return result.rows[0];
  },

  async updateApplicationStatus(
    id: number,
    status: Application['status']
  ): Promise<Application> {
    const result = await pool.query(
      `UPDATE applications
       SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      throw new AppError('Application not found', 404);
    }

    return result.rows[0];
  },
};
