<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('services')->insert([
            [
                'name' => 'Makeup Wisuda Basic',
                'description' => 'Tampil cantik di hari kelulusan dengan makeup tahan lama.',
                'category_id' => 1, // ID 1 = Makeup
                'price' => 250000,
                'img' => null,
                'slug' => Str::slug('Makeup Wisuda Basic'),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Gel Polish Premium',
                'description' => 'Kuku cantik anti gores awet hingga 3 minggu.',
                'category_id' => 2, // ID 2 = Nails
                'price' => 150000,
                'img' => null,
                'slug' => Str::slug('Gel Polish Premium'),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Facial Glowing',
                'description' => 'Perawatan wajah agar kulit lebih cerah dan bersih.',
                'category_id' => 3, // ID 3 = Perawatan
                'price' => 200000,
                'img' => null,
                'slug' => Str::slug('Facial Glowing'),
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ]);
    }
}