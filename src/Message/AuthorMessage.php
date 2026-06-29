<?php

namespace App\Message;

final class AuthorMessage
{
    public const string ACTION_CREATE = 'create';
    public const string ACTION_UPDATE = 'update';
    public const string ACTION_DELETE = 'delete';

    public function __construct(
        public readonly string $action,
        public readonly ?int $id = null,
        public readonly ?string $name = null,
        /** @var int[] */
        public readonly array $bookIds = [],
    ) {}
}
