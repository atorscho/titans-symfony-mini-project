<?php

namespace App\MessageHandler;

use App\Entity\Author;
use App\Entity\Book;
use App\Message\AuthorMessage;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
final class AuthorMessageHandler
{
    public function __construct(
        private readonly EntityManagerInterface $em,
    ) {}

    public function __invoke(AuthorMessage $message): void
    {
        match ($message->action) {
            AuthorMessage::ACTION_CREATE => $this->create($message),
            AuthorMessage::ACTION_UPDATE => $this->update($message),
            AuthorMessage::ACTION_DELETE => $this->delete($message),
        };
    }

    private function create(AuthorMessage $message): void
    {
        $author = new Author();
        $author->setName($message->name);

        $this->syncBooks($author, $message->bookIds);

        $this->em->persist($author);
        $this->em->flush();
    }

    private function update(AuthorMessage $message): void
    {
        $author = $this->em->find(Author::class, $message->id);

        if (!$author) {
            return;
        }

        if ($message->name !== null) {
            $author->setName($message->name);
        }

        $this->syncBooks($author, $message->bookIds);

        $this->em->flush();
    }

    private function delete(AuthorMessage $message): void
    {
        $author = $this->em->find(Author::class, $message->id);

        if (!$author) {
            return;
        }

        $this->em->remove($author);
        $this->em->flush();
    }

    /** @param int[] $bookIds */
    private function syncBooks(Author $author, array $bookIds): void
    {
        if (empty($bookIds)) {
            return;
        }

        foreach ($author->getBooks()->toArray() as $book) {
            $author->removeBook($book);
        }

        foreach ($bookIds as $bookId) {
            $book = $this->em->find(Book::class, $bookId);

            if ($book) {
                $author->addBook($book);
            }
        }
    }
}
