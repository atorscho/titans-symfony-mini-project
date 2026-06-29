<?php

namespace App\Controller;

use App\Dto\AuthorDto;
use App\Entity\Author;
use App\Message\AuthorMessage;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Messenger\MessageBusInterface;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/authors')]
class AuthorController extends AbstractController
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly MessageBusInterface $bus,
    ) {}

    #[Route('', methods: ['GET'])]
    public function index(): JsonResponse
    {
        $authors = $this->em->getRepository(Author::class)->findAll();

        return $this->json($authors, context: ['groups' => 'author:read']);
    }

    #[Route('/{id}', methods: ['GET'])]
    public function show(Author $author): JsonResponse
    {
        return $this->json($author, context: ['groups' => 'author:read']);
    }

    #[Route('', methods: ['POST'])]
    public function create(#[MapRequestPayload] AuthorDto $dto): JsonResponse
    {
        $this->bus->dispatch(new AuthorMessage(
            action: AuthorMessage::ACTION_CREATE,
            name: $dto->name,
            bookIds: $dto->bookIds,
        ));

        return $this->json(
            ['message' => 'New author created.'],
            Response::HTTP_ACCEPTED,
        );
    }

    #[Route('/{id}', methods: ['PUT'])]
    public function update(int $id, #[MapRequestPayload] AuthorDto $dto): JsonResponse
    {
        $this->bus->dispatch(new AuthorMessage(
            action: AuthorMessage::ACTION_UPDATE,
            id: $id,
            name: $dto->name,
            bookIds: $dto->bookIds,
        ));

        return $this->json(
            ['message' => 'Author updated.'],
            Response::HTTP_ACCEPTED,
        );
    }

    #[Route('/{id}', methods: ['DELETE'])]
    public function delete(int $id): JsonResponse
    {
        $this->bus->dispatch(new AuthorMessage(
            action: AuthorMessage::ACTION_DELETE,
            id: $id,
        ));

        return $this->json(
            ['message' => 'Author deleted.'],
            Response::HTTP_ACCEPTED,
        );
    }
}
