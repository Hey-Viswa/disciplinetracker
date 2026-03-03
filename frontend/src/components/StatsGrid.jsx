import { Code, Dumbbell, Video, Flame, Check } from 'lucide-react';

export default function StatsGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Coding Card - Blue Theme */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm border-l-[3px] border-l-[#3B82F6] flex flex-col justify-between h-[150px]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#EFF6FF] flex items-center justify-center text-[#3B82F6]">
                        <Code className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#111827]">Coding</span>
                </div>
                <div>
                    <div className="text-[28px] font-bold text-[#111827] flex items-baseline gap-2">
                        42 <span className="text-[#111827] text-lg font-bold font-mono">min</span>
                    </div>
                    <div className="text-[13px] font-bold text-[#3B82F6] flex items-center gap-1.5 mt-2">
                        <Flame className="w-4 h-4 text-orange-500" fill="currentColor" stroke="none" /> 12 day streak
                    </div>
                </div>
            </div>

            {/* Gym Card - Green Theme */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] p-5 shadow-sm border-l-[3px] border-l-[#10B981] flex flex-col justify-between h-[150px]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#ECFDF5] flex items-center justify-center text-[#10B981]">
                        <Dumbbell className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#111827]">Gym</span>
                </div>
                <div>
                    <div className="text-[28px] font-bold text-[#10B981] flex items-center gap-2">
                        <Check className="w-6 h-6" strokeWidth={3} />
                        Done
                    </div>
                    <div className="text-[13px] font-bold text-[#3B82F6] flex items-center gap-1.5 mt-2">
                        <Flame className="w-4 h-4 text-orange-500" fill="currentColor" stroke="none" /> 8 day streak
                    </div>
                </div>
            </div>

            {/* Content Card - Neutral Theme */}
            <div className="bg-white rounded-xl border border-[#E5E7EB] border-dashed p-5 flex flex-col justify-between h-[150px]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#F3F4F6] flex items-center justify-center text-[#9CA3AF]">
                        <Video className="w-5 h-5" />
                    </div>
                    <span className="font-semibold text-[#6B7280]">Content</span>
                </div>
                <div>
                    <div className="text-[28px] font-bold text-[#D1D5DB] flex items-center h-[34px]">
                        —
                    </div>
                    <div className="text-[13px] font-bold text-[#9CA3AF] flex items-center gap-1.5 mt-2">
                        <Flame className="w-4 h-4 text-orange-200" fill="currentColor" stroke="none" /> 0 day streak
                    </div>
                </div>
            </div>
        </div>
    );
}
