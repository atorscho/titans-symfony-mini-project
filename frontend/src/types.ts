export interface Author {
    id: number
    name: string
    books?: { id: number; title: string }[]
}

export interface Book {
    id: number
    title: string
    description: string | null
    authors?: { id: number; name: string }[]
}

export interface BookPayload {
    title: string
    description?: string | null
    authorIds: number[]
}

export interface AuthorPayload {
    name: string
    bookIds: number[]
}

export interface ApiError {
    error: string
    violations?: { field: string; message: string }[]
}
