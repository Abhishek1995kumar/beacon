<?php

namespace App\Http\Controllers;


use Throwable;
use Carbon\Carbon;
use Inertia\Inertia;
use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Http\Requests\StoreTransactionRequest;
use App\Http\Requests\UpdateTransactionRequest;



class TransactionController extends Controller {
    public function index(Request $request) {
        try {
            $categories = Category::get(['id', 'name']);
            $query = auth()->user()->transactions()->with('category');
            if ($request->filled('type') && in_array($request->type, ['income', 'expense'])) {
                $query->where('type', $request->type);
            }
            $transactions = $query->latest('transaction_date')
                ->latest('id')
                ->paginate(5)
                ->withQueryString();
                
            return Inertia::render('Transactions/Index', [
                'transactions' => $transactions,
                'categories' => $categories,
                'filters' => [
                    'type' => $request->query('type') ?? ''
                ],
                'flash' => [
                    'success' => session('success')
                ]
            ]);
        } catch(\Throwable $th) {
            \Log::error('Transaction index failed', [
                'message' => $th->getMessage(),
                'file' => $th->getFile(),
                'line' => $th->getLine(),
            ]);

            return back()->with('error', 'Something went wrong.');
        }
    }


    public function create() {
        return Inertia::render('Transactions/Create', [
            'categories'=>Category::select('id','name')
                ->orderBy('name')
                ->get()
        ]);
    }


    public function store(StoreTransactionRequest $request) {
        try{
            auth()->user()->transactions()->create(
                $request->validated()
            );

            storeLog("Create Transaction");

            return redirect()
                ->route('transactions.index')
                ->with('success','Transaction Created Successfully.');

        } catch(Throwable $th) {
            Log::error('Transaction create failed', [
                'message' => $th->getMessage(),
                'file' => $th->getFile(),
                'line' => $th->getLine(),
            ]);

            return back()->with('error', 'Something went wrong while creating transaction.');
        }
    }


    public function edit(Transaction $transaction) {
        if ($transaction->user_id != auth()->id()) {
            abort(403);
        }

        return Inertia::render('Transactions/Edit',[
            'transaction'=>$transaction,
            'categories'=>Category::select('id','name')
                        ->orderBy('name')
                        ->get()

        ]);
    }


    public function update(UpdateTransactionRequest $request, Transaction $transaction) {
        try {
            if ($transaction->user_id != auth()->id()) {
                abort(403);
            }

            $transaction->update(
                $request->validated()
            );
            storeLog("Update Transaction");

            return redirect()
                    ->route('transactions.index')
                    ->with('success','Transaction Updated Successfully.');

        } catch(Throwable $th) {
            Log::error('Transaction update failed', [
                'message' => $th->getMessage(),
                'file' => $th->getFile(),
                'line' => $th->getLine(),
            ]);

            return back()->with('error', 'Something went wrong while updating transaction.');
        }
    }


    public function destroy(Transaction $transaction) {
        try {
            if ($transaction->user_id != auth()->id()) {
                abort(403);
            }
            $transaction->delete();
            storeLog("Delete Transaction");
            return redirect()
                ->route('transactions.index')
                ->with('success', 'Transaction Deleted Successfully.');

        } catch(Throwable $th) {
            \Log::error('Transaction delete failed', [
                'message' => $th->getMessage(),
                'file' => $th->getFile(),
                'line' => $th->getLine(),
            ]);

            return back()->with('error', 'Something went wrong while deleting transaction.');
        }
    }
}