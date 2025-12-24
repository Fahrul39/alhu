export interface User {
  id: number;
  email: string;
  full_name: string;
  role: 'citizen' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: number;
  name: string;
  description: string;
  category: string;
  created_at: string;
}

export interface Application {
  id: number;
  user_id: number;
  service_id: number;
  status: 'pending' | 'approved' | 'rejected' | 'in_review';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: Record<string, any>;
  created_at: string;
  updated_at: string;
  service_name?: string;
  service_category?: string;
}

export interface AuthResponse {
  status: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}
