import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import TransactionForm from "@/Components/TransactionForm";
import { Head } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function Edit({

    auth,

    transaction,

    categories

}) {

    return (

        <AuthenticatedLayout user={auth.user}>

            <Head title="Edit Transaction" />

            <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded shadow">

                <h2 className="text-2xl font-bold mb-6">

                    Edit Transaction

                </h2>

                <TransactionForm

                    transaction={transaction}

                    categories={categories}

                    method="put"

                    submitRoute={route(

                        'transactions.update',

                        transaction.id

                    )}

                />

            </div>

        </AuthenticatedLayout>

    );

}