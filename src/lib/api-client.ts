/**
 * @fileoverview Cliente API genérico para interactuar con una API REST usando Axios.
 * Centraliza la configuración de la URL base y la lógica para realizar peticiones.
 */
import axios, { AxiosError } from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores de forma centralizada
axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    console.error('API Client Error:', error);

    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      const errorData = error.response.data as { message?: string };
      return Promise.reject(new Error(errorData?.message || 'An unknown API error occurred'));
    } else if (error.request) {
      // La petición fue hecha pero no se recibió respuesta
      return Promise.reject(new Error('No response received from the server.'));
    } else {
      // Algo ocurrió al configurar la petición que lanzó un Error
      return Promise.reject(new Error(error.message));
    }
  }
);


export const apiClient = {
  get: async <T>(endpoint: string, config?: { headers?: Record<string, string> }): Promise<T> => {
    const response = await axiosInstance.get<T>(endpoint, config);
    return response.data;
  },

  post: async <T>(endpoint: string, body: unknown, config?: { headers?: Record<string, string> }): Promise<T> => {
    const response = await axiosInstance.post<T>(endpoint, body, config);
    return response.data;
  },

  put: async <T>(endpoint: string, body: unknown, config?: { headers?: Record<string, string> }): Promise<T> => {
    const response = await axiosInstance.put<T>(endpoint, body, config);
    return response.data;
  },

  delete: async <T>(endpoint: string, config?: { headers?: Record<string, string> }): Promise<T> => {
    const response = await axiosInstance.delete<T>(endpoint, config);
    return response.data;
  },
};
