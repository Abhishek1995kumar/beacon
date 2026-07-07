<?php

namespace App\Models;

use App\Models\Category;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Transaction extends Model {
    use SoftDeletes;
    protected $table = 'transactions';

    protected $fillable = [
        'user_id',
        'category_id',
        'amount',
        'type',
        'transaction_date',
        'note',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'transaction_date' => 'date',
    ];

    // public const CATEGORIES = [
    //     'Salary',
    //     'Food',
    //     'Rent',
    //     'Shopping',
    //     'Bills',
    //     'Investment',
    //     'Travel',
    //     'Entertainment',
    //     'Health',
    //     'Other',
    // ];

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

    public function category() {
        return $this->belongsTo(Category::class);
    }

}