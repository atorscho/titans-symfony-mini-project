<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

class BookDto
{
    public function __construct(
        #[Assert\NotBlank]
        public readonly string $title,
        public readonly ?string $description = null,
        /** @var int[] */
        #[Assert\All([new Assert\Type('integer')])]
        public readonly array $authorIds = [],
    ) {}
}
