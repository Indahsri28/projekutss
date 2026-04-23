<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\StudentWorkPhoto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class StudentWorkPhotoController extends Controller
{
    // Ambil semua foto untuk ditampilkan ke User & Admin
    public function index()
    {
        return response()->json(StudentWorkPhoto::latest()->get(), 200);
    }

    // Admin Simpan Foto Baru
    public function store(Request $request)
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'title' => 'nullable|string',
            'caption' => 'nullable|string',
        ]);

        // Simpan foto ke folder storage/app/public/student_works
        $imagePath = $request->file('image')->store('student_works', 'public');

        $work = StudentWorkPhoto::create([
            'image' => $imagePath,
            'title' => $request->title,
            'caption' => $request->caption,
        ]);

        return response()->json($work, 201);
    }

    // Admin Hapus Foto
    public function destroy($id)
    {
        $work = StudentWorkPhoto::findOrFail($id);
        
        // Hapus file fisik dari storage agar tidak menuh-menuhin disk
        if (Storage::disk('public')->exists($work->image)) {
            Storage::disk('public')->delete($work->image);
        }
        
        $work->delete();
        return response()->json(['message' => 'Foto hasil murid berhasil dihapus'], 200);
    }
}