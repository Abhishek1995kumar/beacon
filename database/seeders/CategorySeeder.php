<?php

namespace Database\Seeders;


use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class CategorySeeder extends Seeder {
    public function run(): void {
        DB::table('categories')->truncate();
        DB::table('categories')->insert([
            array(
                'name' => ucwords('Salary'),
                'created_at' => Carbon::now(),
                'updated_at' => NULL,
            ),
            array(
                'name' => ucwords('Food'),
                'created_at' => Carbon::now(),
                'updated_at' => NULL,
            ),
            array(
                'name' => ucwords('Rent'),
                'created_at' => Carbon::now(),
                'updated_at' => NULL,
            ),
            // array(
            //     'name' => ucwords('Shopping'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            // array(
            //     'name' => ucwords('Bills'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            // array(
            //     'name' => ucwords('Investment'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            // array(
            //     'name' => ucwords('Travel'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            // array(
            //     'name' => ucwords('Entertainment'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            // array(
            //     'name' => ucwords('Health'),
            //     'created_at' => Carbon::now(),
            //     'updated_at' => NULL,
            // ),
            array(
                'name' => ucwords('Other'),
                'created_at' => Carbon::now(),
                'updated_at' => NULL,
            ),
        ]);
    }
}
