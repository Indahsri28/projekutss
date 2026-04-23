<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
  public function up(): void
{
    Schema::create('services', function (Blueprint $table) {
        $table->id('service_id');
        $table->string('name', 150);
        $table->text('description')->nullable();
        
        // Foreign key ke tabel categories (Relasi)
        $table->foreignId('category_id')->constrained('categories', 'category_id')->onDelete('cascade');
        
        $table->decimal('price', 12, 2);
        $table->string('img')->nullable();
        $table->string('slug')->unique(); // Untuk URL SEO friendly
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
