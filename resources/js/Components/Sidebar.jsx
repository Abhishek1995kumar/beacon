import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link, usePage } from "@inertiajs/react";
import { route } from "ziggy-js";

import {
    HomeIcon,
    BanknotesIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
    const { url } = usePage();
    const menus = [
        {
            title: "Dashboard",
            icon: HomeIcon,
            route: "dashboard",
            href: route("dashboard"),
        },
        {
            title: "Transactions",
            icon: BanknotesIcon,
            route: "transactions.index",
            href: route("transactions.index"),
        },
    ];

    return (

        <aside className="w-64 bg-slate-900 text-white min-h-screen shadow-lg">
            <div className="flex justify-center items-center h-16 border-b border-slate-700">
                <ApplicationLogo />
            </div>

            <nav className="mt-5">
                {
                    menus.map((menu) => {
                        const active = route().current(menu.route);
                        const Icon = menu.icon;
                        return (
                            <Link key={menu.route} href={menu.href} className={`flex items-center gap-3 px-6 py-3 transition-all duration-200
                                ${ active ? "bg-blue-600 text-white" : "hover:bg-slate-800 text-slate-300" }`}
                            >
                                <Icon className="h-5 w-5" />
                                <span>{menu.title}</span>
                            </Link>
                        );
                    })
                }
            </nav>
        </aside>
    );
}