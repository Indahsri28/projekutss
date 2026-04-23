<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
public function up()
{
    Schema::create('availabilities', function (Blueprint $table) {
        $table->id();
        $table->date('date'); // Contoh: 2026-04-25
        $table->time('time'); // Contoh: 10:00:00
        $table->boolean('is_booked')->default(false); // Biar otomatis hilang kalau sudah ada yang booking
        $table->timestamps();
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('availabilities');
    }
};
