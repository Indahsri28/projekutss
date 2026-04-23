<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Http\Resources\ServiceResource;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    // Fungsi untuk menampilkan semua layanan
    public function index()
    {
        // Mengambil semua layanan beserta data kategorinya
        $services = Service::with('category')->get();
        
        // Mengembalikan data dalam format JSON menggunakan Resource
        return ServiceResource::collection($services);
    }

    // ... (Fungsi store, show, update, destroy biarkan kosong dulu) ...
}