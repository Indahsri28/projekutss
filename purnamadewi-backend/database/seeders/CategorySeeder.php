<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        DB::table('categories')->insert([
            ['category' => 'Makeup', 'created_at' => now(), 'updated_at' => now()],
            ['category' => 'Nails', 'created_at' => now(), 'updated_at' => now()],
            ['category' => 'Perawatan', 'created_at' => now(), 'updated_at' => now()],
            ['category' => 'Kursus', 'created_at' => now(), 'updated_at' => now()],
        ]);
    }
}