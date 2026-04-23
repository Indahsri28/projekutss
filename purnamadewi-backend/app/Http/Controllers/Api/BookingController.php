<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class BookingController extends Controller
{
 public function index()
{
    // Mengambil semua data dari tabel bookings
    $bookings = \App\Models\Booking::all();
    
    return response()->json($bookings);
}
public function store(Request $request)
{
    // Update fungsi store kamu biar beneran simpan ke DB
    $booking = \App\Models\Booking::create($request->all());
    return response()->json($booking, 201);
}
}