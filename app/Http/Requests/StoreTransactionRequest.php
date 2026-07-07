<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreTransactionRequest extends FormRequest {
    public function authorize(): bool {
        return auth()->check();
    }


    public function rules(): array {
        return [
            'amount' => ['required', 'numeric', 'min:0.01'],
            'type' => ['required', 'in:income,expense'],
            'category_id' => ['required', 'exists:categories,id'],
            'transaction_date' => ['required', 'date'],
            'note' => ['nullable', 'string', 'max:500'],
        ];
    }


    public function messages(): array {
        return [
            'amount.required' => 'Amount is required.',
            'amount.numeric' => 'Amount must be numeric.',
            'amount.min' => 'Amount must be greater than zero.',

            'type.required' => 'Please select transaction type.',
            'type.in' => 'Invalid transaction type.',

            'category_id.required' => 'Category is required.',
            'category_id.exists' => 'Category id does not exists.',

            'transaction_date.required' => 'Transaction date is required.',
            'transaction_date.date' => 'Invalid transaction date.',
        ];
    }
}
