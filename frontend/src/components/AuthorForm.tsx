import { authorsApi } from '@/api/authors'
import { booksApi } from '@/api/books'
import { ApiValidationError } from '@/api/client'
import type { Author, Book } from '@/types'
import { Button, Input, Label, Modal, TextField, toast, useOverlayState } from '@heroui/react'
import { useEffect, useState } from 'react'

interface AuthorFormProps {
    state: ReturnType<typeof useOverlayState>
    author: Author | null
    onSaved: () => void
}

export function AuthorForm({ state, author, onSaved }: AuthorFormProps) {
    const [name, setName] = useState('')
    const [selectedBookIds, setSelectedBookIds] = useState<number[]>([])
    const [allBooks, setAllBooks] = useState<Book[]>([])
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (state.isOpen) {
            setName(author?.name ?? '')
            setSelectedBookIds(author?.books?.map(b => b.id) ?? [])
            setErrors({})
            booksApi.list().then(setAllBooks)
        }
    }, [state.isOpen, author])

    const handleSubmit = async () => {
        setSaving(true)
        setErrors({})

        try {
            const payload = {
                name,
                bookIds: selectedBookIds,
            }

            if (author) {
                await authorsApi.update(author.id, payload)
                toast.success('Author update accepted')
            } else {
                await authorsApi.create(payload)
                toast.success('Author creation accepted')
            }

            state.close()
            setTimeout(onSaved, 500)
        } catch (err) {
            if (err instanceof ApiValidationError) {
                const mapped: Record<string, string> = {}
                for (const v of err.violations) {
                    mapped[v.field] = v.message
                }
                setErrors(mapped)
            } else {
                toast.danger('An error occurred')
            }
        } finally {
            setSaving(false)
        }
    }

    const toggleBook = (id: number) => {
        setSelectedBookIds(prev => (prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]))
    }

    return (
        <Modal state={state}>
            <Modal.Backdrop>
                <Modal.Container size="md">
                    <Modal.Dialog>
                        <Modal.Header>
                            <Modal.Heading>{author ? 'Edit Author' : 'Add Author'}</Modal.Heading>
                            <Modal.CloseTrigger />
                        </Modal.Header>
                        <Modal.Body className="flex flex-col gap-4">
                            <TextField isRequired isInvalid={!!errors.name} validationBehavior="aria" autoFocus>
                                <Label>Name</Label>
                                <Input
                                    placeholder="Enter author name"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                />
                                {errors.name && <p className="text-danger mt-1 text-xs">{errors.name}</p>}
                            </TextField>

                            <fieldset>
                                <legend className="text-foreground mb-2 text-sm font-medium">Books</legend>
                                {allBooks.length === 0 ? (
                                    <p className="text-muted text-sm">No books available. Create a book first.</p>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {allBooks.map(book => {
                                            const selected = selectedBookIds.includes(book.id)
                                            return (
                                                <Button
                                                    key={book.id}
                                                    size="sm"
                                                    variant={selected ? 'primary' : 'outline'}
                                                    onPress={() => toggleBook(book.id)}
                                                >
                                                    {book.title}
                                                </Button>
                                            )
                                        })}
                                    </div>
                                )}
                            </fieldset>
                        </Modal.Body>
                        <Modal.Footer className="flex justify-end gap-3">
                            <Button variant="ghost" onPress={() => state.close()}>
                                Cancel
                            </Button>
                            <Button variant="primary" onPress={handleSubmit} isPending={saving}>
                                {author ? 'Update' : 'Create'}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}
