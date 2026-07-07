import { Link } from "@inertiajs/react";

export default function Pagination({ links }) {
    return (
        <div className="flex flex-wrap mt-6 gap-2">
            {
                links.map((link,index)=>(
                    <Link key={index} href={link.url || "#"} dangerouslySetInnerHTML={{ __html:link.label }}
                        className={ `px-3 py-2 rounded border
                            ${ link.active ? "bg-blue-600 text-white" : "bg-white" }
                            ${ !link.url ? "opacity-50 pointer-events-none" : "" }`
                        }
                    />
                ))
            }
        </div>
    );
}