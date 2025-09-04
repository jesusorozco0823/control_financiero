/**
 * @fileoverview Cliente API genérico para interactuar con una API REST.
 * Centraliza la configuración de la URL base y la lógica para realizar peticiones.
 */

const BASE_URL = 'https://jsonplaceholder.typicode.com';

type ApiClientOptions = {
  headers?: Record<string, string>;
  body?: unknown;
};

async function request<T>(endpoint: string, method: string, options: ApiClientOptions = {}): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const { body, headers: customHeaders } = options;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders,
  };

  const config: RequestInit = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(errorData.message || 'An unknown API error occurred');
    }

    // Handle cases where the response body might be empty (e.g., DELETE requests)
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json() as T;
    }
    
    return {} as T;

  } catch (error) {
    console.error('API Client Error:', error);
    throw error;
  }
}

export const apiClient = {
  get: <T>(endpoint: string, headers?: Record<string, string>): Promise<T> =>
    request<T>(endpoint, 'GET', { headers }),

  post: <T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<T> =>
    request<T>(endpoint, 'POST', { body, headers }),

  put: <T>(endpoint: string, body: unknown, headers?: Record<string, string>): Promise<T> =>
    request<T>(endpoint, 'PUT', { body, headers }),

  delete: <T>(endpoint: string, headers?: Record<string, string>): Promise<T> =>
    request<T>(endpoint, 'DELETE', { headers }),
};
