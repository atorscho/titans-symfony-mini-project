import { authorsApi } from '@/api/authors'
import { booksApi } from '@/api/books'
import { ApiValidationError } from '@/api/client'
import type { Author, Book } from '@/types'
import { Button, Input, Label, Modal, TextArea, TextField, toast, useOverlayState } from '@heroui/react'
import { useEffect, useState } from 'react'

interface BookFormProps {
    state: ReturnType<typeof useOverlayState>
    book: Book | null
    onSaved: () => void
}

export function BookForm({ state, book, onSaved }: BookFormProps) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [selectedAuthorIds, setSelectedAuthorIds] = useState<number[]>([])
    const [allAuthors, setAllAuthors] = useState<Author[]>([])
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [saving, setSaving] = useState(false)

    useEffect(() => {
        if (state.isOpen) {
            setTitle(book?.title ?? '')
            setDescription(book?.description ?? '')
            setSelectedAuthorIds(book?.authors?.map(a => a.id) ?? [])
            setErrors({})
            authorsApi.list().then(setAllAuthors)
        }
    }, [state.isOpen, book])

    const handleSubmit = async () => {
        setSaving(true)
        setErrors({})

        try {
            const payload = {
                title,
                description: description || null,
                authorIds: selectedAuthorIds,
            }

            if (book) {
                await booksApi.update(book.id, payload)
                toast.success('Book update accepted')
            } else {
                await booksApi.create(payload)
                toast.success('Book creation accepted')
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

    const toggleAuthor = (id: number) => {
        setSelectedAuthorIds(prev => (prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]))
    }

    return (
        <Modal state={state}>
            <Modal.Backdrop>
                <Modal.Container size="md">
                    <Modal.Dialog>
                        <Modal.Header>
                            <Modal.Heading>{book ? 'Edit Book' : 'Add Book'}</Modal.Heading>
                            <Modal.CloseTrigger />
                        </Modal.Header>
                        <Modal.Body className="flex flex-col gap-4">
                            <TextField isRequired isInvalid={!!errors.title} validationBehavior="aria" autoFocus>
                                <Label>Title</Label>
                                <Input
                                    placeholder="Enter book title"
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                />
                                {errors.title && <p className="text-danger mt-1 text-xs">{errors.title}</p>}
                            </TextField>

                            <TextField isInvalid={!!errors.description} validationBehavior="aria">
                                <Label>Description</Label>
                                <TextArea
                                    placeholder="Enter book description"
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    rows={3}
                                />
                                {errors.description && <p className="text-danger mt-1 text-xs">{errors.description}</p>}
                            </TextField>

                            <fieldset>
                                <legend className="text-foreground mb-2 text-sm font-medium">Authors</legend>
                                {allAuthors.length === 0 ? (
                                    <p className="text-muted text-sm">No authors available. Create an author first.</p>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {allAuthors.map(author => {
                                            const selected = selectedAuthorIds.includes(author.id)
                                            return (
                                                <Button
                                                    key={author.id}
                                                    size="sm"
                                                    variant={selected ? 'primary' : 'outline'}
                                                    onPress={() => toggleAuthor(author.id)}
                                                >
                                                    {author.name}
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
                                {book ? 'Update' : 'Create'}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    )
}
