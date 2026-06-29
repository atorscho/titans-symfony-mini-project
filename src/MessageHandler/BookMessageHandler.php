<?php

namespace App\MessageHandler;

use App\Entity\Author;
use App\Entity\Book;
use App\Message\BookMessage;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Messenger\Attribute\AsMessageHandler;

#[AsMessageHandler]
final class BookMessageHandler
{
    public function __construct(
        private readonly EntityManagerInterface $em,
    ) {}

    public function __invoke(BookMessage $message): void
    {
        match ($message->action) {
            BookMessage::ACTION_CREATE => $this->create($message),
            BookMessage::ACTION_UPDATE => $this->update($message),
            BookMessage::ACTION_DELETE => $this->delete($message),
        };
    }

    private function create(BookMessage $message): void
    {
        $book = new Book();
        $book->setTitle($message->title);
        $book->setDescription($message->description);

        $this->syncAuthors($book, $message->authorIds);

        $this->em->persist($book);
        $this->em->flush();
    }

    private function update(BookMessage $message): void
    {
        $book = $this->em->find(Book::class, $message->id);

        if (!$book) {
            return;
        }

        if ($message->title !== null) {
            $book->setTitle($message->title);
        }

        if ($message->description !== null) {
            $book->setDescription($message->description);
        }

        $this->syncAuthors($book, $message->authorIds);

        $this->em->flush();
    }

    private function delete(BookMessage $message): void
    {
        $book = $this->em->find(Book::class, $message->id);

        if (!$book) {
            return;
        }

        $this->em->remove($book);
        $this->em->flush();
    }

    /** @param int[] $authorIds */
    private function syncAuthors(Book $book, array $authorIds): void
    {
        if (empty($authorIds)) {
            return;
        }

        // Clear existing authors
        foreach ($book->getAuthors()->toArray() as $author) {
            $book->removeAuthor($author);
        }

        // Add new authors
        foreach ($authorIds as $authorId) {
            $author = $this->em->find(Author::class, $authorId);

            if ($author) {
                $book->addAuthor($author);
            }
        }
    }
}
