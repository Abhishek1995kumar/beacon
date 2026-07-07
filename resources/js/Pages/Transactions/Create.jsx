import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import TransactionForm from "@/Components/TransactionForm";
import { Head } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function Create({ auth, categories }) {
    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Create Transaction" />
            <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-6">
                    Add Transaction
                </h2>

                <TransactionForm
                    categories={categories}
                    submitRoute={route('transactions.store')}
                />

            </div>
        </AuthenticatedLayout>
    );
}