export interface User {
  id: number;
  email: string;
  password_hash: string;
  full_name: string;
  role: 'citizen' | 'admin';
  created_at: Date;
  updated_at: Date;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  category: string;
  created_at: Date;
}

export interface Application {
  id: number;
  user_id: number;
  service_id: number;
  status: 'pending' | 'approved' | 'rejected' | 'in_review';
  data: Record<string, any>;
  created_at: Date;
  updated_at: Date;
}

export interface AuthPayload {
  userId: number;
  email: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  full_name: string;
}

export interface CreateApplicationRequest {
  service_id: number;
  data: Record<string, any>;
}
