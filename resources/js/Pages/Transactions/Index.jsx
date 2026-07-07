import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import Pagination from "@/Components/Pagination";
import FlashMessage from "@/Components/FlashMessage";
import { Head, Link, router } from "@inertiajs/react";
import Swal from "sweetalert2";
import dayjs from "dayjs";
import { route } from "ziggy-js";
import EmptyState from "@/Components/EmptyState";

export default function Index({ auth, transactions, filters, flash }) {
    const handleFilterChange = (e) => {
        const type = e.target.value;
        
        router.get(
            route('transactions.index'), 
            { type: type },
            { 
                preserveState: true,
                replace: true  
            }
        );
    };

    const destroy = (id) => {
        Swal.fire({
            title: "Delete Transaction?",
            text: "You won't be able to recover it.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Delete"
        }).then(result => {
            if (result.isConfirmed) {
                router.delete(
                    route('transactions.destroy', id)
                );
            }
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Transactions" />
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                {flash?.success && <FlashMessage message={flash.success} />}

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900"> Transactions </h2>
                        <p className="text-sm text-gray-500 mt-1">Manage and track your personal finances</p>
                    </div>
                    <Link href={route('transactions.create')} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded shadow transition" > 
                        Add Transaction 
                    </Link>
                </div>

                <div className="bg-white p-4 shadow rounded-t-lg border-b flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <label htmlFor="type-filter" className="text-sm font-medium text-gray-700">Filter by Type:</label>
                        <select
                            id="type-filter"
                            value={filters?.type || ""} 
                            onChange={handleFilterChange}
                            className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                        >
                            <option value="">All Transactions</option>
                            <option value="income">Income Only</option>
                            <option value="expense">Expense Only</option>
                        </select>
                    </div>
                </div>

                <div className="bg-white shadow rounded-b-lg overflow-x-auto">
                    {transactions.data.length ? (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"> Date </th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"> Category </th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"> Type </th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"> Amount </th>
                                    <th className="p-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"> Action </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-200 bg-white">
                                {transactions.data.map(item => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 text-sm text-gray-900 whitespace-nowrap">
                                            { dayjs(item.transaction_date).format('DD MMM YYYY') }
                                        </td>

                                        <td className="p-4 text-sm text-gray-700 whitespace-nowrap"> 
                                            {item.category?.name || 'N/A'} 
                                        </td>

                                        <td className="p-4 text-sm whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                                                item.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                                            }`}>
                                                {item.type}
                                            </span>
                                        </td>

                                        <td className="p-4 text-sm font-semibold text-gray-900 whitespace-nowrap"> 
                                            ₹{parseFloat(item.amount).toLocaleString('en-IN')} 
                                        </td>

                                        <td className="p-4 text-sm whitespace-nowrap">
                                            <div className="flex gap-2">
                                                <Link href={route('transactions.edit', item.id )} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1 rounded text-xs font-medium shadow-sm transition" >
                                                    Edit
                                                </Link>

                                                <button onClick={() => destroy(item.id)} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-xs font-medium shadow-sm transition" >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <div className="py-12 border-t">
                            <EmptyState 
                                title={filters?.type ? `No ${filters.type} transactions found` : "No Transactions"} 
                                description={filters?.type ? `Try resetting the filter to see your transactions.` : "You haven't added any transactions yet."} 
                                buttonText="Add Transaction" 
                            />
                        </div>
                    )}
                </div>
                
                <div className="mt-6">
                    <Pagination links={transactions.links} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}