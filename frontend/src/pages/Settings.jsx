import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { Camera, ChevronRight, Download, KeyRound } from 'lucide-react';

export default function Settings() {
    return (
        <div className="relative min-h-[calc(100vh-6rem)] pb-24">
            <PageHeader
                title="Settings"
                subtitle="Manage your profile and goals."
            />

            <div className="space-y-8 max-w-3xl">
                {/* Section 1: Profile */}
                <section>
                    <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-4">Profile</h2>
                    <Card className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="relative">
                                <div className="w-20 h-20 rounded-full bg-[#F3F4F6] border-2 border-[#E5E7EB] flex items-center justify-center overflow-hidden">
                                    <span className="text-2xl font-bold text-[#9CA3AF]">AL</span>
                                </div>
                                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white border border-[#E5E7EB] shadow-sm flex items-center justify-center text-[#4B5563] hover:text-[#111827] transition-colors">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex-1 space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">Display Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Alex"
                                        className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-[15px] font-medium text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] transition-shadow"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-[#374151] mb-1.5">Email Address</label>
                                    <input
                                        type="email"
                                        defaultValue="alex@example.com"
                                        disabled
                                        className="w-full bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-[15px] font-medium text-[#6B7280] cursor-not-allowed"
                                    />
                                </div>
                            </div>
                        </div>
                    </Card>
                </section>

                {/* Section 2: Daily Goals */}
                <section>
                    <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-4">Daily Goals</h2>
                    <Card className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-[#374151] mb-1.5">Coding Target</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        defaultValue="2"
                                        className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg pl-4 pr-12 py-2.5 text-[15px] font-bold text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#9CA3AF]">HRS</span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-[#374151] mb-1.5">Content Target</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        defaultValue="60"
                                        className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg pl-4 pr-12 py-2.5 text-[15px] font-bold text-[#111827] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#9CA3AF]">MIN</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <label className="block text-sm font-semibold text-[#374151] mb-2.5">Weekly Gym Goal</label>
                            <div className="flex bg-[#F3F4F6] p-1 rounded-lg border border-[#E5E7EB]">
                                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                    <button
                                        key={num}
                                        className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${num === 4
                                                ? 'bg-white text-[#111827] shadow-sm'
                                                : 'text-[#6B7280] hover:text-[#374151]'
                                            }`}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </Card>
                </section>

                {/* Section 3: Account */}
                <section>
                    <h2 className="text-[13px] font-bold text-[#6B7280] tracking-widest uppercase mb-4">Account</h2>
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-4 bg-white border border-[#E5E7EB] rounded-xl hover:bg-[#F9FAFB] transition-colors shadow-sm text-left group">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] group-hover:bg-white group-hover:shadow-sm transition-all">
                                    <KeyRound className="w-4 h-4" />
                                </div>
                                <span className="font-semibold text-[#111827]">Change Password</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 bg-white border border-[#E5E7EB] rounded-xl hover:bg-[#F9FAFB] transition-colors shadow-sm text-left group">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#4B5563] group-hover:bg-white group-hover:shadow-sm transition-all">
                                    <Download className="w-4 h-4" />
                                </div>
                                <span className="font-semibold text-[#111827]">Export Data</span>
                            </div>
                            <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
                        </button>
                    </div>
                </section>
            </div>

            {/* Save Action */}
            <div className="fixed bottom-8 right-8 md:right-12 z-50">
                <button className="bg-[#111827] hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-transform hover:scale-105 active:scale-95">
                    Save Changes
                </button>
            </div>
        </div>
    );
}
