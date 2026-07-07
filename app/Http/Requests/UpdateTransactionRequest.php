<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;


class UpdateTransactionRequest extends FormRequest {
    public function authorize(): bool {
        return auth()->check();
    }


    public function rules(): array {
        return [
            'amount' => ['required', 'numeric', 'min:0.01'],
            'type' => ['required', 'in:income,expense'],
            'category_id' => ['required'],
            'transaction_date' => ['required', 'date'],
            'note' => ['nullable', 'string', 'max:500'],
        ];
    }

    public function messages(): array {
        return [
            'amount.required' => 'Amount is required.',
            'type.required' => 'Transaction type is required.',
            'category_id.required' => 'Category is required.',
            'transaction_date.required' => 'Transaction date is required.',
        ];
    }
}