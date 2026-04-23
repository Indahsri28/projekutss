<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookingController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\AvailabilityController;
use App\Http\Controllers\Api\StudentWorkPhotoController;
use App\Http\Controllers\Api\CourseProcessPhotoController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// --- RUTE PUBLIK (Tanpa Login / Bebas Akses) ---
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::apiResource('services', ServiceController::class);

// Katalog & Artikel
Route::get('/catalogs', [CatalogController::class, 'index']);
Route::get('/catalogs/{id}', [CatalogController::class, 'show']);
Route::get('/articles', [ArticleController::class, 'index']);
Route::get('/articles/{id}', [ArticleController::class, 'show']);

// Jadwal (Sementara di luar auth biar gampang test)
Route::get('/availabilities', [AvailabilityController::class, 'index']); 
Route::post('/availabilities', [AvailabilityController::class, 'store']); 
Route::delete('/availabilities/{id}', [AvailabilityController::class, 'destroy']);

// === RUTE GALERI KURSUS PUBLIK ===
Route::get('/student-work-photos', [StudentWorkPhotoController::class, 'index']);
Route::get('/course-process-photos', [CourseProcessPhotoController::class, 'index']);


// --- RUTE PRIVATE (Yang Digembok Satpam / Harus Login) ---
Route::middleware('auth:sanctum')->group(function () {
    
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // 1. Booking Management
    Route::post('/bookings', [BookingController::class, 'store']);
    Route::get('/bookings', [BookingController::class, 'index']);

    // 2. Admin Catalog Management
    Route::put('/catalogs/{id}', [CatalogController::class, 'update']);
    Route::post('/catalogs', [CatalogController::class, 'store']);
    Route::delete('/catalogs/{id}', [CatalogController::class, 'destroy']);

    // 3. Admin Article Management
    Route::post('/articles', [ArticleController::class, 'store']);
    Route::post('/articles/{id}', [ArticleController::class, 'update']);
    Route::delete('/articles/{id}', [ArticleController::class, 'destroy']);
    
    // 4. Admin Course Photos Management
    Route::post('/student-work-photos', [StudentWorkPhotoController::class, 'store']);
    Route::delete('/student-work-photos/{id}', [StudentWorkPhotoController::class, 'destroy']);
    
    Route::post('/course-process-photos', [CourseProcessPhotoController::class, 'store']);
    Route::delete('/course-process-photos/{id}', [CourseProcessPhotoController::class, 'destroy']);
    
});