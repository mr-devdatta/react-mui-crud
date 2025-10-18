export default function NavigationBar() {
    return (
        <aside className="w-64 min-h-0 bg-gray-100 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-lg font-semibold">App Menu</h1>
            </div>
            <nav className="flex-1 overflow-auto">
                <ul className="space-y-2">
                    <li className="px-3 py-2 rounded hover:bg-gray-200">Dashboard</li>
                    <li className="px-3 py-2 rounded hover:bg-gray-200">Employees</li>
                    <li className="px-3 py-2 rounded hover:bg-gray-200">Settings</li>
                </ul>
            </nav>
        </aside>
    );
}