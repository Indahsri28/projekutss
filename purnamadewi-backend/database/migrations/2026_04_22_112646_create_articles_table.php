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
    Schema::create('articles', function (Blueprint $factory) {
        $factory->id();
        $factory->string('title');
        $factory->text('content');
        $factory->string('image')->nullable();
        $factory->string('author')->default('Admin');
        $factory->timestamps();
    });
}
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
