import { Link } from "@inertiajs/react";

export default function EmptyState({ title, description, buttonText, buttonLink }) {
    return (
        <div className="bg-white rounded-lg shadow p-10 text-center">
            <div className="text-6xl"> 📄 </div>
            <h2 className="mt-4 text-2xl font-bold"> {title} </h2>
            <p className="mt-3 text-gray-500"> {description} </p>
            { buttonLink &&
                <Link href={buttonLink} className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded" >
                    {buttonText}
                </Link>
            }
        </div>
    );
}