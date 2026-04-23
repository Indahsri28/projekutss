<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BookingSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('bookings')->insert([
            [
                'customer_name' => 'Amelia',
                'customer_phone' => '08123456789',
                'service_id' => 1, // Makeup Wisuda
                'booking_date' => '2026-05-10',
                'booking_time' => '09:00:00',
                'status' => 'confirmed',
                'dp_amount' => 100000,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ]);
    }
}