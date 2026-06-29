import { AuthorList } from '@/components/AuthorList'
import { BookList } from '@/components/BookList'
import { Tabs, ToastProvider } from '@heroui/react'
import { Icon } from '@iconify/react'

export default function App() {
    return (
        <>
            <ToastProvider placement="top end" />

            <div className="bg-background min-h-screen">
                <div className="mx-auto max-w-5xl px-6 py-8">
                    <h1 className="text-foreground text-2xl font-semibold">Library Manager</h1>
                    <p className="text-muted mt-1 text-sm">Manage your books and authors</p>

                    <Tabs className="mt-8" aria-label="Sections">
                        <Tabs.List>
                            <Tabs.Tab id="books">
                                <Icon icon="gravity-ui:book-open" className="mr-2 size-4" />
                                Books
                                <Tabs.Indicator />
                            </Tabs.Tab>
                            <Tabs.Tab id="authors">
                                <Icon icon="gravity-ui:person" className="mr-2 size-4" />
                                Authors
                                <Tabs.Indicator />
                            </Tabs.Tab>
                        </Tabs.List>
                        <Tabs.Panel id="books" className="pt-6">
                            <BookList />
                        </Tabs.Panel>
                        <Tabs.Panel id="authors" className="pt-6">
                            <AuthorList />
                        </Tabs.Panel>
                    </Tabs>
                </div>
            </div>
        </>
    )
}
