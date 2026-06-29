const BASE = '/api'

export class ApiValidationError extends Error {
    violations: { field: string; message: string }[]

    constructor(violations: { field: string; message: string }[]) {
        super('Validation failed')
        this.violations = violations
    }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE}${path}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    })

    if (res.status === 422) {
        const err = await res.json()

        throw new ApiValidationError(err.violations ?? [])
    }

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
    }

    return res.json()
}

export const api = {
    get: <T>(path: string) => request<T>(path),

    post: <T>(path: string, body: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),

    put: <T>(path: string, body: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(body) }),

    del: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
}
