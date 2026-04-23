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
    Schema::create('student_work_photos', function (Blueprint $table) {
        $table->id();
        $table->string('image'); // Link foto
        $table->string('title'); // Contoh: 'Look by Student 01'
        $table->string('caption'); // Contoh: 'Intensive Class Batch 2026'
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_work_photos');
    }
};
