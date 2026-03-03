import { Check, ArrowRight } from 'lucide-react';

export default function WeeklyConsistency() {
    const days = [
        { name: 'MON', status: 'done' },
        { name: 'TUE', status: 'done' },
        { name: 'WED', status: 'today' },
        { name: 'THU', status: 'upcoming' },
        { name: 'FRI', status: 'upcoming' },
        { name: 'SAT', status: 'upcoming' },
        { name: 'SUN', status: 'upcoming' },
    ];

    return (
        <div className="mb-10">
            <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-4">
                Weekly Consistency
            </h2>

            <div className="flex items-center gap-3 md:gap-4 mb-6">
                {days.map((day) => (
                    <div
                        key={day.name}
                        className={`
                            flex-1 h-[88px] rounded-lg border flex flex-col items-center justify-center gap-2
                            ${day.status === 'done' ? 'bg-[#3B82F6] border-[#3B82F6] text-white' : ''}
                            ${day.status === 'today' ? 'bg-white border-[#3B82F6] border-2 text-[#3B82F6]' : ''}
                            ${day.status === 'upcoming' ? 'bg-[#F9FAFB] border-[#E5E7EB] border-dashed text-[#9CA3AF]' : ''}
                        `}
                    >
                        <span className={`text-xs font-bold ${day.status === 'today' ? 'text-[#3B82F6]' : ''}`}>
                            {day.name}
                        </span>

                        {day.status === 'done' && (
                            <Check className="w-5 h-5 text-white" strokeWidth={3} />
                        )}
                        {day.status === 'today' && (
                            <span className="text-[13px] font-bold">Today</span>
                        )}
                    </div>
                ))}
            </div>

            <button className="bg-[#3B82F6] hover:bg-blue-600 text-white font-semibold py-3.5 px-6 rounded-lg flex items-center gap-2 transition-colors">
                Log Today's Progress
                <ArrowRight className="w-5 h-5" />
            </button>
        </div>
    );
}
