<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Pakai updateOrCreate biar kalau di-run berkali-kali nggak dobel
        User::updateOrCreate(
            ['email' => 'admin@purnamadewi.com'], // Ini Email FIKS-nya
            [
                'name' => 'Super Admin Purnamadewi',
                'password' => Hash::make('admin123'), // Ini Password FIKS-nya
            ]
        );
    }
}