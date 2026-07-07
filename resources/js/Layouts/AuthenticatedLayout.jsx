import Dropdown from '@/Components/Dropdown';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import Sidebar from '@/Components/Sidebar';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <nav className="bg-white border-b border-gray-200 h-16 flex items-center justify-end px-6">
                    <Dropdown>
                        <Dropdown.Trigger>
                            <button type="button" className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 focus:outline-none" >
                                {user.name}

                                <svg className="ml-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" >
                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </Dropdown.Trigger>

                        <Dropdown.Content>
                            <Dropdown.Link href={route('profile.edit')}> Profile </Dropdown.Link>
                            <Dropdown.Link href={route('logout')} method="post" as="button" > Logout </Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </nav>

                <div className={ (showingNavigationDropdown ? "block" : "hidden") + " sm:hidden" } >
                    <ResponsiveNavLink href={route("profile.edit")}> Profile </ResponsiveNavLink>
                    <ResponsiveNavLink method="post" href={route("logout")} as="button" > Logout </ResponsiveNavLink>
                </div>

                {header && (
                    <header className="bg-white shadow px-6 py-4">
                        {header}
                    </header>
                )}

                <main className="p-6 flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}