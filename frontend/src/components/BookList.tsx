import { booksApi } from '@/api/books'
import { BookForm } from '@/components/BookForm'
import { DeleteConfirm } from '@/components/DeleteConfirm'
import { EmptyState } from '@/components/EmptyState'
import { useBooks } from '@/hooks/useBooks'
import type { Book } from '@/types'
import { Button, Card, Chip, Spinner, toast, Tooltip, useOverlayState } from '@heroui/react'
import { Icon } from '@iconify/react'
import { useState } from 'react'

export function BookList() {
    const { books, loading, refresh } = useBooks()
    const formState = useOverlayState()
    const deleteState = useOverlayState()
    const [editingBook, setEditingBook] = useState<Book | null>(null)
    const [deletingBook, setDeletingBook] = useState<Book | null>(null)

    const handleAdd = () => {
        setEditingBook(null)
        formState.open()
    }

    const handleEdit = (book: Book) => {
        setEditingBook(book)
        formState.open()
    }

    const handleDeleteClick = (book: Book) => {
        setDeletingBook(book)
        deleteState.open()
    }

    const handleDeleteConfirm = async () => {
        if (!deletingBook) return
        await booksApi.delete(deletingBook.id)
        toast.success('Book deletion accepted')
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
                <h2 className="text-foreground text-lg font-medium">Books{books.length > 0 && ` (${books.length})`}</h2>
                <Button variant="primary" onPress={handleAdd}>
                    <Icon icon="gravity-ui:plus" className="mr-2 size-4" />
                    Add Book
                </Button>
            </div>

            {books.length === 0 ? (
                <EmptyState
                    icon="gravity-ui:book-open"
                    title="No books yet"
                    description="Get started by adding your first book"
                    actionLabel="Add Book"
                    onAction={handleAdd}
                />
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {books.map(book => (
                        <Card key={book.id}>
                            <Card.Header className="flex items-start justify-between">
                                <div className="min-w-0 flex-1">
                                    <Card.Title>{book.title}</Card.Title>
                                    {book.description && (
                                        <Card.Description className="line-clamp-2">{book.description}</Card.Description>
                                    )}
                                </div>
                                <div className="ml-3 flex shrink-0 gap-1">
                                    <Tooltip>
                                        <Tooltip.Trigger>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                isIconOnly
                                                aria-label="Edit book"
                                                onPress={() => handleEdit(book)}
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
                                                aria-label="Delete book"
                                                onPress={() => handleDeleteClick(book)}
                                            >
                                                <Icon icon="gravity-ui:trash-bin" className="text-danger size-4" />
                                            </Button>
                                        </Tooltip.Trigger>
                                        <Tooltip.Content>Delete</Tooltip.Content>
                                    </Tooltip>
                                </div>
                            </Card.Header>
                            {book.authors && book.authors.length > 0 && (
                                <Card.Content>
                                    <div className="flex flex-wrap gap-1.5">
                                        {book.authors.map(author => (
                                            <Chip key={author.id} size="sm">
                                                {author.name}
                                            </Chip>
                                        ))}
                                    </div>
                                </Card.Content>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            <BookForm state={formState} book={editingBook} onSaved={refresh} />
            <DeleteConfirm
                state={deleteState}
                entityName="Book"
                itemTitle={deletingBook?.title ?? ''}
                onConfirm={handleDeleteConfirm}
            />
        </>
    )
}
