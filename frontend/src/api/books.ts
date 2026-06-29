import { api } from '@/api/client'
import type { Book, BookPayload } from '@/types'

export const booksApi = {
    list: () => api.get<Book[]>('/books'),

    get: (id: number) => api.get<Book>(`/books/${id}`),

    create: (data: BookPayload) => api.post<{ message: string }>('/books', data),

    update: (id: number, data: BookPayload) => api.put<{ message: string }>(`/books/${id}`, data),

    delete: (id: number) => api.del<{ message: string }>(`/books/${id}`),
}
