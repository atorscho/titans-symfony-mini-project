import { booksApi } from '@/api/books'
import type { Book } from '@/types'
import { useCallback, useEffect, useState } from 'react'

export function useBooks() {
    const [books, setBooks] = useState<Book[]>([])
    const [loading, setLoading] = useState(true)

    const refresh = useCallback(async () => {
        setLoading(true)

        try {
            const data = await booksApi.list()

            setBooks(data)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        refresh()
    }, [refresh])

    return { books, loading, refresh }
}
