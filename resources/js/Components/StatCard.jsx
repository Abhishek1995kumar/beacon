import Currency from "./Currency";

export default function StatCard({ title, amount, bgColor, textColor = "text-white" }) {
    return (
        <div className={`${bgColor} rounded-xl shadow-md p-6`}>
            <h3 className={`${textColor} text-sm font-medium`}>
                {title}
            </h3>

            <div className={`${textColor} text-3xl font-bold mt-3`}>
                <Currency amount={amount} />
            </div>

        </div>
    );

}