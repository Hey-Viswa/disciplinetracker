import { TrendingUp } from 'lucide-react';

export default function Insights() {
    return (
        <div className="mt-8">
            <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-4">
                Insights
            </h2>

            <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 flex flex-col md:flex-row items-start md:items-center justify-between shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center text-[#3B82F6]">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="text-base font-bold text-[#111827]">You're on a roll!</h3>
                        <p className="text-[#6B7280] text-sm mt-0.5">
                            Your consistency is up 15% compared to last week.
                        </p>
                    </div>
                </div>

                {/* Chart Placeholder Image/Box */}
                <div className="hidden md:block w-32 h-16 bg-[#F9FAFB] border border-[#E5E7EB] rounded flex items-center justify-center text-xs text-[#9CA3AF]">
                    [Chart Area]
                </div>
            </div>
        </div>
    );
}
