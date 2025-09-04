/**
 * @fileoverview Servicio para gestionar las operaciones relacionadas con los posts.
 * Utiliza el cliente API genérico para interactuar con el endpoint de posts.
 */

import { apiClient } from '@/lib/api-client';

export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

// Define los endpoints para el módulo de posts
const postEndpoints = {
  getPosts: '/posts',
  getPostById: (id: number) => `/posts/${id}`,
  createPost: '/posts',
  updatePost: (id: number) => `/posts/${id}`,
  deletePost: (id: number) => `/posts/${id}`,
};

// Funciones del servicio que utilizan el apiClient
export const postService = {
  getPosts: (): Promise<Post[]> => {
    return apiClient.get<Post[]>(postEndpoints.getPosts);
  },

  getPostById: (id: number): Promise<Post> => {
    return apiClient.get<Post>(postEndpoints.getPostById(id));
  },

  createPost: (postData: Omit<Post, 'id'>): Promise<Post> => {
    return apiClient.post<Post>(postEndpoints.createPost, postData);
  },
  
  updatePost: (id: number, postData: Partial<Post>): Promise<Post> => {
    return apiClient.put<Post>(postEndpoints.updatePost(id), postData);
  },

  deletePost: (id: number): Promise<{}> => {
    return apiClient.delete<{}>(postEndpoints.deletePost(id));
  },
};
