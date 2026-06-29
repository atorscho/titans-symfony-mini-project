import { api } from '@/api/client'
import type { Author, AuthorPayload } from '@/types'

export const authorsApi = {
    list: () => api.get<Author[]>('/authors'),

    get: (id: number) => api.get<Author>(`/authors/${id}`),

    create: (data: AuthorPayload) => api.post<{ message: string }>('/authors', data),

    update: (id: number, data: AuthorPayload) => api.put<{ message: string }>(`/authors/${id}`, data),

    delete: (id: number) => api.del<{ message: string }>(`/authors/${id}`),
}
