import { authorsApi } from '@/api/authors'
import { AuthorForm } from '@/components/AuthorForm'
import { DeleteConfirm } from '@/components/DeleteConfirm'
import { EmptyState } from '@/components/EmptyState'
import { useAuthors } from '@/hooks/useAuthors'
import type { Author } from '@/types'
import { Button, Card, Chip, Spinner, toast, Tooltip, useOverlayState } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useState } from 'react'

export function AuthorList() {
    const { authors, loading, refresh } = useAuthors()
    const formState = useOverlayState()
    const deleteState = useOverlayState()
    const [editingAuthor, setEditingAuthor] = useState<Author | null>(null)
    const [deletingAuthor, setDeletingAuthor] = useState<Author | null>(null)

    const handleAdd = () => {
        setEditingAuthor(null)
        formState.open()
    }

    const handleEdit = (author: Author) => {
        setEditingAuthor(author)
        formState.open()
    }

    const handleDeleteClick = (author: Author) => {
        setDeletingAuthor(author)
        deleteState.open()
    }

    const handleDeleteConfirm = async () => {
        if (!deletingAuthor) return
        await authorsApi.delete(deletingAuthor.id)
        toast.success('Author deletion accepted')
        deleteState.close()
        setTimeout(refresh, 500)
    }

    if (loading) {
        return (
            <div className="flex justify-center py-16">
                <Spinner />
            </div>
        )
    }

    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-foreground text-lg font-medium">
                    Authors{authors.length > 0 && ` (${authors.length})`}
                </h2>
                <Button variant="primary" onPress={handleAdd}>
                    <Icon icon="gravity-ui:plus" className="mr-2 size-4" />
                    Add Author
                </Button>
            </div>

            {authors.length === 0 ? (
                <EmptyState
                    icon="gravity-ui:person"
                    title="No authors yet"
                    description="Get started by adding your first author"
                    actionLabel="Add Author"
                    onAction={handleAdd}
                />
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {authors.map(author => (
                        <Card key={author.id}>
                            <Card.Header className="flex items-start justify-between">
                                <div className="min-w-0 flex-1">
                                    <Card.Title>{author.name}</Card.Title>
                                </div>
                                <div className="ml-3 flex shrink-0 gap-1">
                                    <Tooltip>
                                        <Tooltip.Trigger>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                isIconOnly
                                                aria-label="Edit author"
                                                onPress={() => handleEdit(author)}
                                            >
                                                <Icon icon="gravity-ui:pencil" className="size-4" />
                                            </Button>
                                        </Tooltip.Trigger>
                                        <Tooltip.Content>Edit</Tooltip.Content>
                                    </Tooltip>
                                    <Tooltip>
                                        <Tooltip.Trigger>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                isIconOnly
                                                aria-label="Delete author"
                                                onPress={() => handleDeleteClick(author)}
                                            >
                                                <Icon icon="gravity-ui:trash-bin" className="text-danger size-4" />
                                            </Button>
                                        </Tooltip.Trigger>
                                        <Tooltip.Content>Delete</Tooltip.Content>
                                    </Tooltip>
                                </div>
                            </Card.Header>
                            {author.books && author.books.length > 0 && (
                                <Card.Content>
                                    <div className="flex flex-wrap gap-1.5">
                                        {author.books.map(book => (
                                            <Chip key={book.id} size="sm">
                                                {book.title}
                                            </Chip>
                                        ))}
                                    </div>
                                </Card.Content>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            <AuthorForm state={formState} author={editingAuthor} onSaved={refresh} />
            <DeleteConfirm
                state={deleteState}
                entityName="Author"
                itemTitle={deletingAuthor?.name ?? ''}
                onConfirm={handleDeleteConfirm}
            />
        </>
    )
}
