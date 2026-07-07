import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import dayjs from 'dayjs';
import StatCard from "@/Components/StatCard";

export default function Dashboard({ auth, summary, recentTransactions }) {

    return (
        <AuthenticatedLayout >
            <div className="py-6">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard title="Total Income" amount={summary.income} bgColor="bg-green-600" />
                        <StatCard title="Total Expense" amount={summary.expense} bgColor="bg-red-600" />
                        <StatCard title="Net Balance" amount={summary.balance} bgColor="bg-blue-600" />
                    </div>

                    <div className="bg-white mt-8 shadow rounded-lg">
                        <div className="p-6">
                            <h2 className="text-lg font-bold mb-5"> Recent Transactions </h2>

                            <table className="min-w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-3"> Date </th>
                                        <th className="text-left"> Category </th>
                                        <th className="text-left"> Type </th>
                                        <th className="text-right"> Amount </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {
                                        recentTransactions.length ? recentTransactions.map(transaction => (
                                            <tr key={transaction.id} className="border-b" >
                                                <td className="py-3">
                                                    { dayjs( transaction.transaction_date ).format('DD MMM YYYY') }
                                                </td>

                                                <td> { transaction.category?.name } </td>

                                                <td>
                                                    <span className={ transaction.type === 'income' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold' } > 
                                                        {transaction.type} 
                                                    </span> 
                                                </td>
                                                <td className="text-right"> ₹ {transaction.amount} </td>
                                            </tr>
                                        ))

                                        :

                                        <tr>
                                            <td colSpan="4" className="text-center py-8 text-gray-500" > No Transaction Found </td>
                                        </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}