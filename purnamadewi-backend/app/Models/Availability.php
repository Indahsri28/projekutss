<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Availability extends Model
{
  protected $fillable = ['date', 'time', 'is_booked'];
}
