import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { Plus, Dumbbell, Code, Video, CheckCircle2 } from 'lucide-react';

export default function LogEntry() {
    const [gymDone, setGymDone] = useState(false);
    const [mood, setMood] = useState(null);

    return (
        <div className="relative min-h-[calc(100vh-6rem)] pb-24">
            <PageHeader
                title="Fast Logging"
                subtitle="Record your daily progress in seconds."
            />

            <div className="space-y-6 max-w-4xl">
                {/* 1. Presets */}
                <section>
                    <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-3">
                        Recent & Quick Tasks
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <button className="flex items-center gap-3 p-3 bg-white border border-[#E5E7EB] rounded-xl hover:border-[#3B82F6] hover:bg-[#EFF6FF] transition-all text-left shadow-sm">
                            <div className="w-8 h-8 rounded bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                                <Code className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#111827]">90m Code</p>
                                <p className="text-xs text-[#6B7280]">Deep Work</p>
                            </div>
                        </button>
                        <button className="flex items-center gap-3 p-3 bg-white border border-[#E5E7EB] rounded-xl hover:border-[#10B981] hover:bg-[#ECFDF5] transition-all text-left shadow-sm">
                            <div className="w-8 h-8 rounded bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                                <Dumbbell className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#111827]">Pull Day</p>
                                <p className="text-xs text-[#6B7280]">Gym</p>
                            </div>
                        </button>
                        <button className="flex items-center gap-3 p-3 bg-white border border-[#E5E7EB] rounded-xl hover:border-[#8B5CF6] hover:bg-[#F5F3FF] transition-all text-left shadow-sm">
                            <div className="w-8 h-8 rounded bg-[#F3F4F6] text-[#8B5CF6] flex items-center justify-center shrink-0">
                                <Video className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-[#111827]">Scripting</p>
                                <p className="text-xs text-[#6B7280]">Content</p>
                            </div>
                        </button>
                        <button className="flex items-center gap-3 p-3 bg-[#F9FAFB] border border-[#E5E7EB] border-dashed rounded-xl hover:bg-white hover:border-[#D1D5DB] transition-all justify-center text-[#6B7280]">
                            <Plus className="w-5 h-5" />
                            <span className="text-sm font-semibold whitespace-nowrap">+ New Preset</span>
                        </button>
                    </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* 2. Coding Progress */}
                    <Card className="flex flex-col">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2">
                                <Code className="w-5 h-5 text-[#3B82F6]" />
                                <h3 className="font-bold text-[#111827]">Coding</h3>
                            </div>
                            <span className="text-[#6B7280] font-medium text-sm">Target: 120m</span>
                        </div>

                        <div className="flex flex-col gap-5 flex-1">
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    placeholder="0"
                                    className="w-20 text-center text-2xl font-bold bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg py-2 focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                                />
                                <span className="text-[#6B7280] font-medium text-[15px]">minutes added</span>
                            </div>

                            <div className="flex gap-2">
                                <button className="flex-1 py-1.5 bg-[#EFF6FF] text-[#3B82F6] text-[13px] font-bold rounded-md hover:bg-blue-100 transition-colors">+15</button>
                                <button className="flex-1 py-1.5 bg-[#EFF6FF] text-[#3B82F6] text-[13px] font-bold rounded-md hover:bg-blue-100 transition-colors">+30</button>
                                <button className="flex-1 py-1.5 bg-[#EFF6FF] text-[#3B82F6] text-[13px] font-bold rounded-md hover:bg-blue-100 transition-colors">+60</button>
                            </div>

                            <div className="mt-auto pt-2">
                                <div className="flex justify-between text-xs font-bold mb-2 text-[#6B7280]">
                                    <span>Progress</span>
                                    <span>0 / 120m</span>
                                </div>
                                <div className="w-full bg-[#F3F4F6] rounded-full h-3">
                                    <div className="bg-[#3B82F6] h-3 rounded-full" style={{ width: '0%' }}></div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Content Progress */}
                    <Card className="flex flex-col">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-2">
                                <Video className="w-5 h-5 text-[#8B5CF6]" />
                                <h3 className="font-bold text-[#111827]">Content</h3>
                            </div>
                            <span className="text-[#6B7280] font-medium text-sm">Target: 60m</span>
                        </div>

                        <div className="flex flex-col gap-5 flex-1">
                            <div className="flex items-center gap-3">
                                <input
                                    type="number"
                                    placeholder="0"
                                    className="w-20 text-center text-2xl font-bold bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg py-2 focus:outline-none focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6]"
                                />
                                <span className="text-[#6B7280] font-medium text-[15px]">minutes added</span>
                            </div>

                            <div className="flex gap-2">
                                <button className="flex-1 py-1.5 bg-[#F5F3FF] text-[#8B5CF6] text-[13px] font-bold rounded-md hover:bg-purple-100 transition-colors">+15</button>
                                <button className="flex-1 py-1.5 bg-[#F5F3FF] text-[#8B5CF6] text-[13px] font-bold rounded-md hover:bg-purple-100 transition-colors">+30</button>
                                <button className="flex-1 py-1.5 bg-[#F5F3FF] text-[#8B5CF6] text-[13px] font-bold rounded-md hover:bg-purple-100 transition-colors">+60</button>
                            </div>

                            <div className="mt-auto pt-2">
                                <div className="flex justify-between text-xs font-bold mb-2 text-[#6B7280]">
                                    <span>Progress</span>
                                    <span>0 / 60m</span>
                                </div>
                                <div className="w-full bg-[#F3F4F6] rounded-full h-3">
                                    <div className="bg-[#8B5CF6] h-3 rounded-full" style={{ width: '0%' }}></div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* 3. Gym Toggle */}
                    <Card className="flex flex-col justify-center gap-4">
                        <div className="flex items-center gap-2">
                            <Dumbbell className="w-5 h-5 text-[#10B981]" />
                            <h3 className="font-bold text-[#111827]">Gym Status</h3>
                        </div>

                        <button
                            onClick={() => setGymDone(!gymDone)}
                            className={`flex items-center justify-center gap-3 w-full py-4 rounded-xl border-2 transition-all font-bold text-lg
                            ${gymDone
                                    ? 'bg-[#ECFDF5] border-[#10B981] text-[#10B981]'
                                    : 'bg-[#F9FAFB] border-[#E5E7EB] text-[#6B7280] hover:border-[#10B981] hover:text-[#10B981]'}`}
                        >
                            {gymDone ? (
                                <CheckCircle2 className="w-6 h-6" />
                            ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-current"></div>
                            )}
                            Mark Gym Done
                        </button>
                    </Card>

                    {/* 4. Mood Selector */}
                    <Card className="flex flex-col justify-center">
                        <h3 className="font-bold text-[#111827] mb-4">How are you feeling?</h3>
                        <div className="flex justify-between items-center bg-[#F9FAFB] rounded-xl p-2 md:p-3 border border-[#E5E7EB]">
                            {['😫', '😕', '😐', '🙂', '🤩'].map((emoji, index) => (
                                <button
                                    key={index}
                                    onClick={() => setMood(index)}
                                    className={`text-3xl p-2 rounded-lg transition-all ${mood === index
                                            ? 'bg-white shadow-sm scale-110 border border-[#E5E7EB]'
                                            : 'hover:scale-110 opacity-60 hover:opacity-100 hover:bg-white hover:shadow-sm'
                                        }`}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>

            {/* 5. Sticky Action CTA */}
            <div className="fixed bottom-8 right-8 md:right-12 z-50">
                <button className="bg-[#111827] hover:bg-gray-800 text-white font-bold py-3.5 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
                    <CheckCircle2 className="w-5 h-5" />
                    Complete Session
                </button>
            </div>
        </div>
    );
}
