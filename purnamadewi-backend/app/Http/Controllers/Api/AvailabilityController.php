<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Availability;
use Illuminate\Http\Request;

class AvailabilityController extends Controller
{
    public function index()
    {
        try {
            $data = Availability::where('is_booked', false)
                                ->orderBy('date', 'asc')
                                ->orderBy('time', 'asc')
                                ->get();
            return response()->json($data, 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        $request->validate([
            'date' => 'required|date',
            'time' => 'required',
        ]);

        $exists = Availability::where('date', $request->date)
                              ->where('time', $request->time)
                              ->exists();

        if ($exists) {
            return response()->json(['message' => 'Slot waktu pada tanggal ini sudah ada!'], 422);
        }

        $availability = Availability::create([
            'date' => $request->date,
            'time' => $request->time,
            'is_booked' => false
        ]);

        return response()->json($availability, 201);
    }

    public function destroy($id)
    {
        try {
            $availability = Availability::findOrFail($id);
            $availability->delete();
            return response()->json(['message' => 'Jadwal berhasil dihapus'], 200);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Gagal menghapus jadwal'], 500);
        }
    }
}