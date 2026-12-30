<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Demo account for local use only
        User::firstOrCreate(
            ['email' => 'admin@asiaprobutuan.com'],
            [
                'name' => 'Head of Office',
                'password' => Hash::make('password123'),
                'role' => 'admin',
            ]
        );

        $this->call(EmployeeSeeder::class);
    }
}