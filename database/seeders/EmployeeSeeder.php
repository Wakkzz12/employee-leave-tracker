<?php

namespace Database\Seeders;

use App\Models\Employee;
use Carbon\Carbon;
use Illuminate\Database\Seeder;

class EmployeeSeeder extends Seeder
{
    public function run(): void
    {
        // Prevent duplicate seeding, including when employees were soft-deleted
        if (Employee::withTrashed()->exists()) {
            $this->command->info('Employees table already seeded.');
            return;
        }

        $statuses = ['regular', 'permanent', 'contractual'];

        for ($i = 1; $i <= 10; $i++) {
            Employee::create([
                'employee_id' => sprintf('EMP%04d', $i),
                'name' => "Test Employee {$i}",
                'started_date' => Carbon::now()->subYears(rand(1, 5))->format('Y-m-d'),
                'leave_balance' => rand(10, 20),
                'status' => $statuses[array_rand($statuses)],
            ]);
        }

        $this->command->info('10 sample employees successfully seeded.');
    }
}