<?php

namespace App\Controller;

use App\Dto\BookDto;
use App\Entity\Book;
use App\Message\BookMessage;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/books')]
class BookController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly MessageBusInterface $bus,
    ) {}

    #[Route('', methods: ['GET'])]
    public function index(): JsonResponse
    {
        $books = $this->em->getRepository(Book::class)->findAll();

        return $this->json($books, context: ['groups' => 'book:read']);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function show(Book $book): JsonResponse
    {
        return $this->json($book, context: ['groups' => 'book:read']);
    }

    #[Route('', methods: ['POST'])]
    public function create(#[MapRequestPayload] BookDto $dto): JsonResponse
    {
        $this->bus->dispatch(new BookMessage(
            action: BookMessage::ACTION_CREATE,
            title: $dto->title,
            description: $dto->description,
            authorIds: $dto->authorIds,
        ));

        return $this->json(
            ['message' => 'Book creation accepted.'],
            Response::HTTP_ACCEPTED,
        );
    }

    #[Route('/{id}', methods: ['PUT'])]
    public function update(int $id, #[MapRequestPayload] BookDto $dto): JsonResponse
    {
        $this->bus->dispatch(new BookMessage(
            action: BookMessage::ACTION_UPDATE,
            id: $id,
            title: $dto->title,
            description: $dto->description,
            authorIds: $dto->authorIds,
        ));

        return $this->json(
            ['message' => 'Book update accepted.'],
            Response::HTTP_ACCEPTED,
        );
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $this->bus->dispatch(new BookMessage(
            action: BookMessage::ACTION_DELETE,
            id: $id,
        ));

        return $this->json(
            ['message' => 'Book deletion accepted.'],
            Response::HTTP_ACCEPTED,
        );
    }
}
