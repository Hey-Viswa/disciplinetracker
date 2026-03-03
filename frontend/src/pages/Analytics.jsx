import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { Download, Dumbbell, Code, Video } from 'lucide-react';

export default function Analytics() {
    return (
        <div className="space-y-8">
            <PageHeader
                title="Analytics"
                subtitle="Your performance insights and consistency streaks."
                rightAction={
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-semibold text-[#374151] hover:bg-gray-50 transition-colors shadow-sm">
                        <Download className="w-4 h-4" />
                        Export Data
                    </button>
                }
            />

            {/* Section 1: Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Avg. Coding / Week</span>
                    <span className="text-[28px] font-bold text-[#111827]">4.2 <span className="text-lg font-medium text-[#6B7280]">days</span></span>
                </Card>
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Avg. Content / Week</span>
                    <span className="text-[28px] font-bold text-[#111827]">1.5 <span className="text-lg font-medium text-[#6B7280]">days</span></span>
                </Card>
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Longest Coding Streak</span>
                    <span className="text-[28px] font-bold text-[#111827]">14 <span className="text-lg font-medium text-[#6B7280]">days</span></span>
                </Card>
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Longest Gym Streak</span>
                    <span className="text-[28px] font-bold text-[#111827]">8 <span className="text-lg font-medium text-[#6B7280]">days</span></span>
                </Card>
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Longest Content Streak</span>
                    <span className="text-[28px] font-bold text-[#111827]">3 <span className="text-lg font-medium text-[#6B7280]">days</span></span>
                </Card>
                <Card className="flex flex-col justify-center h-[120px]">
                    <span className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-2">Most Consistent Day</span>
                    <span className="text-[28px] font-bold text-[#111827]">Tuesday</span>
                </Card>
            </div>

            {/* Section 2: Completion Rates */}
            <Card>
                <h2 className="text-base font-bold text-[#111827] mb-6">Completion Rates</h2>
                <div className="space-y-5">
                    {/* Coding */}
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-[14px] font-semibold text-[#374151]">Coding</span>
                            <span className="text-[14px] font-bold text-[#111827]">85%</span>
                        </div>
                        <div className="w-full bg-[#F3F4F6] rounded-full h-3">
                            <div className="bg-[#3B82F6] h-3 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                    </div>
                    {/* Gym */}
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-[14px] font-semibold text-[#374151]">Gym</span>
                            <span className="text-[14px] font-bold text-[#111827]">70%</span>
                        </div>
                        <div className="w-full bg-[#F3F4F6] rounded-full h-3">
                            <div className="bg-[#10B981] h-3 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                    </div>
                    {/* Content */}
                    <div>
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-[14px] font-semibold text-[#374151]">Content</span>
                            <span className="text-[14px] font-bold text-[#111827]">30%</span>
                        </div>
                        <div className="w-full bg-[#F3F4F6] rounded-full h-3">
                            <div className="bg-[#8B5CF6] h-3 rounded-full" style={{ width: '30%' }}></div>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Section 3: Consistency Heatmap */}
            <Card>
                <h2 className="text-base font-bold text-[#111827] mb-6">Consistency Heatmap</h2>
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {/* Static placeholders for 12 weeks * 7 days */}
                    {Array.from({ length: 84 }).map((_, i) => (
                        <div
                            key={i}
                            className={`w-3 h-3 md:w-3.5 md:h-3.5 rounded-sm ${i % 7 === 0 ? 'bg-[#3B82F6]' :
                                i % 5 === 0 ? 'bg-[#93C5FD]' :
                                    i % 3 === 0 ? 'bg-[#DBEAFE]' : 'bg-[#F3F4F6]'
                                }`}
                        ></div>
                    ))}
                </div>
            </Card>
            {/* Section 4: History (Activity Timeline) */}
            <div>
                <h2 className="text-base font-bold text-[#111827] mb-6">Activity Timeline</h2>

                <div className="space-y-8">
                    {/* Date Group 1 */}
                    <div>
                        <h3 className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-4">Today</h3>
                        <div className="space-y-0 text-sm">
                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                                        <Code className="w-4 h-4" />
                                    </div>
                                    <span className="font-semibold text-[#111827]">90m Code</span>
                                </div>
                                <span className="font-bold text-[#111827]">90 min</span>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                                        <Dumbbell className="w-4 h-4" />
                                    </div>
                                    <span className="font-semibold text-[#111827]">Pull Day</span>
                                </div>
                                <span className="font-bold text-[#111827]">Done</span>
                            </div>
                        </div>
                    </div>

                    {/* Date Group 2 */}
                    <div>
                        <h3 className="text-xs font-bold text-[#6B7280] tracking-widest uppercase mb-4">Yesterday</h3>
                        <div className="space-y-0 text-sm">
                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-[#F3F4F6] text-[#8B5CF6] flex items-center justify-center shrink-0">
                                        <Video className="w-4 h-4" />
                                    </div>
                                    <span className="font-semibold text-[#111827]">Scripting</span>
                                </div>
                                <span className="font-bold text-[#111827]">45 min</span>
                            </div>
                            <div className="flex items-center justify-between py-3 border-b border-[#E5E7EB]">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                                        <Code className="w-4 h-4" />
                                    </div>
                                    <span className="font-semibold text-[#111827]">Bug Fixes</span>
                                </div>
                                <span className="font-bold text-[#111827]">30 min</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
