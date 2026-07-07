<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->integer('user_id')->nullable();
            $table->integer('category_id')->nullable();
            $table->decimal('amount', 12,2)->nullable();
            $table->date('transaction_date')->nullable();
            $table->text('note')->nullable();
            $table->enum('type', ['income', 'expense'])->default('income');
            $table->timestamps();
            $table->softDeletes();
            $table->index('user_id');
            $table->index('type');
            $table->index('transaction_date');
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
