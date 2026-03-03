export default function Navbar() {
    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sm:px-8">
            {/* Left side: Mobile menu toggle placeholder + Greeting */}
            <div className="flex items-center gap-4">
                <button className="md:hidden text-gray-500 hover:text-gray-900 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <span className="text-sm font-medium text-gray-600 hidden sm:block">
                    Welcome back
                </span>
            </div>

            {/* Right side: User Profile & Actions */}
            <div className="flex items-center gap-4">
                {/* Avatar Placeholder */}
                <div className="w-8 h-8 bg-gray-100 border border-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-gray-600">U</span>
                </div>

                {/* Logout Button */}
                <button className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                    Logout
                </button>
            </div>
        </header>
    );
}
