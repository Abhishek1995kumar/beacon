export default function Currency({ amount = 0 }) {
    const formattedAmount = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, }).format(Number(amount));

    return (
        <span>
            {formattedAmount}
        </span>
    );
}