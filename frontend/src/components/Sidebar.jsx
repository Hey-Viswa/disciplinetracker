import { LayoutDashboard, SquarePen, BarChart2, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
    return (
        <aside className="fixed inset-y-0 left-0 w-64 bg-[#F9F9F8] border-r border-[#E5E7EB] hidden md:flex flex-col">
            {/* App Name Header */}
            <div className="h-20 flex items-center px-6 mt-2">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#3B82F6] rounded flex items-center justify-center text-white font-bold text-sm">
                        DT
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[15px] font-bold text-[#111827] leading-tight">
                            Discipline Tracker
                        </span>
                        <span className="text-[10px] font-semibold text-[#6B7280] tracking-wider uppercase leading-tight">
                            Consistency First
                        </span>
                    </div>
                </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto mt-2">
                <NavLink
                    to="/dashboard"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium rounded-lg transition-colors ${isActive ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#4B5563] hover:bg-gray-100'
                        }`
                    }
                >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                </NavLink>
                <NavLink
                    to="/log"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium rounded-lg transition-colors ${isActive ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#4B5563] hover:bg-gray-100'
                        }`
                    }
                >
                    <SquarePen className="w-5 h-5" />
                    Log Entry
                </NavLink>
                <NavLink
                    to="/analytics"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium rounded-lg transition-colors ${isActive ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#4B5563] hover:bg-gray-100'
                        }`
                    }
                >
                    <BarChart2 className="w-5 h-5" />
                    Analytics
                </NavLink>
            </nav>

            <div className="p-4 border-t border-[#E5E7EB]">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 text-[15px] font-medium rounded-lg transition-colors ${isActive ? 'bg-[#EFF6FF] text-[#2563EB]' : 'text-[#4B5563] hover:bg-gray-100'
                        }`
                    }
                >
                    <Settings className="w-5 h-5" />
                    Settings
                </NavLink>
            </div>
        </aside>
    );
}
