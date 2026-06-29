<?php

namespace App\Message;

final class BookMessage
{
    public const string ACTION_CREATE = 'create';
    public const string ACTION_UPDATE = 'update';
    public const string ACTION_DELETE = 'delete';

    public function __construct(
        public readonly string $action,
        public readonly ?int $id = null,
        public readonly ?string $title = null,
        public readonly ?string $description = null,
        /** @var int[] */
        public readonly array $authorIds = [],
    ) {}
}
