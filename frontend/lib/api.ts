const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

interface RequestOptions extends RequestInit {
  token?: string;
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/api${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(
      data.message || 'An error occurred',
      response.status
    );
  }

  return data;
}

export const api = {
  auth: {
    register: (email: string, password: string, full_name: string) =>
      request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, full_name }),
      }),

    login: (email: string, password: string) =>
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),

    refresh: (token: string) =>
      request('/auth/refresh', {
        method: 'POST',
        token,
      }),
  },

  services: {
    getAll: (category?: string) => {
      const params = category ? `?category=${category}` : '';
      return request(`/services${params}`);
    },

    getById: (id: number) => request(`/services/${id}`),
  },

  applications: {
    getAll: (token: string) =>
      request('/applications', { token }),

    getById: (id: number, token: string) =>
      request(`/applications/${id}`, { token }),

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    create: (service_id: number, data: Record<string, any>, token: string) =>
      request('/applications', {
        method: 'POST',
        token,
        body: JSON.stringify({ service_id, data }),
      }),
  },

  health: () => request('/health'),
};
