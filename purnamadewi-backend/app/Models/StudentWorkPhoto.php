<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StudentWorkPhoto extends Model
{
    use HasFactory;

    // Tambahkan ini agar bisa diisi dari React
    protected $fillable = ['image', 'title', 'caption'];
}