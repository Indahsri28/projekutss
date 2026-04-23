<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CourseProcessPhoto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CourseProcessPhotoController extends Controller
{
    public function index() {
        return response()->json(CourseProcessPhoto::latest()->get(), 200);
    }

    public function store(Request $request) {
        $request->validate(['image' => 'required|image|max:2048']);
        $path = $request->file('image')->store('course_process', 'public');
        $photo = CourseProcessPhoto::create(['image' => $path]);
        return response()->json($photo, 201);
    }

    public function destroy($id) {
        $photo = CourseProcessPhoto::findOrFail($id);
        Storage::disk('public')->delete($photo->image);
        $photo->delete();
        return response()->json(['message' => 'Foto dihapus'], 200);
    }
}