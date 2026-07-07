<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransactionFeatureTest extends TestCase {
    use RefreshDatabase; // Har test run hone ke baad database ko clean karne ke liye

    public function test_authenticated_user_can_view_transactions_list(): void {
        $user = User::factory()->create();
        $response = $this->actingAs($user)->get(route('transactions.index'));
        $response->assertStatus(200);
    }


    public function test_transaction_creation_requires_valid_data(): void {
        $user = User::factory()->create();
        $response = $this->actingAs($user)->post(route('transactions.store'), 
            [
                'amount' => '',
                'type' => 'invalid-type', // galat type
            ]);
        $response->assertSessionHasErrors(['amount', 'type']);
    }


    public function test_user_can_filter_transactions_by_type(): void {
        $user = User::factory()->create();
        $category = Category::create(['name' => 'Salary']);
        Transaction::create([
            'user_id' => $user->id,
            'category_id' => $category->id,
            'amount' => 5000,
            'type' => 'income',
            'note' => 'Salary Credit',
            'transaction_date' => now()->format('Y-m-d')
        ]);

        Transaction::create([
            'user_id' => $user->id,
            'category_id' => $category->id,
            'amount' => 1200,
            'type' => 'expense',
            'note' => 'Food Bill',
            'transaction_date' => now()->format('Y-m-d')
        ]);

        $response = $this->actingAs($user)->get(route('transactions.index', ['type' => 'income']));
        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->where('filters.type', 'income'));
    }
}