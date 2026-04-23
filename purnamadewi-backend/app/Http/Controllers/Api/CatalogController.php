<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Catalog;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CatalogController extends Controller
{
    // 1. Ambil semua data katalog
    public function index()
    {
        try {
            return response()->json(Catalog::all(), 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    // 2. Simpan data baru
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
            'price' => 'required',
            'category' => 'required',
            'image' => 'nullable|image|mimes:jpeg,png,jpg|max:2048',
            'gallery.*' => 'image|mimes:jpeg,png,jpg|max:2048'
        ]);

        $data = $request->all();

        // Proses Foto Utama
        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('catalogs', 'public');
        }

        // Proses Gallery (Banyak Foto)
        if ($request->hasFile('gallery')) {
            $galleryPaths = [];
            foreach ($request->file('gallery') as $file) {
                $galleryPaths[] = $file->store('catalogs/gallery', 'public');
            }
            // Kirim sebagai array biasa, Laravel yang akan ubah jadi JSON otomatis karena $casts di model
            $data['gallery'] = $galleryPaths;
        }

        $catalog = Catalog::create($data);
        return response()->json($catalog);
    }

    // 3. Update data (Support trik _method PUT dari React)
    public function update(Request $request, $id)
    {
        $catalog = Catalog::findOrFail($id);

        // Update teks (Gunakan fill biar praktis karena fillable sudah diatur di model)
        $catalog->name = $request->name;
        $catalog->price = $request->price;
        $catalog->category = $request->category;
        $catalog->description = $request->description;

        // Update Foto Utama jika ada yang baru
        if ($request->hasFile('image')) {
            // Hapus file lama jika ada
            if ($catalog->image) {
                Storage::disk('public')->delete($catalog->image);
            }
            $catalog->image = $request->file('image')->store('catalogs', 'public');
        }

        // Update Gallery jika ada yang baru
        if ($request->hasFile('gallery')) {
            // Hapus file gallery lama dari folder biar ga penuh
            $oldGallery = $catalog->gallery; // Jika sudah di-cast, ini sudah berbentuk array
            if ($oldGallery && is_array($oldGallery)) {
                foreach ($oldGallery as $oldFile) {
                    Storage::disk('public')->delete($oldFile);
                }
            }

            // Simpan gallery baru
            $newGallery = [];
            foreach ($request->file('gallery') as $file) {
                $newGallery[] = $file->store('catalogs/gallery', 'public');
            }
            $catalog->gallery = $newGallery; // Simpan array langsung
        }

        $catalog->save();
        return response()->json($catalog);
    }

    // 4. Hapus data katalog
    public function destroy($id)
    {
        $catalog = Catalog::findOrFail($id);

        // Hapus Foto Utama dari folder
        if ($catalog->image) {
            Storage::disk('public')->delete($catalog->image);
        }

        // Hapus Foto Gallery dari folder
        if ($catalog->gallery && is_array($catalog->gallery)) {
            foreach ($catalog->gallery as $gal) {
                Storage::disk('public')->delete($gal);
            }
        }

        $catalog->delete();
        return response()->json(['message' => 'Layanan dan semua foto berhasil dihapus']);
    }
}