import { useForm } from "@inertiajs/react";
import LoadingButton from "@/Components/LoadingButton";

export default function TransactionForm({ transaction = null, categories, submitRoute, method = "post" }) {
    const { data, setData, post, put, processing, errors } = useForm({
        amount: transaction?.amount ?? "",
        type: transaction?.type ?? "income",
        category_id: transaction?.category_id ?? "",
        transaction_date: transaction?.transaction_date ?? new Date().toISOString().split("T")[0],
        note: transaction?.note ?? ""

    });

    const submit = (e) => {
        e.preventDefault();
        if (method === "put") {
            put(submitRoute);

        } else {
            post(submitRoute);

        }
    };
    
    return (
        <form onSubmit={submit} className="space-y-6">
            <div>
                <label>Category</label>
                <select className="w-full rounded border" value={data.category_id} onChange={e => setData('category_id', e.target.value)} >
                    <option value=""> Select Category </option>
                    {
                        categories.map(category => (
                            <option key={category.id} value={category.id} >
                                {category.name}
                            </option>
                        ))
                    }
                </select>
                <p className="text-red-500"> {errors.category_id} </p>
            </div>

            <div>
                <label>Type</label>
                <select className="w-full rounded border" value={data.type} onChange={e => setData('type', e.target.value)} >
                    <option value="income"> Income </option>
                    <option value="expense"> Expense </option>
                </select>
            </div>

            <div>
                <label>Amount</label>
                <input type="number" step="0.01" className="w-full rounded border" value={data.amount} onChange={e => setData('amount', e.target.value)} />
                <p className="text-red-500"> {errors.amount} </p>
            </div>

            <div>
                <label>Date</label>
                <input type="date" className="w-full rounded border" value={data.transaction_date} onChange={e => setData('transaction_date', e.target.value)} />
                <p className="text-red-500"> {errors.transaction_date} </p>

            </div>

            <div>
                <label>Note</label>
                <textarea rows="4" className="w-full rounded border" value={data.note} onChange={e => setData('note', e.target.value)} ></textarea>
            </div>

            <div>
                <LoadingButton type="submit" loading={processing} > Save Transaction </LoadingButton>
            </div>
        </form>
    );
}



