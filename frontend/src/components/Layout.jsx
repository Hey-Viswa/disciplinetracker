import Sidebar from './Sidebar';

export default function Layout({ children }) {
    return (
        <div className="flex h-screen bg-[#F9F9F8] text-[#111827] antialiased">
            {/* Fixed Sidebar */}
            <Sidebar />

            {/* Main Content Wrapper */}
            <div className="flex-1 flex flex-col md:ml-64 min-h-screen transition-all duration-300">
                {/* Scrollable Page Content */}
                <main className="flex-1 overflow-y-auto">
                    {/* Content max-width and padding matched to Stitch */}
                    <div className="max-w-[1000px] p-8 md:p-12 w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
