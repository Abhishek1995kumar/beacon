<?php

namespace Database\Seeders;

use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class AdminSeeder extends Seeder {
    public function run(): void {
        DB::table('users')->truncate();
        DB::table('users')->insert(
            array(
                'name' => 'Beacon Admin',
                'email' => 'hr@codium.tech',
                'password' => Hash::make('beacon'),
                'created_at' => Carbon::now(),
                'updated_at' => NULL,
            )
        );
    }
}
