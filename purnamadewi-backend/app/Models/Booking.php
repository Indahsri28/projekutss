<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    // Tambahkan baris ini jika primary key kamu di migration bukan 'id' 
    // Tapi karena di migration kamu pakai $table->id(), ini biarkan default saja.

    protected $fillable = [
        'fullName',   // Harus sama persis huruf besar kecilnya dengan Migration
        'phone',
        'service',
        'location',
        'date',
        'time',
        'status'
    ];
}