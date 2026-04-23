<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Catalog extends Model
{
    use HasFactory;

    protected $table = 'catalogs';

    // WAJIB didaftarkan semua Ndah, biar gak error Mass Assignment
    protected $fillable = [
        'name', 
        'price', 
        'category', 
        'description', 
        'image',
        'gallery' 
    ];
    protected $casts = [
    'gallery' => 'array',
];
}