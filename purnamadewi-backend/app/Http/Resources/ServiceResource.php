<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ServiceResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->service_id,
            'name'        => $this->name,
            'slug'        => $this->slug,
            'description' => $this->description,
            'price'       => (float) $this->price,
            'img_url'     => $this->img ? url('storage/'.$this->img) : null,
            'category'    => [
                'id'   => $this->category_id,
                'name' => $this->category?->category, // Mengambil nama kategori dari relasi
            ],
        ];
    }
}