<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller {
    public function index() {
        $user = auth()->user();
        $summary = $user->transactions()
            ->selectRaw("
                SUM(CASE WHEN type='income' THEN amount ELSE 0 END) as total_income,
                SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) as total_expense
            ")
            ->first();

        $totalIncome = $summary->total_income ?? 0;
        $totalExpense = $summary->total_expense ?? 0;

        $recentTransactions = $user->transactions()
            ->with('category')
            ->latest('transaction_date')
            ->take(5)
            ->get();

        return Inertia::render('Dashboard', [
            'summary' => [
                'income' => (float) $totalIncome,
                'expense' => (float) $totalExpense,
                'balance' => (float) ($totalIncome - $totalExpense),
            ],

            'recentTransactions' => $recentTransactions
        ]);
    }
}
