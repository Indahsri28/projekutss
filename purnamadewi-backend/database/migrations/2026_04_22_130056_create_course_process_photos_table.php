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
    Schema::create('course_process_photos', function (Blueprint $table) {
        $table->id();
        $table->string('image'); // Link foto
        $table->timestamps();
    });
}

    /**php artisan migratev
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('course_process_photos');
    }
};
