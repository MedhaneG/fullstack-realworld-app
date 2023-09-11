import { api } from './client';

export const articlesApi = {
  list: (params?: { tag?: string; author?: string; limit?: number; offset?: number }) =>
    api.get('/articles', { params }).then(r => r.data),
  feed: (params?: { limit?: number; offset?: number }) =>
    api.get('/articles/feed', { params }).then(r => r.data),
  get: (slug: string) => api.get(`/articles/${slug}`).then(r => r.data),
  create: (article: { title: string; description: string; body: string; tagList?: string[] }) =>
    api.post('/articles', { article }).then(r => r.data),
  update: (slug: string, article: any) => api.put(`/articles/${slug}`, { article }).then(r => r.data),
  delete: (slug: string) => api.delete(`/articles/${slug}`),
  favorite: (slug: string) => api.post(`/articles/${slug}/favorite`).then(r => r.data),
  unfavorite: (slug: string) => api.delete(`/articles/${slug}/favorite`).then(r => r.data),
};

