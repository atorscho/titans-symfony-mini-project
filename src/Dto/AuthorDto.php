<?php

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

class AuthorDto
{
    public function __construct(
        #[Assert\NotBlank]
        public readonly string $name,
        /** @var int[] */
        #[Assert\All([new Assert\Type('integer')])]
        public readonly array $bookIds = [],
    ) {}
}
