import { authorsApi } from '@/api/authors'
import type { Author } from '@/types'
import { useCallback, useEffect, useState } from 'react'

export function useAuthors() {
    const [authors, setAuthors] = useState<Author[]>([])
    const [loading, setLoading] = useState(true)

    const refresh = useCallback(async () => {
        setLoading(true)

        try {
            const data = await authorsApi.list()

            setAuthors(data)
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        refresh()
    }, [refresh])

    return { authors, loading, refresh }
}
